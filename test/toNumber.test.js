import {expect} from "chai";
import toNumber from "../src/toNumber.js"

describe("Tests for toNumber", () => {
    describe("Normal functionality", () => {
        //orcale from JSDoc
        it("should convert float to float", () => {
            expect(toNumber(3.2)).to.equal(3.2);
        });
        //orcale from JSDoc
        it("should convert string to number", () => {
            expect(toNumber('3.2')).to.equal(3.2);
        });
        //orcale from JSDoc
        it("should convert Number.MIN_VALUE", () => {
            expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324);
        });
        //orcale from JSDoc
        it("should accept infinity", () => {
            expect(toNumber(Infinity)).to.equal(Infinity);
        });
    });

    describe("Wrong input types", () => {
        //orcale from JSDoc
        it("should return NaN if input is object", () => {
            expect(toNumber({})).to.deep.equal(NaN);
        });


    });




});
