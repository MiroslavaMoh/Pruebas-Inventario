// tests/aplicarDescuentos

/*
• Descuento de 0% devuelve el precio original.

• Descuento de 100% devuelve 0.

• Descuento de 20% sobre 100 devuelve 80.

• Un porcentaje negativo (por ejemplo, -10) lanza un error.

• Un porcentaje mayor a 100 (por ejemplo, 150) lanza un error
*/
const {aplicarDescuento} = require('../src/inventario'); 

describe('aplicarDescuento', () => {
    test('devuelve precio original con 0 de descuento', () => { 
        const precio = 120;
        const descuento = 0;
        expect(aplicarDescuento(precio,descuento)).toBe(precio); 
    }); 

    test('devuelve precio 0 con descuento del 100%', () => { 
        const precio = 120;
        const descuento = 100;
        expect(aplicarDescuento(precio,descuento)).toBe(0); 
    }); 

    test('producto de 100 devuelve precio 80 con descuento del 20%', () => { 
        const precio = 100;
        const descuento = 20;
        expect(aplicarDescuento(precio,descuento)).toBe(80); 
    }); 

    test('descuento negativo', () => { 
        const precio = 100;
        const descuento = -10;
        expect(() => aplicarDescuento(precio,descuento)).toThrow('Porcentaje de descuento inválido');
    }); 

    test('descuento mayor a 100', () => { 
        const precio = 120;
        const descuento = 150;
        expect(() => aplicarDescuento(precio,descuento)).toThrow('Porcentaje de descuento inválido');
    }); 
});