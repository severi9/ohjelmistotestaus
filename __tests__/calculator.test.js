import { divide } from '../src/calculator.js';
    describe('divide()', () => {
        it('divides two valid numbers', () => {
            expect(divide(2, 1)).toBe(2);
        });

        it('throws when dividing by zero', () => {
            expect(() => divide(1, 0)).toThrow(RangeError);
            expect(() => divide(1, 0)).toThrow("Division by zero is not allowed");
        });

        it('throws when first argument is not a number', () => {
            expect(() => divide("6", 2)).toThrow(TypeError);
        });

        it('throws when second argument is not a number', () => {
            expect(() => divide(6, "2")).toThrow(TypeError);
        });

        it('throws when arguments are undefined', () => {
            expect(() => divide(undefined, 2)).toThrow(TypeError);
        });
    })