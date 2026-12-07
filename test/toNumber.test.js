import {expect} from "chai";
import toNumber from "../src/toNumber.js"

describe("Tests for toNumber", () => {
    describe("Normal functionality", () => {
        //oracle from JSDoc
        it("should convert float to float", () => {
            expect(toNumber(3.2)).to.equal(3.2);
        });
        //oracle from JSDoc
        it("should convert string to number", () => {
            expect(toNumber('3.2')).to.equal(3.2);
        });
        //oracle from JSDoc
        it("should convert Number.MIN_VALUE", () => {
            expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324);
        });
        //oracle from JSDoc
        it("should accept infinity", () => {
            expect(toNumber(Infinity)).to.equal(Infinity);
        });
    });

    describe("String formats", () => {
        //oracle is assumption that surrounding whitespace is ignored like in JavaScript's Number()
        it("should ignore leading and trailing whitespace", () => {
            expect(toNumber('  3.2  ')).to.equal(3.2);
        });
        //oracle is assumption that binary strings follow JavaScript's 0b number literal syntax
        it("should convert binary string to number", () => {
            expect(toNumber('0b101')).to.equal(5);
        });
        //oracle is assumption that octal strings follow JavaScript's 0o number literal syntax
        it("should convert octal string to number", () => {
            expect(toNumber('0o17')).to.equal(15);
        });
        //oracle is assumption that hexadecimal strings follow JavaScript's 0x number literal syntax
        it("should convert hexadecimal string to number", () => {
            expect(toNumber('0x1f')).to.equal(31);
        });
        //oracle is assumption that signed hexadecimal is not a valid number like in JavaScript's Number()
        it("should return NaN for signed hexadecimal string", () => {
            expect(toNumber('-0x1f')).to.be.NaN;
        });
        //oracle is assumption that text that is not a number cannot be converted
        it("should return NaN for non-numeric string", () => {
            expect(toNumber('abc')).to.be.NaN;
        });
    });

    describe("Wrong input types", () => {
        //oracle is assumption that an object that cannot be converted returns NaN
        it("should return NaN if input is object", () => {
            expect(toNumber({})).to.be.NaN;
        });
        //oracle is assumption that the value returned by valueOf is used like in JavaScript's Number()
        it("should use the valueOf of an object", () => {
            expect(toNumber({ valueOf: () => 42 })).to.equal(42);
        });
        //oracle is assumption that the value returned by valueOf is used like in JavaScript's Number()
        it("should return 0 when valueOf of an object returns 0", () => {
            expect(toNumber({ valueOf: () => 0 })).to.equal(0);
        });
        //oracle is assumption that an object without valueOf that cannot be converted returns NaN
        it("should return NaN for object without valueOf", () => {
            const value = Object.create(null);
            value.toString = () => "abc";
            expect(toNumber(value)).to.be.NaN;
        });
        //oracle is assumption that symbols cannot be converted to numbers
        it("should return NaN if input is symbol", () => {
            expect(toNumber(Symbol('a'))).to.be.NaN;
        });
        //oracle is assumption that booleans are converted like in JavaScript's Number()
        it("should convert true to 1", () => {
            expect(toNumber(true)).to.equal(1);
        });
        //oracle is assumption that null is converted like in JavaScript's Number()
        it("should convert null to 0", () => {
            expect(toNumber(null)).to.equal(0);
        });
        //oracle is assumption that undefined is converted like in JavaScript's Number()
        it("should convert undefined to NaN", () => {
            expect(toNumber(undefined)).to.be.NaN;
        });
    });
});
