import { Router } from "express";
import { readFile, writeFile } from "fs/promises";

/*Rutas de usuarios*/
const fileUsers = await readFile("./data/accounts.json", "utf-8");
const usersData = JSON.parse(fileUsers);

const router = Router();

router.get("/", (req, res) => {
  res.send("Hola desde usuarios");
});

/*
 **************************************  PETICIONES GET  **************************************
 */

//Buscamos en nuestro JSON el id solicitado mediante peticion GET
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    // Comprobamos que sea un numero, si no devolvemos un error
    return res.status(400).json("El id debe ser un numero"); //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
  }
  const resultado = usersData.find((e) => e.id === id);

  if (resultado) {
    return res.status(200).json(resultado);
  }

  return res.status(404).json("Usuario no encontrado"); //404 Not Found: Indica que el recurso solicitado no se encuentra en el servidor.
});

//Ordenamos Ascendente o Descendente por nombre de usuario solicitado mediante peticion GET
router.get("/order/:order", (req, res) => {
  const order = req.params.order.toLowerCase(); //recibimos el orden solicitado y lo convertimos a minuscula para evitar errores de mayusculas o minusculas

  // La resta del sort "Si a es mas chico que b, quiero que a vaya primero"
  if (order === "asc") {
    const resultado = usersData.sort((a, b) =>
      a.nombre.localeCompare(b.nombre),
    ); //localeCompare es un metodo de string que compara dos cadenas y devuelve un numero negativo si la primera cadena va antes que la segunda, un numero positivo si la primera cadena va despues que la segunda, o 0 si son iguales.
    return res.status(200).json(resultado);
  } else if (order === "desc") {
    const resultado = usersData.sort((a, b) =>
      b.nombre.localeCompare(a.nombre),
    ); //localeCompare es un metodo de string que compara dos cadenas y devuelve un numero negativo si la primera cadena va antes que la segunda, un numero positivo si la primera cadena va despues que la segunda, o 0 si son iguales.
    return res.status(200).json(resultado);
  } else {
    return res.status(400).json("No se encontro forma de ordenar"); //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
  }
});

/*
 **************************************  PETICIONES POST  **************************************
 */

//Hacer login  mediante peticion POST
router.post("/login", (req, res) => {
  const { email, password } = req.body; //recibimos el email y la contrasena para hacer login

  if (!email || !password) {
    //comprobamos que se haya enviado el email y la contrasena para hacer login
    return res.status(400).json("Faltan datos para iniciar sesion"); //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
  }

  const resultado = usersData.find((u) => u.email === email && u.password === password); //buscamos el usuario que tenga el email y contrasena solicitados

  //comprobamos si se encontro el usuario solicitado, si no se encontro devolvemos un error, sino devolvemos el usuario encontrado
  if (!resultado) {
    return res.status(401).json("Usuario o contrasena incorrectos"); //401 Unauthorized: Indica que las credenciales no son correctas.
  } else {
    return res.status(200).json(resultado);
  }
});




//Agregamos un nuevo usuario al JSON mediante peticion POST
router.post("/newUser", async (req, res) => {
  try {
    //Solicitamos los datos necesarios para crear un nuevo usuario (basandonos en el formato del JSON)
    const { email, password, nombre, apellido, fechaNacimiento, domicilio } = req.body; //obtenemos el body para obtener los datos necesarios para crear un nuevo usuario

    if (!nombre || !apellido || !email || !password || domicilio === undefined) {
      //comprobamos que se hayan enviado todos los datos necesarios para crear un nuevo usuario
      return res.status(400).json("Faltan datos para crear un nuevo usuario"); //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
    }

    //obtenemos el ultimo id del JSON para asignar un nuevo id al nuevo usuario
    const lastUser = usersData[usersData.length - 1];
    const newUser = {
      id: lastUser.id + 1, //asignamos un nuevo id al nuevo usuario sumando 1 al ultimo id del JSON
      nombre, //asignamos el nombre del nuevo usuario
      apellido, //asignamos el apellido del nuevo usuario
      email, //asignamos el email del nuevo usuario
      password, //asignamos la contraseña del nuevo usuario
      fechaNacimiento, //asignamos la fecha de nacimiento del nuevo usuario
      domicilio, //asignamos el domicilio del nuevo usuario
    };

    usersData.push(newUser); //agregamos el nuevo usuario al array de usuarios
    await writeFile("./data/accounts.json", JSON.stringify(usersData, null, 2)); //escribimos el nuevo array de usuarios en el JSON
    return res.status(201).json(newUser); //201 Created: Indica que la solicitud ha resultado en la creación exitosa de un nuevo recurso.
  } catch (error) {
    console.error(error);
    return res.status(500).json("Error al guardar el usuario"); //500 Internal Server Error: Indica que ocurrió un error en el servidor mientras procesaba la solicitud.
  }
});

/*
 **************************************  PETICIONES PUT  **************************************
 */

//Actualizamos un usuario existente en el JSON mediante peticion PUT
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id); //obtenemos el id del usuario a actualizar de los parametros de la ruta y lo convertimos a numero para evitar errores

    //comprobamos que el id sea un numero, si no es un numero devolvemos un error
    if (Number.isNaN(id)) {
      return res.status(400).json("El id debe ser un numero");
    }

    //buscamos el usuario a actualizar en el array de usuarios utilizando el id obtenido de los parametros de la ruta
    const usuario = usersData.find((u) => u.id === id);

    if (!usuario) {
      return res.status(404).json("Usuario no encontrado"); //404 Not Found: Indica que el recurso solicitado no se encuentra en el servidor.
    }

    //obtenemos los datos a actualizar del body de la peticion, si no se envian algunos de los datos, se mantienen los datos actuales del producto
    const { nombre, apellido, email, password, fechaNacimiento, domicilio } = req.body;

    // Actualizamos solo lo que venga en el body, si no se envian algunos de los datos, se mantienen los datos actuales del producto
    if (nombre !== undefined) usuario.nombre = nombre;
    if (apellido !== undefined) usuario.apellido = apellido;
    if (email !== undefined) usuario.email = email;
    if (password !== undefined) usuario.password = password;
    if (fechaNacimiento !== undefined) usuario.fechaNacimiento = fechaNacimiento;
    if (domicilio !== undefined) usuario.domicilio = domicilio;

    // Escribimos el nuevo array de usuarios en el JSON para guardar los cambios realizados
    await writeFile("./data/usuarios.json", JSON.stringify(usersData, null, 2));

    return res.status(200).json(usuario); //200 OK: La solicitud se ha completado correctamente. Es la respuesta estándar para solicitudes exitosas.
  } catch (error) {
    console.error(error);
    return res.status(500).json("Error al actualizar el usuario"); //500 Internal Server Error: Indica que ocurrió un error en el servidor mientras procesaba la solicitud.
  }
});

/*
 **************************************  PETICIONES DELETE  **************************************
 */

//Buscamos en nuestro JSON el id solicitado mediante peticion DELETE para eliminar el usuario correspondiente a ese id
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    // Comprobamos que sea un numero, si no devolvemos un error
    return res.status(400).json("El id debe ser un numero"); //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
  }

  try {
    const resultado = usersData.findIndex((e) => e.id === id);

    //Comprobamos si se encontro el usuario con el id solicitado, si no se encontro devolvemos un error, sino eliminamos el usuario encontrado
    if (resultado === -1) {
      return res.status(404).json("Usuario no encontrado");
    }

    //Eliminamos el usuario encontrado del array de usuarios utilizando el metodo splice, luego escribimos el nuevo array de usuarios en el JSON para guardar los cambios realizados
    usersData.splice(resultado, 1);
    await writeFile("./data/usuarios.json", JSON.stringify(usersData, null, 2));

    const ventasData = JSON.parse(
      await readFile("./data/ventas.json", "utf-8")
    );

    const ventasFiltradas = ventasData.filter((v) => v.id_usuario !== id);

    await writeFile("./data/ventas.json", JSON.stringify(ventasFiltradas, null, 2));

    return res.status(200).json("Usuario eliminado correctamente");

  } catch (error) {
    console.error(error);
    return res.status(500).json("Error al eliminar el usuario");
  }
});


//Exportamos ruta
export default router;
