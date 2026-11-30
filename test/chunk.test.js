import {expect} from "chai";
import chunk from "../src/chunk.js"

describe("chunk", () => {
    describe("Normal functionality", () => {

        //oracle from JSDoc
        it("should chunk the array evenly", () => {
            const result = chunk(['a', 'b', 'c', 'd'], 2);
            expect(result).to.have.length(2);
        });

        //oracle from JSDoc
        it("should return all chunks in order", () => {
            const result = chunk(['a', 'b', 'c', 'd'], 2);
            expect(result).to.deep.equal([['a', 'b'], ['c', 'd']]);
        });

        //oracle from JSDoc
        it("should include remaining elements in the final chunk", () => {
            const result = chunk(['a', 'b', 'c', 'd'], 3);
            expect(result).to.deep.equal([['a', 'b', 'c'], ['d']]);
        });


    });

    describe("Wrong input types", () => {

        //oracle is assumption that empty array should be returned
        it("should return an empty array when input is not an array", () => {
            expect(chunk(null, 2)).to.deep.equal([]);
        });

        //oracle is assumption that empty array should be returned
        it("should return empty array when size is negative", () => {
            expect(chunk([1,2,3,], -4)).to.deep.equal([]);
        });
            
    });

    describe("Edge cases", () => {

        //oracle from JSDoc
        it("should have one chunk when size is same than array size", () => {
            expect(chunk(['a', 'b', 'c', 'd'],4)).
            to.deep.equal([['a', 'b', 'c', 'd']]);
        });

        //oracle from JSDoc
        it("should return one chunk if size is bigger than array", () => {
            expect(chunk(['a', 'b', 'c', 'd'],5)).
            to.deep.equal([['a', 'b', 'c', 'd']]);
        });

        //oracle from JSDoc
        it("should default size to one if size is not given", () => {
            expect(chunk(['a', 'b'])).
            to.deep.equal([['a'], ['b']]);
        });

    });

    describe("Input immutability", () => {

        //oracle from JSDoc
        it("should not modify the original array", () => {
            const original = [1, 2, 3];

            chunk(original, 2);

            expect(original).to.deep.equal([1, 2, 3]);
        });
    });

});