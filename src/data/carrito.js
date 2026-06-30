export const carrito = []

export const agregarAlCarrito = (meal) => {
    carrito.push(meal)
}

export const vaciarCarrito = () => {
    carrito.splice(0, carrito.length)
}