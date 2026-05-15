import { setUserData, getUserData } from '../../utils/SessionStorageController.js';
import { MsgAlerta } from '../../utils/AlertController.js';


// --- Login de forma asincrona ---
async function loginUsuario(usuario, password) {
    try {
        const res = await fetch('/accounts/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: usuario, password: password })
        });

        // Si la respuesta no es ok, mostramos error de login o redirigimos si es un error servidor
        if (!res.ok) {
            if (res.status >= 500) {
                window.location.href = `/pages/error.html?statusCode=${res.status}`;
                return;
            }
            MsgAlerta('LOGIN_ERRONEO');
            return;
        }

        const data = await res.json();
        console.log("Data:", data);

        MsgAlerta('LOGIN_EXITOSO');

        //Guardamos la sesion del usuario en sessionStorage, enviamos la KEY los VALUE con datos del usuario
        setUserData('UserData', { email: data.email, name: data.nombre, apellido: data.apellido, fechaNacimiento: data.fechaNacimiento, domicilio: data.domicilio });
        
        //redirigimos al usuario al index.html
        window.location.href = "/index.html";

    } catch (error) {
        console.error("Error al iniciar sesion:", error);
        MsgAlerta('LOGIN_ERRONEO');
    }
}


window.addEventListener('load', async() => {

    //Buscamos el boton del formulario de login
    let loginForm = document.getElementById('loginForm');

    if (getUserData('UserData')) {
        //Si ya hay un usuario logueado, lo redirigimos al index.html
        window.location.href = "/index.html";
    }

    //Al hacer click en el boton de login
    loginForm.addEventListener('submit', function (event) {

        event.preventDefault(); // Evita el envio del formulario por defecto

        let usuario = document.getElementById('email').value;
        let password = document.getElementById('password').value;

        console.log("Usuario que intenta iniciar sesion: " + usuario);
        console.log("Contrasena del usuario: " + password);

        //Llamamos a la funcion de loginUsuario, pasandole el email y la contrasena del usuario
        loginUsuario(usuario, password);

    });

});
