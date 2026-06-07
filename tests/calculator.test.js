import { describe, it, expect } from 'vitest';
import { Calculator } from '../src/calculator.js';

describe('Calculator', () => {
  const calculator = new Calculator();

  describe('add', () => {
    it('складывает два положительных числа', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    it('складывает отрицательные числа', () => {
      expect(calculator.add(-2, -3)).toBe(-5);
    });

    it('складывает положительное и отрицательное число', () => {
      expect(calculator.add(10, -4)).toBe(6);
    });

    it('складывает числа с плавающей точкой', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it('возвращает второй операнд при сложении с нулём', () => {
      expect(calculator.add(0, 7)).toBe(7);
      expect(calculator.add(7, 0)).toBe(7);
    });

    it('возвращает NaN при сложении с NaN', () => {
      expect(calculator.add(NaN, 5)).toBeNaN();
      expect(calculator.add(5, NaN)).toBeNaN();
    });
  });

  describe('subtract', () => {
    it('вычитает два положительных числа', () => {
      expect(calculator.subtract(10, 3)).toBe(7);
    });

    it('вычитает отрицательные числа', () => {
      expect(calculator.subtract(-5, -2)).toBe(-3);
    });

    it('возвращает отрицательный результат', () => {
      expect(calculator.subtract(3, 10)).toBe(-7);
    });

    it('вычитает числа с плавающей точкой', () => {
      expect(calculator.subtract(0.3, 0.1)).toBeCloseTo(0.2);
    });

    it('возвращает исходное число при вычитании нуля', () => {
      expect(calculator.subtract(8, 0)).toBe(8);
    });

    it('возвращает NaN при вычитании с NaN', () => {
      expect(calculator.subtract(NaN, 1)).toBeNaN();
      expect(calculator.subtract(1, NaN)).toBeNaN();
    });
  });

  describe('multiply', () => {
    it('умножает два положительных числа', () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('умножает отрицательные числа', () => {
      expect(calculator.multiply(-3, -4)).toBe(12);
    });

    it('возвращает отрицательный результат при умножении разных знаков', () => {
      expect(calculator.multiply(-2, 6)).toBe(-12);
    });

    it('умножает числа с плавающей точкой', () => {
      expect(calculator.multiply(0.1, 0.2)).toBeCloseTo(0.02);
    });

    it('возвращает ноль при умножении на ноль', () => {
      expect(calculator.multiply(100, 0)).toBe(0);
      expect(calculator.multiply(0, 100)).toBe(0);
    });

    it('возвращает NaN при умножении с NaN', () => {
      expect(calculator.multiply(NaN, 2)).toBeNaN();
      expect(calculator.multiply(2, NaN)).toBeNaN();
    });
  });

  describe('divide', () => {
    it('делит два положительных числа', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    it('делит отрицательные числа', () => {
      expect(calculator.divide(-10, -2)).toBe(5);
    });

    it('возвращает отрицательный результат при делении разных знаков', () => {
      expect(calculator.divide(-10, 2)).toBe(-5);
    });

    it('делит числа с плавающей точкой', () => {
      expect(calculator.divide(1, 3)).toBeCloseTo(0.3333333);
    });

    it('выбрасывает ошибку при делении на ноль', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Деление на ноль');
      expect(() => calculator.divide(-5, 0)).toThrow('Деление на ноль');
      expect(() => calculator.divide(0, 0)).toThrow('Деление на ноль');
    });

    it('возвращает NaN при делении NaN', () => {
      expect(calculator.divide(NaN, 2)).toBeNaN();
    });
  });
});
