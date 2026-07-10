const {notificarStockBajo} = require('../src/notificaciones'); 

describe('notificarStockBajo', () => {
    test('notifica cuando el stock es bajo', () => {
        const producto = { nombre: 'Producto A', stock: 3 };
        console.log = jest.fn(); // Mockear console.log

        notificarStockBajo(producto);

        expect(console.log).toHaveBeenCalledWith('Stock bajo: Producto A');
    });
});