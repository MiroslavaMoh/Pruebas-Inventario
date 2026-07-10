/*
Solicitar exactamente la cantidad disponible en stock (debe devolver true).

• Solicitar una unidad más de la disponible (debe devolver false).

• Solicitar 0 unidades (debe devolver false).

• Solicitar una cantidad negativa (debe devolver false).
*/

const {validarStock} = require('../src/inventario'); 

describe('validarStock', () => {
    test('solicita cantidad exacta en stock', () => { 
        const stock = 10;
        const cantidadSolicitada = 10;
        expect(validarStock(stock, cantidadSolicitada)).toBe(true); 
    }); 

    test('solicita una unidad más de la disponible', () => { 
        const stock = 120;
        const cantidadSolicitada = 121;
        expect(validarStock(stock, cantidadSolicitada)).toBe(false); 
    }); 

    test('solicita 0 unidades', () => { 
        const stock = 120;
        const cantidadSolicitada = 0;
        expect(validarStock(stock, cantidadSolicitada)).toBe(false); 
    }); 

    test('solicita una cantidad negativa', () => { 
        const stock = 120;
        const cantidadSolicitada = -10;
        expect(validarStock(stock, cantidadSolicitada)).toBe(false); 
    }); 
});