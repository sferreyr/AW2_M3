import { setUserData, getUserData } from '../../utils/SessionStorageController.js';
import { MsgAlerta } from '../../utils/AlertController.js';




// --- Registro de forma asincrona ---
async function RegisterUser(usuario, password, nombre, apellido, fechaNacimiento, domicilio) {
    try {
        const res = await fetch('/accounts/newUser', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: usuario, password: password, nombre: nombre, apellido: apellido, fechaNacimiento: fechaNacimiento, domicilio: domicilio })
        });

        // Si la respuesta no es ok, manejamos error de registro o redirigimos si es servidor
        if (!res.ok) {
            if (res.status >= 500) {
                window.location.href = `/pages/error.html?statusCode=${res.status}`;
                return;
            }
            MsgAlerta('REGISTRO_FALLIDO');
            return;
        }

        const data = await res.json();
        console.log("Data:", data);

        MsgAlerta('REGISTRO_EXITOSO');

        //Guardamos la sesion del usuario en sessionStorage, enviamos la KEY los VALUE con datos del usuario
        setUserData('UserData', { email: data.email, name: data.nombre, apellido: data.apellido, fechaNacimiento: data.fechaNacimiento, domicilio: data.domicilio });
        
        //redirigimos al usuario al index.html
        window.location.href = "/index.html";

    } catch (error) {
        console.error("Error al registrar usuario:", error);
        MsgAlerta('REGISTRO_FALLIDO');
    }
}



window.addEventListener('load', () => {
    //Buscamos el boton del formulario de register
    let registerForm = document.getElementById('registerForm');

    if (getUserData('UserData')) {
        //Si ya hay un usuario logueado, lo redirigimos al index.html
        window.location.href = "/index.html";
    }

    //Al hacer click en el boton de register
    registerForm.addEventListener('submit', function (event) {

        event.preventDefault(); // Evita el envio del formulario por defecto

        let frmEmail = document.getElementById('email').value;
        let frmPassword = document.getElementById('password').value;
        let frmNombre = document.getElementById('nombre').value;
        let frmApellido = document.getElementById('apellido').value;
        let frmFechaNacimiento = document.getElementById('fechaNacimiento').value;
        let frmDomicilio = document.getElementById('domicilio').value;

        console.log("Usuario que intenta registrarse: " + frmEmail);

        //Llamamos a la funcion de RegisterUser, pasandole el email, la contrasena y los demas datos del usuario
        RegisterUser(frmEmail, frmPassword, frmNombre, frmApellido, frmFechaNacimiento, frmDomicilio);

    });
});


