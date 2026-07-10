async function notificarStockBajo(producto) { 
    // En un sistema real, aquí se enviaría un correo o push. 
    console.log(`Stock bajo: ${producto.nombre}`); 
} 
    module.exports = { notificarStockBajo };