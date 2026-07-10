/*
Usa jest.useFakeTimers() y jest.setSystemTime() para fijar “hoy” en una fecha conocida antes de cada test.

• Caso: una fecha de caducidad 10 días en el futuro debe devolver 10.

• Caso: una fecha de caducidad igual a hoy debe devolver 0.

• Caso: una fecha de caducidad ya pasada debe devolver un número negativo.

Recuerda restaurar los timers reales después de cada test (jest.useRealTimers()).
*/


const {calcularDiasParaCaducidad} = require('../src/inventario'); 

describe('calcularDiasParaCaducidad', () => {
    test('devuelve el número correcto de días para una fecha de caducidad en el futuro', () => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date('2023-01-01'));

        const fechaCaducidad = new Date('2023-01-11');
        expect(calcularDiasParaCaducidad(fechaCaducidad)).toBe(10);
    });

    test('devuelve 0 para una fecha de caducidad igual a hoy', () => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date('2023-01-01'));

        const fechaCaducidad = new Date('2023-01-01');
        expect(calcularDiasParaCaducidad(fechaCaducidad)).toBe(0);
    });

    test('devuelve un número negativo para una fecha de caducidad ya pasada', () => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date('2023-01-01'));

        const fechaCaducidad = new Date('2022-12-25');
        expect(calcularDiasParaCaducidad(fechaCaducidad)).toBe(-7);
    });

    afterAll(() => {
        jest.useRealTimers();
    });
});