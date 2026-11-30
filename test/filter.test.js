import {expect} from "chai";
import filter from "../src/filter.js"

describe("Tests for filter", () => {

    describe("Normal functionality", () => {

        //oracle from JSDoc
        it("should filter elements based on predicate", () => {
            expect(filter([2, 3, 5, 3], ((value) => value >= 3 ))).
                to.deep.equal([3,5,3]);
        });

        //oracle from JSDoc
        it("should have same order for filtered elements", () => {
            expect(filter([6, 2, 5], ((value) => value >= 3 ))).to.have.ordered.
            members([6, 5]);
        });

        //oracle is assumption that empty array should be returned
        it("should return an empty array when no elements match", () => {
            expect(filter([1, 2, 2], (value) => value >= 3))
                .to.deep.equal([]);
        });
    }); 

    describe("Wrong input types", () => {

        //oracle is assumption that empty array should be returned
        it("should return empty array when input is something else than array", () => {
            expect(filter(null, (value) => value >= 3)).to.deep.equal([]);
        });
        
        //oracle is assumption that TypeError is thrown
        it("should handle predicate being empty", () => {
            expect(() => filter([2], )).to.throw(TypeError);
        });
    })


    describe("Predicate behavior", () => {

        //oracle from JSDoc
        it("should pass the correct arguments to the predicate", () => {
    
            const calls = [];

            filter([2, 3, 5, 3], (value) => {
                calls.push(value);
                return value >= 3;
            });

            expect(calls).to.deep.equal([2, 3, 5, 3]);
        });

        //oracle from JSDoc
        it("should call the predicate once for each element", () => {
            let callCount = 0;

            filter([2, 3, 5, 3], (value) => {
                callCount++;
                return value >= 3;
            });

            expect(callCount).to.equal(4);
        });
    });

    describe("Edge cases", () => {

        //oracle from JSDoc
        it("should handle one element correctly", () => {
            expect(filter([5], ((value) => value >= 3 ))).to.deep.equal([5]);
        });

        //oracle from JSDoc
        it("should correctly handle falsy values", () => {
            expect(filter([0, false, null, 1, undefined],
                (value) => Boolean(value)))
                .to.deep.equal([1]);
        });

    });

    describe("Different input types", () => {

        //oracle from JSDoc
        it("should filter strings based on predicate", () => {
            expect(filter(["software", "testing", "test report"],
                (value) => value.startsWith("t")))
                .to.deep.equal(["testing", "test report"]);
        });

        //oracle from JSDoc
        it("should filter objects based their properties", () => {
            const users = [
                { 'user': 'barney', 'active': true },
                { 'user': 'fred',   'active': false }
            ]

            expect(filter(users, ({ active }) => active))
                .to.deep.equal([
                    { 'user': 'barney', 'active': true },

                ]);
        });
        
    });

    describe("Input immutability", () => {

        //oracle from JSDoc
        it("should not modify the original array", () => {
            const original = [1, 2, 3];

            filter(original, (value) => value >= 2);

            expect(original).to.deep.equal([1, 2, 3]);
        });
    });

    
});

