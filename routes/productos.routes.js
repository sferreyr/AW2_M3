import { response, Router } from 'express'
import { readFile, writeFile } from 'fs/promises'

/*Rutas de productos*/
const fileProducts = await readFile('./data/data.json', 'utf-8')
const productsData = JSON.parse(fileProducts)

const router = Router()

/* 
**************************************  PETICION POST GENERAL  ************************************** 
*/

// Obtener todos los productos
router.post('/', (req, res) => {
    const resultado = productsData; //filtramos solo los productos activos para mostrar
    if (resultado) {
        return res.status(200).json(resultado)
    }
    return res.status(404).json('Producto no encontrado') //404 Not Found: Indica que el recurso solicitado no se encuentra en el servidor.
})

/* 
**************************************  PETICIONES POST  ************************************** 
*/

//filtrar productos por categoria mediante peticion POST
router.post('/filter', (req, res) => {
    const { categoria } = req.body //recibimos la categoria para filtrar los productos

    console.log("Categoria recibida:", categoria); // Agrega este log para verificar la categoría recibida
    console.log("Datos recibidos:", req.body); // Agrega este log para verificar todos los datos recibidos
    if (categoria === undefined) { //comprobamos que se haya enviado la categoria para filtrar los productos
        return res.status(400).json('Faltan datos para filtrar los productos') //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
    }
    const resultado = productsData.filter(p => 
        p.category === categoria //filtramos los productos que tengan la categoria solicitada
    )

    //comprobamos si se encontraron productos en la categoria solicitada, si no se encontraron devolvemos un error, sino devolvemos los productos encontrados
    if (resultado.length === 0) {
        return res.status(404).json('No se encontraron productos en esa categoria') //404 Not Found: Indica que el recurso solicitado no se encuentra en el servidor.
    }else{
        return res.status(200).json(resultado)
    }
})



//buscar productos por busqueda mediante peticion POST
router.post('/search', (req, res) => {
    const { busqueda } = req.body //recibimos la busqueda para filtrar los productos    

    console.log("Busqueda recibida:", busqueda); // Agrega este log para verificar la búsqueda recibida
    console.log("Datos recibidos:", req.body); // Agrega este log para verificar todos los datos recibidos
    if (!busqueda) { //comprobamos que se haya enviado la busqueda para filtrar los productos
        return res.status(400).json('Faltan datos para filtrar los productos') //400 Bad Request: Indica que la solicitud del cliente es incorrecta o defectuosa.
    }
    const resultado = productsData.filter(p => 
        p.title.toLowerCase().includes(busqueda.toLowerCase()) //filtramos los productos que contengan la busqueda en su nombre
    )

    //comprobamos si se encontraron productos en la categoria solicitada, si no se encontraron devolvemos un error, sino devolvemos los productos encontrados
    if (resultado.length === 0) {
        return res.status(404).json('No se encontraron productos para esa búsqueda') //404 Not Found: Indica que el recurso solicitado no se encuentra en el servidor.
    }else{
        return res.status(200).json(resultado)
    }
})

//Exportamos ruta
export default router;



