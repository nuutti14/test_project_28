import {expect} from "chai";
import defaultTo from "../src/defaultTo.js"

describe("Tests for defaultTo", () => {

    describe("Empty values", () => {
        // oracle from JSDoc
        it("should return the default value on NaN", () => {
            expect(defaultTo(NaN, 10)).to.equal(10);
        });

        // oracle from JSDoc
        it("should return the default value on null", () => {
            expect(defaultTo(null, 22)).to.equal(22);
        });

        // oracle from JSDoc
        it("should return the default value on undefined", () => {
            expect(defaultTo(undefined, 101)).to.equal(101);
        });
    });

    describe("Numbers", () => {
        // oracle from JSDoc
        it("should handle integers as valid values and defaults", () => {
            expect(defaultTo(101, 10)).to.equal(101);
            expect(defaultTo(null, 102)).to.equal(102);
        });

        // oracle from JSDoc
        it("should handle floats as valid values and defaults", () => {
            expect(defaultTo(0.2, 10)).to.equal(0.2);
            expect(defaultTo(null, 1.3)).to.equal(1.3);
        });

        // oracle from JSDoc
        it("should handle negatives as valid values and defaults", () => {
            expect(defaultTo(-2, 10)).to.equal(-2);
            expect(defaultTo(null, -51)).to.equal(-51);
        });

        // oracle from JSDoc
        it("should handle 0 as a valid value", () => {
            expect(defaultTo(0, 101)).to.equal(0);
        });
    });

    describe("Other data types", () => {
        // oracle from JSDoc
        it("should handle nested defaults", () => {
            const firstLayer = {
                customValue: 23
            }
            const secondLayer = {
                firstLayer,
                customString: "test"
            }
            expect(defaultTo(null, secondLayer)).to.deep.equal(secondLayer);
            expect(defaultTo(secondLayer, 12)).to.deep.equal(secondLayer);
        });

        // oracle from JSDoc
        it("should handle strings as valid values and defaults", () => {
            expect(defaultTo("test", 101)).to.equal("test");
            expect(defaultTo(null, "print")).to.equal("print");
        });

        // oracle from JSDoc
        it("should handle empty strings as valid values", () => {
            expect(defaultTo("", 101)).to.equal("");
        });

        // oracle from JSDoc
        it("should handle functions as valid values and defaults", () => {
            expect(defaultTo(String.toString, 12)).to.deep.equal(String.toString);
            expect(defaultTo(null, String.toString)).to.deep.equal(String.toString);
        });
    });
});
