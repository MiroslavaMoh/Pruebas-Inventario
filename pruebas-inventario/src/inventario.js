const { notificarStockBajo } = require('./notificaciones'); 

function calcularTotalInventario(productos) { 
return productos.reduce( 
    (total, p) => total + p.precio * p.stock, 
    0 ); 
} 
    
function aplicarDescuento(precio, porcentaje) { 
    if (porcentaje < 0 || porcentaje > 100) { 
        throw new Error('Porcentaje de descuento inválido'); 
    } return precio - (precio * porcentaje) / 100; 
} 

function validarStock(stock, cantidadSolicitada) {
    if (cantidadSolicitada <= 0) return false;
    return cantidadSolicitada <= stock;
}

async function registrarVenta(producto, cantidadVendida) { 
    producto.stock -= cantidadVendida; 
    if (producto.stock < 5) { 
        await notificarStockBajo(producto); 
    } 
    return producto; 
}

function calcularDiasParaCaducidad(fechaCaducidad) { 
    const hoy = new Date(); 
    const diffMs = new Date(fechaCaducidad) - hoy; 
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24)); 
} 

module.exports = { 
    calcularTotalInventario,
    aplicarDescuento, 
    validarStock, 
    registrarVenta, 
    calcularDiasParaCaducidad, 
};
