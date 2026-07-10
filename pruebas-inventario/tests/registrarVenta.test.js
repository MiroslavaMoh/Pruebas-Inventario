/*
Objetivo: Aislar registrarVenta del módulo notificaciones para no depender de su implementación real.

Al inicio del archivo de prueba, usa jest.mock('../src/notificaciones').

• Escribe un test donde, tras la venta, el stock quede en 5 o más: notificarStockBajo NO debe haberse llamado.

• Escribe un test donde, tras la venta, el stock quede por debajo de 5: notificarStockBajo SÍ debe haberse llamado, y con el producto correcto.

• Escribe un test que confirme que producto.stock se descontó correctamente en ambos casos.

Pista (sin resolverlo por ti): Después de mockear el módulo, importa la función mockeada (const { notificarStockBajo } = require('../src/notificaciones')) y usa expect(notificarStockBajo).toHaveBeenCalledWith(...) o .not.toHaveBeenCalled().

Entregable: 3 tests en tests/registrarVenta.test.js que verifiquen tanto el cambio de stock como si se notificó o no.
*/

jest.mock('../src/notificaciones');

const { registrarVenta } = require('../src/inventario');
const { notificarStockBajo } = require('../src/notificaciones');

describe('registrarVenta', () => {
    test('si el stock queda en 5 o más, no se notifica', async () => {
        notificarStockBajo.mockClear();

        const producto = { stock: 10 };
        const cantidadVendida = 5;

        await registrarVenta(producto, cantidadVendida);

        //Aqui se purba si se desconto correctamente, no creo nesesario hacer una prueba adicional para cada caso.
        expect(producto.stock).toBe(5);
        expect(notificarStockBajo).not.toHaveBeenCalled();
    });

    test('si el stock queda por debajo de 5, se notifica', async () => {
        notificarStockBajo.mockClear();

        const producto = { stock: 10 };
        const cantidadVendida = 6;

        await registrarVenta(producto, cantidadVendida);

        //Aqui se purba si se desconto correctamente, no creo nesesario hacer una prueba adicional para cada caso.
        expect(producto.stock).toBe(4);
        expect(notificarStockBajo).toHaveBeenCalledWith(producto);
    });
});