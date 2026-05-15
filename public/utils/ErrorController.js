

//obtenemos el status code del error desde los query params para mostrar el mensaje de error correspondiente en la pagina de error
const params = new URLSearchParams(window.location.search);

const statusCode = params.get("statusCode") || "500";
const tituloError = document.getElementById("tituloError");
const imagenError = document.getElementById("imagenError");
const mensajeError = document.getElementById("mensajeError");

//https://http.dog/[code].jpg

const urls_error = [
    "https://http.cat/images/",
    "https://http.dog/"
];

// Seleccionamos aleatoriamente una de las URLs de error para mostrar una imagen diferente cada vez que se cargue la pagina
const randomUrl = urls_error[Math.floor(Math.random() * urls_error.length)]; //length es el largo del array
console.log(randomUrl);


const errores = {

    400: "La solicitud enviada no es válida.",
    401: "Tenés que iniciar sesión para continuar.",
    403: "No tenés permiso para realizar esta acción.",
    404: "No se encontró el recurso solicitado.",
    500: "Hubo un error interno en el servidor."
};

tituloError.textContent = `Error ${statusCode}`;
mensajeError.textContent = errores[statusCode] || "Ocurrió un error inesperado.";
imagenError.src = `${randomUrl}${statusCode}.jpg`;
imagenError.alt = `Error HTTP ${statusCode}`;