

## Rutas del backend

Las rutas se definen en `index.js`:

```js
app.use('/products/', productsRouter)
app.use('/accounts/', usuariosRouter)
app.use('/orders/', ordersRouter)
```

### Productos

Ruta base:

```txt
/products/
```

| Metodo | Ruta | Body / Parametros | Descripcion |
|---|---|---|---|
| [ POST ] | `/products/` | No necesita body | Devuelve todos los productos |
| [ POST ] | `/products/search` | `{ "busqueda": "texto" }` | Busca productos por coincidencia en el nombre |
| [ POST ] | `/products/filter` | `{ "categoria": "Alimentos" }` | Filtra productos por categoria |

Ejemplo de busqueda:

```json
{
  "busqueda": "perro"
}
```

Ejemplo de filtro:

```json
{
  "categoria": "Alimentos"
}
```

### Usuarios

Ruta base:

```txt
/accounts/
```

| Metodo | Ruta | Body / Parametros | Descripcion |
|---|---|---|---|
| [ GET ] | `/accounts/` | No necesita body | Ruta inicial de usuarios |
| [ GET ] | `/accounts/:id` | `id` por URL | Devuelve la informacion de un usuario |
| [ GET ] | `/accounts/order/:order` | `asc` o `desc` por URL | Ordena usuarios por nombre |
| [ POST ] | `/accounts/login` | `{ "email": "...", "password": "..." }` | Inicia sesion |
| [ POST ] | `/accounts/newUser` | Datos del usuario | Crea un nuevo usuario |
| [ PUT ] | `/accounts/:id` | Campos a modificar | Actualiza un usuario existente |
| [ DELETE ] | `/accounts/:id` | `id` por URL | Elimina un usuario |

Ejemplo de login:

```json
{
  "email": "usuario@mail.com",
  "password": "123456"
}
```

Ejemplo de nuevo usuario:

```json
{
  "email": "usuario@mail.com",
  "password": "123456",
  "nombre": "Nombre",
  "apellido": "Apellido",
  "fechaNacimiento": "2000-01-01",
  "domicilio": "Calle 123"
}
```

### Ventas / Ordenes

Ruta base:

```txt
/orders/
```

| Metodo | Ruta | Body / Parametros | Descripcion |
|---|---|---|---|
| [ GET ] | `/orders/` | No necesita body | Devuelve todas las ordenes de compra |
| [ POST ] | `/orders/newOrder` | Datos de la compra | Genera una nueva orden de compra |

Ejemplo de nueva orden:

```json
{
  "usuario": {
    "email": "usuario@mail.com",
    "nombre": "Nombre",
    "apellido": "Apellido",
    "domicilio": "Calle 123"
  },
  "productos": [
    {
      "title": "Alimento para Perros",
      "category": "Alimentos",
      "price": "$5000.00",
      "quantity": 2,
      "subtotal": 10000
    }
  ],
  "productosTotal": 2,
  "cupon": "MISHI10"
}
```

Los campos restantes de la orden, como `id`, `ordernro`, `total`, `fecha` y `estado`, son generados por el backend.

## Carrito de compras

El carrito se guarda en `localStorage` con la clave:

```txt
Carrito
```
Esto permite conservar los productos agregados aunque se recargue la pagina.

La informacion del usuario logueado se guarda en `sessionStorage` con la clave:

```txt
UserData
```
