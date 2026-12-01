import {expect} from "chai";
import clamp from "../src/clamp.js"

describe("Tests for clamp", () => {
    describe("Normal functionality with positive integers", () => {
        //oracle from JSDoc
        it("should return the number when it is between bounds", () => {
            expect(clamp(7,5,10)).to.equal(7);
        });
        //oracle from JSDoc
        it("should clamp correctly with the upper bound", () => {
            expect(clamp(15,5,10)).to.equal(10);
        });
        //oracle from JSDoc
        it("should clamp correctly with the lower bound", () => {
            expect(clamp(5,10,15)).to.equal(10);
        });

        

    });
    describe("Normal functionality with negative integers", () => {
        //oracle from JSDoc
        it("should return the number when it is between bounds", () => {
            expect(clamp(-7,-10,-5)).to.equal(-7);
        });
        //oracle from JSDoc
        it("should clamp correctly with the lower bound", () => {
            expect(clamp(-15,-10,-5)).to.equal(-10);
        });
        //oracle from JSDoc
        it("should clamp correctly with the upper bound", () => {
            expect(clamp(-5,-20,-10)).to.equal(-10);
        }); 

    });

    describe("Normal functionality with cross boundaries", () => {
        //oracle from JSDoc
        it("should return the number when it is between bounds", () => {
            expect(clamp(0,-5,10)).to.equal(0);
        });
        //oracle from JSDoc
        it("should clamp correctly with the lower bound", () => {
            expect(clamp(10,-5,5)).to.equal(5);
        });
        //oracle from JSDoc
        it("should clamp correctly with the upper bound", () => {
            expect(clamp(-10,-5,10)).to.equal(-5);
        }); 
            
    });

    describe("Edge cases", () => {
        //oracle from JSDoc
        it("should return the same number as input when it equals to upper bound", () => {
            expect(clamp(10,5,10)).to.equal(10);
        });
        //oracle from JSDoc
        it("should return the same number as input when it equals to lower bound", () => {
            expect(clamp(5,5,10)).to.equal(5);
        });
        //oracle is assumption that when lower > upper the result is between upper and lower
        it("should return a value between the bounds when lower is greater than upper", () => {
            const result = clamp(3,10,5);
            expect(result).to.be.within(5,10);

        });

    });

    describe("Wrong input types", () => {
        //oracle is assumption that strings are converted to numbers
        it("should convert strings to number", () => {
            expect(clamp('2','5','10')).to.equal(5);
        });

        //oracle is assumption that a lower bound that is not a number is converted to 0
        it("should convert non numeric lower bound to 0", () => {
            expect(clamp(7,'abc',10)).to.equal(7);
        });

        //oracle is assumption that an upper bound that is not a number is converted to 0
        it("should convert non numeric upper bound to 0", () => {
            expect(clamp(-7,-10,'abc')).to.equal(-7);
        });

        //oracle is assumption that NaN as input returns NaN
        it("should return NaN when number is NaN", () => {
            expect(clamp(NaN,5,10)).to.be.NaN;
        });

        //oracle is assumption that null input is treated as 0
        it("should treat null as 0", () => {
            expect(clamp(null,5,10)).to.equal(5);
        });

    });

});