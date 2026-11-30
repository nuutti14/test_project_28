import {expect} from "chai";
import chunk from "../src/chunk.js"

describe("chunk", () => {
    describe("Normal functionality", () => {

        it("should chunk the array evenly", () => {
            const result = chunk([1,2,3,4], 2);
            expect(result).to.have.length(2);
        });

        it("should return all chunks in order", () => {
            expect(chunk([1, 2, 3, 4], 2)).to.deep.equal([[1, 2], [3, 4]]);
        });


        it("should include remaining elements in the final chunk", () => {
            expect(chunk([1, 2, 3, 4, 5], 2)).to.deep.equal([[1, 2], [3, 4], [5]]);
        });


    });

    describe("Wrong input types", () => {
        
        it("should return empty array when input is not an array", () => {
            expect(chunk("", 1)).to.deep.equal([]);
        });

        it("should", () => {
            expect(chunk([1,2,3,], "")).to.deep.equal([]);
        });
            
    })
});