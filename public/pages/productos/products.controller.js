import { setUserData, getUserData } from '../../utils/SessionStorageController.js';
import { MsgAlerta } from '../../utils/AlertController.js';


// --- Listar Productos ---
//solicitamos al backend la lista de productos disponibles, luego mostramos un mensaje de alerta segun el resultado obtenido
async function listarProductos() {
    try {
        const res = await fetch('/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({  })
        });

        // Si la respuesta no es ok, redirigimos a la pagina de error
        if (!res.ok) {
            window.location.href = `/pages/error.html?statusCode=${res.status}`;
            return;
        }

        const data = await res.json();
        console.log("Data:", data);
        MsgAlerta('PRODUCTOS_LISTADOS');

    } catch (error) {
        console.error("Error al listar productos:", error);
        MsgAlerta('PRODUCTOS_LISTADO_FALLIDO');
    }
}


// --- Listar Productos al cargar la pagina ---
window.addEventListener('load', async() => {
listarProductos();
   

});
