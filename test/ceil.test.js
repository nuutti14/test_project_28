import {expect} from "chai";
import ceil from "../src/ceil.js"

describe("Tests for ceil based on test plan", () => {
    // oracle from the test plan
    it('should handle integer values when the precision is omitted', () => {
        expect(ceil(1)).to.equal(1);
    });

    // oracle from the test plan
    it('should handle float values when the precision is omitted', () => {
        expect(ceil(1.01)).to.equal(2);
    });

    // oracle from the test plan
    it('should handle integer values with integer precision values', () => {
        expect(ceil(3, 2)).to.equal(3.00);
    });

    // oracle from the test plan
    it('should handle float values with integer precision values', () => {
        expect(ceil(3.0002, 2)).to.equal(3.01);
    });

    // oracle from the test plan (typo in the test plan!)
    it('should handle negative integer precision values', () => {
        expect(ceil(1234, -2)).to.equal(1300);
    });

    // oracle from the test plan (changed "throws an error" to "returns NaN", both are valid in this case)
    it('should return NaN after providing a float to the precision parameter', () => {
        expect(ceil(3456, 1.2)).to.be.NaN;
    });
});

describe('AI-assisted tests for ceil', () => {
    // Gemini 4 Neon High
    describe('JSDoc examples', () => {
        it('rounds 4.006 up to 5 with default precision', () => {
            expect(ceil(4.006)).to.equal(5);
        });

        it('rounds 6.004 up to 6.01 with precision 2', () => {
            expect(ceil(6.004, 2)).to.equal(6.01);
        });

        it('rounds 6040 up to 6100 with precision -2', () => {
            expect(ceil(6040, -2)).to.equal(6100);
        });
    });

    describe('default precision (precision = 0)', () => {
        it('rounds positive decimals up to the nearest integer', () => {
            expect(ceil(0.0001)).to.equal(1);
            expect(ceil(1.5)).to.equal(2);
            expect(ceil(99.99)).to.equal(100);
        });

        it('returns positive integers unchanged', () => {
            expect(ceil(5)).to.equal(5);
            expect(ceil(100)).to.equal(100);
        });

        it('rounds negative decimals up toward positive infinity', () => {
            expect(ceil(-4.006)).to.equal(-4);
            expect(ceil(-4.9)).to.equal(-4);
            expect(ceil(-0.5)).to.equal(0);
        });

        it('returns negative integers unchanged', () => {
            expect(ceil(-5)).to.equal(-5);
            expect(ceil(-100)).to.equal(-100);
        });

        it('treats omitted, undefined, and 0 precision identically', () => {
            expect(ceil(4.006, 0)).to.equal(5);
            expect(ceil(4.006, undefined)).to.equal(5);
            expect(ceil(-4.006, 0)).to.equal(-4);
            expect(ceil(-4.006, undefined)).to.equal(-4);
        });
    });

    describe('positive precision (decimal places)', () => {
        it('rounds positive numbers up to the specified decimal places', () => {
            expect(ceil(1.0001, 3)).to.equal(1.001);
            expect(ceil(0.1234, 1)).to.equal(0.2);
            expect(ceil(1.005, 2)).to.equal(1.01);
        });

        it('does not change numbers already exact at the given precision', () => {
            expect(ceil(6.01, 2)).to.equal(6.01);
            expect(ceil(5, 2)).to.equal(5);
        });

        it('avoids floating-point scaling errors on exact decimal representations', () => {
            // 0.07 * 100 === 7.000000000000001 in IEEE-754; should remain 0.07
            expect(ceil(0.07, 2)).to.equal(0.07);
            expect(ceil(0.29, 2)).to.equal(0.29);
        });

        it('rounds negative numbers up toward positive infinity at the specified precision', () => {
            expect(ceil(-6.004, 2)).to.equal(-6);
            expect(ceil(-6.019, 2)).to.equal(-6.01);
            expect(ceil(-6.01, 2)).to.equal(-6.01);
        });

        it('handles very small numbers in scientific notation', () => {
            expect(ceil(1e-7, 6)).to.equal(1e-6);
            expect(ceil(5e-7, 7)).to.equal(5e-7);
        });
    });

    describe('negative precision (powers of 10)', () => {
        it('rounds positive numbers up to the nearest multiple of 10^|precision|', () => {
            expect(ceil(41, -1)).to.equal(50);
            expect(ceil(4006, -3)).to.equal(5000);
        });

        it('rounds small positive numbers smaller than the precision unit up to that unit', () => {
            expect(ceil(1, -2)).to.equal(100);
            expect(ceil(0.5, -1)).to.equal(10);
        });

        it('does not change numbers that are already exact multiples', () => {
            expect(ceil(6000, -2)).to.equal(6000);
            expect(ceil(50, -1)).to.equal(50);
        });

        it('rounds negative numbers up toward positive infinity', () => {
            expect(ceil(-6040, -2)).to.equal(-6000);
            expect(ceil(-6000, -2)).to.equal(-6000);
            expect(ceil(-1, -2)).to.equal(0);
        });
    });

    describe('zero, special numeric values, and return type', () => {
        it('returns 0 for zero across precisions', () => {
            expect(ceil(0)).to.equal(0);
            expect(ceil(0, 2)).to.equal(0);
            expect(ceil(0, -2)).to.equal(0);
            expect(ceil(-0)).to.equal(0);
        });

        it('preserves Infinity and -Infinity', () => {
            expect(ceil(Infinity)).to.equal(Infinity);
            expect(ceil(-Infinity)).to.equal(-Infinity);
            expect(ceil(Infinity, 2)).to.equal(Infinity);
            expect(ceil(-Infinity, -2)).to.equal(-Infinity);
        });

        it('returns NaN when input number is NaN', () => {
            expect(ceil(NaN)).to.be.NaN;
            expect(ceil(NaN, 2)).to.be.NaN;
        });

        it('always returns a value of type number', () => {
            expect(ceil(4.006)).to.be.a('number');
            expect(ceil(6.004, 2)).to.be.a('number');
            expect(ceil(6040, -2)).to.be.a('number');
            expect(ceil(NaN)).to.be.a('number');
        });
    });
});