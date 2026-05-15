import express from 'express'
import 'dotenv/config'
import { readFile, writeFile } from 'fs/promises'
import { env } from 'process';
import usuariosRouter from './routes/usuarios.routes.js'
import productsRouter from './routes/productos.routes.js'
import ordersRouter from './routes/ventas.routes.js'



const app = express()

const port = env.PORT || 3000

app.use(express.json());

app.listen(port, () => {
    console.log(`Servidor levantado en puerto ${port}`)
})


app.use(express.static('public')) // servir archivos estaticos desde la carpeta public   



/* RUTAS DE PRODUCTOS */
app.use('/products/', productsRouter)

/* RUTAS DE USUARIOS */
app.use('/accounts/', usuariosRouter)

/* RUTAS DE VENTAS */
app.use('/orders/', ordersRouter)




app.get('/', (req, res) => {
    res.send('Bienvenido al Backend, este es el index principal')
})

