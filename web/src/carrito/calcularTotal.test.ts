import { describe, expect, it } from 'vitest';
import { calcularTotal } from './calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 para un carrito vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('calcula el total de un producto con descuento redondeado a 2 decimales', () => {
    const total = calcularTotal([
      { precio: 19.99, cantidad: 2, descuento: 0.15 },
    ]);

    expect(total).toBe(33.98);
  });

  it('lanza un error cuando algún item tiene cantidad negativa', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: -1 }]),
    ).toThrowError('Cantidad inválida');
  });
});
