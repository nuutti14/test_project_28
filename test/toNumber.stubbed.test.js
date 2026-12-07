import * as td from "testdouble";
import tdChai from "testdouble-chai";
import { expect, use } from "chai";

use(tdChai(td));

describe("Tests for toNumber with test doubles", () => {
    let isObject;
    let isSymbol;
    let toNumber;

    beforeEach(async () => {
        isObject = (await td.replaceEsm("../src/isObject.js")).default;
        isSymbol = (await td.replaceEsm("../src/isSymbol.js")).default;

        toNumber = (await import("../src/toNumber.js")).default;
    });

    afterEach(() => {
        td.reset();
    });

    //oracle is assumption that numbers are returned as they are without checking their type
    it("should return a number without calling isSymbol or isObject", () => {
        expect(toNumber(3.2)).to.equal(3.2);
        expect(isSymbol).not.to.have.been.called;
        expect(isObject).not.to.have.been.called;
    });

    //oracle is assumption that a value isSymbol reports as symbol returns NaN
    it("should return NaN when isSymbol returns true", () => {
        const value = Symbol("a");
        td.when(isSymbol(value)).thenReturn(true);

        expect(toNumber(value)).to.be.NaN;
        expect(isObject).not.to.have.been.called;
    });

    //oracle is assumption that the valueOf of a value isObject reports as object is used
    it("should use valueOf when isObject returns true", () => {
        const value = { valueOf: () => "42" };
        td.when(isSymbol(value)).thenReturn(false);
        td.when(isObject(value)).thenReturn(true);
        td.when(isObject("42")).thenReturn(false);

        expect(toNumber(value)).to.equal(42);
    });

    //oracle is assumption that an object without primitive value is converted through its string form
    it("should convert to string when valueOf also returns an object", () => {
        const value = {};
        td.when(isSymbol(value)).thenReturn(false);
        td.when(isObject(value)).thenReturn(true);

        expect(toNumber(value)).to.be.NaN;
        expect(isObject).to.have.been.calledWith(value);
    });

    //oracle is assumption that strings are parsed when isSymbol and isObject return false
    it("should parse a string when isSymbol and isObject return false", () => {
        td.when(isSymbol("3.2")).thenReturn(false);
        td.when(isObject("3.2")).thenReturn(false);

        expect(toNumber("3.2")).to.equal(3.2);
        expect(isSymbol).to.have.been.calledWith("3.2");
        expect(isObject).to.have.been.calledWith("3.2");
    });
});
