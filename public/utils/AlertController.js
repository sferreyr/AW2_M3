




// Definimos los tipos de mensajes para el carrito
const TiposMensaje = {
  //MSG de Login
  LOGIN_EXITOSO: { title: "Notificacion", texto: "Inicio de sesión exitoso", color: "bg-success" },
  LOGIN_ERRONEO: { title: "Notificacion", texto: "No se pudo iniciar sesion. Usuario o contraseña incorrectos.", color: "bg-danger" },
  LOGIN_FALLIDO: { title: "Notificacion", texto: "Error en el inicio de sesión", color: "bg-danger" },

  //MSG de Registro
  REGISTRO_EXITOSO: { title: "Notificacion", texto: "Cuenta creada exitosamente", color: "bg-success" },
  REGISTRO_FALLIDO: { title: "Notificacion", texto: "Error en la creacion de cuenta", color: "bg-danger" },

  //MSG de Usuario
  USUARIO_NO_LOGUEADO: { title: "Notificacion", texto: "Debes iniciar sesión para realizar esta acción", color: "bg-warning" },
  USUARIO_LOGUEADO: { title: "Notificacion", texto: "Ya has iniciado sesión", color: "bg-info" },
  
  //MSG de Carrito
  PRODUCTO_AGREGADO: { title: "Notificacion", texto: "Producto agregado al carrito", color: "bg-success" },
  PRODUCTO_INCREMENTADO: { title: "Notificacion", texto: "Producto incrementado", color: "bg-success" },
  PRODUCTO_DECREMENTADO: { title: "Notificacion", texto: "Producto decrementado", color: "bg-warning" },
  PRODUCTO_ELIMINADO: { title: "Notificacion", texto: "Producto eliminado", color: "bg-danger" },

    //MSG de Productos
  PRODUCTOS_LISTADOS: { title: "Notificacion", texto: "Productos listados exitosamente", color: "bg-success" },
  PRODUCTOS_LISTADO_FALLIDO: { title: "Notificacion", texto: "Error al listar productos", color: "bg-danger" },
  PRODUCTOS_FILTRADO: { title: "Notificacion", texto: "Productos filtrados exitosamente", color: "bg-success" },
  PRODUCTOS_FILTRO_FALLIDO: { title: "Notificacion", texto: "Error al filtrar productos", color: "bg-danger" },
  PRODUCTOS_BUSQUEDA_FALLIDA: { title: "Notificacion", texto: "Error al buscar productos", color: "bg-danger" },
  PRODUCTOS_BUSQUEDA_EXITOSA: { title: "Notificacion", texto: "Productos encontrados exitosamente", color: "bg-success" },


  //MSG de Cupon
  CUPON_VALIDO: { title: "Notificacion", texto: "¡Excelente! Cupon aplicado con ¡Exito!", color: "bg-success" },
  CUPON_INVALIDO: { title: "Notificacion", texto: "Código inexistente", color: "bg-danger" },

  //MSG de Compra
  COMPRA_EXITOSA: { title: "Notificacion", texto: "Compra realizada con éxito", color: "bg-success" },
  COMPRA_FALLIDA: { title: "Notificacion", texto: "Error al procesar la compra", color: "bg-danger" },
  CARRITO_VACIO: { title: "Notificacion", texto: "No se puede finalizar la compra. El carrito está vacío.", color: "bg-warning" },  
};



export const MsgAlerta = (tipo, txtadicional) => {
  const { title, texto, color } = TiposMensaje[tipo];


  const Istoast = document.getElementById("liveToast");

  // Si no existe el toast en el HTML, cancelamos
  if (!Istoast) {
    console.error("No se encontró el elemento #liveToast en el HTML.");
    return;
  }

  // Cambiamos color de fondo según el tipo de mensaje reemplazando su class
  Istoast.className = `toast align-items-center text-white ${color} border-0`;

  // Actualizamos titulo (header)
  const header = Istoast.querySelector(".toast-header strong");
  if (header) header.textContent = title; //Si existe el header, reemplazamos el titulo


  if (txtadicional) {
    // Actualizamos el body mensaje
    const body = Istoast.querySelector(".toast-body");
    if (body) body.innerHTML = texto + " " + txtadicional; // Si existe el body, reemplazamos el texto

  } else {
    // Actualizamos el body mensaje
    const body = Istoast.querySelector(".toast-body");
    if (body) body.innerHTML = texto; // Si existe el body, reemplazamos el texto

  }

  // Inicializamos el toast de Bootstrap y configuramos opciones
  const toast = bootstrap.Toast.getOrCreateInstance(Istoast, {
    autohide: true,
    delay: 2500
  });

  // Mostramos el toast
  toast.show();
};
