import { response, Router } from "express";
import { readFile, writeFile } from "fs/promises";

/*Rutas de productos*/
const fileOrders = await readFile("./data/ventas.json", "utf-8");
const ordersData = JSON.parse(fileOrders);

const router = Router();

/*
 **************************************  PETICION get GENERAL  **************************************
 */

// Obtener todos los productos
router.get("/", (req, res) => {
  const resultado = ordersData; //filtramos solo los productos activos para mostrar
  if (resultado) {
    return res.status(200).json(resultado);
  }
  return res.status(404).json("Producto no encontrado"); //404 Not Found: Indica que el recurso solicitado no se encuentra en el servidor.
});

/*
 **************************************  PETICIONES POST  **************************************
 */

//Agregamos un nuevo usuario al JSON mediante peticion POST
router.post("/newOrder", async (req, res) => {
  try {
    /*  {
    "id": 1,
    "usuario": {
      "email": "test@test.com",
      "nombre": "TestUser",
      "apellido": "Apellido",
      "domicilio": "Test 123"
    },
    "productos": [
      {
        "title": "Alimento para Perros",
        "category": "Alimentos",
        "price": "$5000.00",
        "quantity": 2,
        "subtotal": 10000
      },
      {
        "title": "Juguete Perro",
        "category": "Juguetes",
        "price": "$2050.00",
        "quantity": 1,
        "subtotal": 2050
      }
    ],
    "productosTotal": 3,
    "total": 12050,
    "fecha": "2026-05-13",
    "estado": "pendiente"
  } */

    /*  Lo que llega del front:
    usuario: usuarioGuardado,
              productos: carrito,
              productosTotal: productosTotal, .
              */
    //Solicitamos los datos necesarios para crear un nuevo usuario (basandonos en el formato del JSON)
    const { usuario, productos, productosTotal, cupon = "" } = req.body; //obtenemos el body para obtener los datos necesarios para crear un nuevo usuario

    if (!usuario || !productos || !productosTotal) {
      //comprobamos que se hayan enviado todos los datos necesarios para crear un nuevo usuario
      return res.status(400).json("Faltan datos para fianlizar la compra"); //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
    }

    //Armamos el objeto de compra con los datos recibidos del front y otros datos necesarios para crear una nueva orden de compra
    let total = 0;
    let fecha = new Date().toUTCString(); // obtenemos la fecha actual en formato UTC
    let estado = "pendiente"; // por defecto la compra queda en estado pendiente
    // Calculamos el total sumando el subtotal de cada producto
    productos.forEach((producto) => {
      total += producto.subtotal;
    });

let generateOrderNumber = Math.floor(Math.random() * 1000000);
    const findordernro = ordersData.find(
      (o) => o.ordernro === generateOrderNumber,
    ); //comprobamos que el numero de orden generado no exista en el JSON para evitar duplicados
    if (findordernro) {
      // Si el numero de orden ya existe, generamos otro numero de orden hasta que encontremos uno que no exista
      do {
        generateOrderNumber = Math.floor(Math.random() * 1000000);
      } while (ordersData.find((o) => o.ordernro === generateOrderNumber));
    }
    //obtenemos el ultimo id del JSON para asignar un nuevo id al nuevo usuario
    const lastOrder = ordersData[ordersData.length - 1];
    const newOrder = {
      id: lastOrder.id + 1, //asignamos un nuevo id al nuevo usuario sumando 1 al ultimo id del JSON
      ordernro: generateOrderNumber, //asignamos el numero de orden
      usuario, //asignamos el nombre del nuevo usuario
      productos, //asignamos el apellido del nuevo usuario
      productosTotal, //asignamos el email del nuevo usuario
      total, //asignamos la contraseña del nuevo usuario
      fecha, //asignamos la fecha de nacimiento del nuevo usuario
      estado, //asignamos el domicilio del nuevo usuario
      cupon, //asignamos el cupon utilizado en la compra, si es que se utilizo alguno
    };

    ordersData.push(newOrder); //agregamos la nueva orden al array de ordenes
    await writeFile("./data/ventas.json", JSON.stringify(ordersData, null, 2)); //escribimos el nuevo array de ordenes en el JSON
    return res.status(201).json( newOrder ); //201 Created: Indica que la solicitud ha resultado en la creación exitosa de un nuevo recurso.
  } catch (error) {
    console.error(error);
    return res.status(500).json("Error al guardar la venta"); //500 Internal Server Error: Indica que ocurrió un error en el servidor mientras procesaba la solicitud.
  }
});

//Exportamos ruta
export default router;
