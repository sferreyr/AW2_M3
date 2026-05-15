//Importamos navbar y footer components
import { navBarComponent } from "../../components/navbar.component.js";
import { footerComponent } from "../../components/footer.component.js";
import { cardComponent } from "../../components/cards.component.js";
import {
  getUserData,
  Logout,
  getCarrito,
  getCarritoCount,
  setCarrito,
} from "../../utils/SessionStorageController.js";
import {
  AgregarProductoCarrito,
  IncrementarProductoCantidad,
  RestarProductoCantidad,
  IncProductoCantidadCarrito,
  RestProductoCantidadCarrito,
} from "../../utils/CarritoController.js";
import { MsgAlerta } from "../../utils/AlertController.js";

//variable para productos
let products = [];

// --- Carga del JSON de forma asincrona ---
// --- Listar Productos ---
async function listarProductos() {
  try {
    const res = await fetch("/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({  })
    });

    // Si la respuesta no es ok, redirigimos a la pagina de error pasando el status code por query params
    if (!res.ok) {
      window.location.href = `/pages/error.html?statusCode=${res.status}`;
      return;
    }

    const data = await res.json();
    console.log("Data:", data);

    MsgAlerta("PRODUCTOS_LISTADOS");
    products = data; // guardamos los productos en la variable global para usarlos luego en el renderizado
  } catch (error) {
    console.error("Error al listar productos:", error);
    MsgAlerta("PRODUCTOS_LISTADO_FALLIDO");
  }
}

// --- Filtrar Productos ---
async function filtrarProductos(categoria) {
  try {
    const res = await fetch(`/products/filter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ categoria: categoria }),
    });

    // Si la respuesta no es ok, redirigimos a la pagina de error pasando el status code por query params para mostrar el mensaje de error correspondiente
    if (!res.ok) {
      window.location.href = `/pages/error.html?statusCode=${res.status}`;
      return;
    }

    const data = await res.json();
    console.log("Data:", data);

    if (res.ok) {
      MsgAlerta("PRODUCTOS_FILTRADO");
      products = data; // guardamos los productos en la variable global para usarlos luego en el renderizado
      return data; // devolvemos los productos filtrados para usarlos en el renderizado
    } else {
      MsgAlerta("PRODUCTOS_FILTRO_FALLIDO");
      return [];
    }
  } catch (error) {
    console.error("Error al listar productos:", error);
    MsgAlerta("PRODUCTOS_FILTRO_FALLIDO");
    return [];
  }
}

// --- Busqueda Productos ---
async function buscarProductos(busqueda) {
  try {
    const res = await fetch(`/products/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ busqueda: busqueda }),
    });

    // Si la respuesta no es ok, redirigimos a la pagina de error pasando el status code por query params para mostrar el mensaje de error correspondiente
    if (!res.ok) {
      window.location.href = `/pages/error.html?statusCode=${res.status}`;
      return;
    }

    const data = await res.json();
    console.log("Data:", data);

    if (res.ok) {
      MsgAlerta("PRODUCTOS_BUSQUEDA_EXITOSA");
      products = data; // guardamos los productos en la variable global para usarlos luego en el renderizado
      return data; // devolvemos los productos filtrados para usarlos en el renderizado
    } else {
      MsgAlerta("PRODUCTOS_BUSQUEDA_FALLIDA");
      return [];
    }
  } catch (error) {
    console.error("Error al listar productos:", error);
    MsgAlerta("PRODUCTOS_BUSQUEDA_FALLIDA");
    return [];
  }
}

// Renderizamos/hacemos aparecer las cards de productos
async function renderizarCards(pagina) {
  const cardContainer = document.getElementById("cardContainer");
  if (!cardContainer) return; // si no esta el contenedor, salimos

  if (pagina == "Inicio") {
    /*Dejamos por defecto todas las cards */

    //Realizamos peticion al backend para obtener los productos, guardamos los productos en la variable global products para usarlos luego en el renderizado
    cardContainer.innerHTML = products
      .map((p) =>
        cardComponent(
          p.img,
          p.nuevo,
          p.title,
          p.description,
          p.price,
          p.quantity,
        ),
      )
      .join("");

    // Activar botones "Agregar al carrito"
    AgregarProductoCarrito(products);
    IncrementarProductoCantidad(products);
    RestarProductoCantidad(products);
  } else {
    //Filtramos por categoria

    //Filtramos solo alimentos que tengan cateogria 'Alimentos'
    // const filtro = products.filter(p => p.category === pagina);

    let filtro = await filtrarProductos(pagina); // realizamos la peticion al backend para filtrar los productos por categoria, guardamos los productos filtrados en la variable global products para usarlos luego en el renderizado

    // Renderizamos/hacemos aparecer las cards de productos
    cardContainer.innerHTML = filtro
      .map((p) =>
        cardComponent(
          p.img,
          p.nuevo,
          p.title,
          p.description,
          p.price,
          p.quantity,
        ),
      )
      .join("");

    // Activar botones "Agregar al carrito"
    AgregarProductoCarrito(filtro);
    IncrementarProductoCantidad(filtro);
    RestarProductoCantidad(filtro);
  }
}

//creamos la variable del carrito, si no hay nada dejamos vacio.
let carrito = getCarrito() || [];

//variable para chequear inicio de sesion
let isloggedIn = false;

let navContainer = document.querySelector("header");
let footerContainer = document.querySelector("footer");

window.addEventListener("load", async () => {
  let pageName = document.getElementById("pageName").value; // obtenemos el valor de la pagina actual
  //Cargamos productos desde el backend al cargar la pagina, guardamos los productos en la variable global products para usarlos luego en el renderizado

  if (pageName === "Inicio") {
    // Si estamos en la pagina de inicio, listamos todos los productos
    await listarProductos();
  }

  //Comprobamos si el usuario esta logueado
  if (getUserData("UserData")) {
    // console.log("Usuario logueado: " + getUserData('UserData').email);
    isloggedIn = true;
  }

  if (navContainer) {
    // Si existe header

    navContainer.innerHTML = navBarComponent; // remplaza dentro del header el navBar
  }

  if (footerContainer) {
    //  Si existe footer

    footerContainer.innerHTML = footerComponent; // remplaza footer
  }

  const formBusqueda = document.getElementById("formBusqueda");

  if (formBusqueda) {
    formBusqueda.addEventListener("submit", (e) => {
      e.preventDefault();
      const busqueda = formBusqueda.elements.busqueda.value;
      sessionStorage.setItem("busqueda", busqueda);
      window.location.href = "/pages/busqueda.html";
    });
  }

  switch (pageName) {
    case "Inicio":
      renderizarCards(pageName);

      break;

    case "Alimentos":
      renderizarCards(pageName);
      // console.log("Cargando productos de alimentos...");
      break;

    case "Juguetes":
      renderizarCards(pageName);
      //     console.log(pageName);
      //  console.log("Cargando productos de Juguetes...");

      break;

    case "Accesorios":
      renderizarCards(pageName);
      //   console.log(pageName);
      //  console.log("Cargando productos de Accesorios...");

      break;

    case "Busqueda":
      // Obtener palabra buscada del sessionStorage
      const termino = sessionStorage.getItem("busqueda");

      // Mostrar el término en algún elemento del HTML
      // document.getElementById("resultadoBusqueda").innerText = termino;
      document.getElementById("resultadoBusqueda").textContent = termino ?? ""; // Cambiamos el texto por el termino si no queda en blanco

      //    console.log(pageName);
      //    console.log("Cargando productos de busqueda...");

      //Filtramos todos los productos que sean iguales al titulo a su vez convertimos a minuscula
      // Filtrar tipo SQL: nombre LIKE '%termino%'
      /*const filtro = products.filter(p =>
                p.title.toLowerCase().includes(termino)
            );*/

      let filtro = await buscarProductos(termino); // realizamos la peticion al backend para filtrar los productos por categoria, guardamos los productos filtrados en la variable global products para usarlos luego en el renderizado

      // Renderizamos/hacemos aparecer las cards de productos
      cardContainer.innerHTML = filtro
        .map((p) =>
          cardComponent(
            p.img,
            p.nuevo,
            p.title,
            p.description,
            p.price,
            p.quantity,
          ),
        )
        .join("");

      // Activar botones "Agregar al carrito"
      AgregarProductoCarrito(filtro);
      IncrementarProductoCantidad(filtro);
      RestarProductoCantidad(filtro);

      break;

    case "Carrito":
      let cuponaplicado = false;
      let cuponValido = "MISHI10";
      let finalTotal = 0;
      let productosTotal = 0;
      let htmlCarrito = document.getElementById("carrito");
      let htmlFinalTotal = document.getElementById("finalTotal");
      let htmlProductosFinal = document.getElementById("finalProductos");
      let htmlCuponDescuento = document.getElementById("btnAplicarDescuento");

      // Renderizamos/hacemos aparecer las cards de productos
      htmlCarrito.innerHTML = carrito
        .map((p) => {
          const price = parseFloat(p.price.replace("$", "")) || 0; //convertimos a float o 0, a su vez remplazamos $ por nada(eliminamos el simbolo).
          const qty = parseInt(p.quantity) || 0; // convertimos a Int  o ponemos 0
          const total = price * qty;
          productosTotal += qty;
          finalTotal += total;
          return qty > 0
            ? `
                        <tr class="trProducto">
                            <td class="td-producto text-center fw-bold">
                                <img src="${p.img}" width="50px" height="50px" /> ${p.title}
                            </td>
                            <td><span class="quantity">${qty}</span></td>
                            <td><span class="price">$${price}</span></td>
                            <td><span class="total">$${total}</span></td>
                            <td class="text-center">
                                <button class="btn btn-sm btn-outline-danger btn_restar">
                                    <i class="fa-solid fa-minus"></i>
                                </button>

                                <button class="btn btn-sm btn-outline-success btn_sumar">
                                    <i class="fa-solid fa-plus"></i>
                                </button>
                            </td>
                        </tr>
                        `
            : "";
        })
        .join("");

      htmlFinalTotal.innerHTML = finalTotal;

      htmlProductosFinal.innerHTML = productosTotal;

      // Activamos funcionalidades para incrementar o decrementar productos en el carrrito
      IncProductoCantidadCarrito(carrito);
      RestProductoCantidadCarrito(carrito);

      //Listener para el boton de aplicar descuento
      htmlCuponDescuento.addEventListener("click", () => {
        let htmlCupon = document.getElementById("porcentajeDescuento").value;
        let htmlCuponT = document.getElementById("porcentajeDescuento");

        let codigoAplicado = document.getElementById("codigoAplicado");

        console.log(htmlCupon);

        if (htmlCupon === cuponValido) {
          let sumaBase = 0;
          const htmlTotal = document.getElementsByClassName("total");

          //Itineramos sobre todos los totales de cada producto, le borramos su $, y acumulamos
          for (let i = 0; i < htmlTotal.length; i++) {
            const valor =
              parseFloat(htmlTotal[i].innerText.toString().replace("$", "")) ||
              0;
            sumaBase += valor;
          }

          let totalConDescuento = sumaBase - (sumaBase * 10) / 100;

          MsgAlerta("CUPON_VALIDO");
          cuponaplicado = true;

          // aplicamos el descuento y cambiamos visualmente
          htmlFinalTotal.innerText = totalConDescuento;

          htmlCuponDescuento.disabled = true; //deshabilitamos el boton
          htmlCuponT.disabled = true;
          codigoAplicado.innerHTML = `
                <div class="alert alert-success" role="alert">
                ¡Cupón del 10% aplicado al precio total!
                </div>
                `;
          //Desactivamos botones de incrementar y decrementar productos
          const botonSumar = document.getElementsByClassName("btn_sumar");
          //Iteramos sobre los botones y les agregamos el evento click
          for (let i = 0; i < botonSumar.length; i++) {
            botonSumar[i].disabled = true;
          }
          const botonRestar = document.getElementsByClassName("btn_restar");
          //Iteramos sobre los botones y les agregamos el evento click
          for (let i = 0; i < botonRestar.length; i++) {
            botonRestar[i].disabled = true;
          }
        } else {
          MsgAlerta("CUPON_INVALIDO");
        }
      });

      let btnFinalizar = document.getElementById("btnFinalizar");

      btnFinalizar.addEventListener("click", async () => {
        if (carrito.length === 0) {
          MsgAlerta("CARRITO_VACIO");
          return;
        } else {
          try {

            //Obtenemos los datos del usuario guardados en el sessionStorage para enviarlos junto con la compra al backend
            const usuarioGuardado = JSON.parse(
              sessionStorage.getItem("UserData"),
            );

            // Si no hay usuario guardado, mostramos un mensaje de error y salimos
            if (!usuarioGuardado) {
              MsgAlerta("USUARIO_NO_LOGUEADO");
              return;
            }

            //Obtenemos el codigo aplicado si es que se aplico alguno, para enviarlo junto con la compra al backend
            let cuponIngresadoValido = "";
            const htmlCuponInput = document.getElementById(
              "porcentajeDescuento",
            );
            let htmlCupon = htmlCuponInput ? htmlCuponInput.value : "";
            if (htmlCupon === cuponValido) {
              cuponIngresadoValido = htmlCupon;
            }

            // Creamos el objeto de compra con los datos del usuario, los productos del carrito, la fecha actual y el estado de la compra
            const compra = {
              usuario: usuarioGuardado,
              productos: carrito.map((p) => ({
                ...p, // copiamos las propiedades del producto
                subtotal: parseFloat(p.price.replace("$", "")) * p.quantity,
              })), // copiamos los productos del carrito y les agregamos el subtotal (precio * cantidad) para cada producto
              productosTotal: productosTotal,
              cupon: cuponIngresadoValido, // agregamos el cupon utilizado en la compra, si es que se utilizo alguno
              //total: finalTotal,
              // fecha: new Date().toISOString(), // obtenemos la fecha actual en formato ISO
              //estado: "pendiente", // por defecto la compra queda en estado pendiente
            };

            const res = await fetch("/orders/newOrder", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(compra), //enviamos el objeto de compra al backend
            });

            // Si la respuesta no es ok, redirigimos a la pagina de error pasando el status code por query params
            if (!res.ok) {
              window.location.href = `/pages/error.html?statusCode=${res.status}`;
              return;
            }
            const data = await res.json();
            console.log("Respuesta backend:", data);

            MsgAlerta("COMPRA_EXITOSA");

            // creamos una variable nro de orden, que obtiene el nro de la orden de compra
            // devuelto por el backend, lo guardamos en sessionStorage para que persista después del redirect,
            // y lo mostramos en la pagina de compra finalizada.
            let nroOrden = data.ordernro; // guardamos el numero de orden de compra devuelto por el backend
            // Guardar en sessionStorage para que persista después del redirect
            try {
              sessionStorage.setItem("orderId", String(nroOrden));
            } catch (e) {
              console.error("No se pudo guardar orderId en sessionStorage", e);
            }

            setCarrito([]); // vaciamos el carrito al finalizar la compra

            window.location.href = "/pages/compraFinalizada.html";
          } catch (error) {
            console.error("Error al finalizar compra:", error);
            MsgAlerta("ERROR_COMPRA");
          }
        }
      });
      break;
    case "compraFinalizada":
         const storedOrderId = sessionStorage.getItem("orderId");
      if (isloggedIn && storedOrderId) {
        let orderIdElement = document.getElementById("orderId");
        // Intentar leer el numero de orden desde sessionStorage (guardado antes del redirect)
        const storedOrderId = sessionStorage.getItem("orderId");
        if (orderIdElement) {
          orderIdElement.textContent = storedOrderId ? storedOrderId : ""; // mostramos el numero de orden de compra
        }
        sessionStorage.removeItem("orderId");
        break;
      } else {
        window.location.href = `/index.html`;
      }
      break;
  }

  //Agregar evento al boton de logout si el usuario esta logueado
  if (isloggedIn) {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        Logout("UserData"); //llama a la funcion de logout del SessionStorageController.js para eliminar la sesion y redirigir al home
      });
    }
  }
});
