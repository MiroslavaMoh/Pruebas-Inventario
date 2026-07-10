// tests/calcularTotalInventario.test.js 
const { calcularTotalInventario } = require('../src/inventario'); 

describe('calcularTotalInventario', () => { 
    test('devuelve 0 con un arreglo vacío', () => { 
        expect(calcularTotalInventario([])).toBe(0); 
    }); 

    test('suma precio * stock de varios productos', () => { 
        const productos = [ 
            { precio: 10, stock: 5 }, 
            { precio: 20, stock: 2 }, 
        ];
        expect(calcularTotalInventario(productos)).toBe(90); 
    });

    test('ignora productos con stock en 0', () => { 
        const productos = [{ precio: 100, stock: 0 }]; 
    expect(calcularTotalInventario(productos)).toBe(0); 
    }); 
});
