import {expect} from "chai";
import clamp from "../src/clamp.js"

describe("clamp", () => {

    describe("Normal functionality with positive integers", () => {

        it("should return the number when it is between bounds", () => {
            expect(clamp(7,5,10)).to.equal(7);
        });

        it("should clamp correctly with the upper bound", () => {
            expect(clamp(15,5,10)).to.equal(10);
        });

        it("should clamp correctly with the lower bound", () => {
            expect(clamp(5,10,15)).to.equal(10);
        });

        

    });
    describe("Normal functionality with negative integers", () => {

        it("should return the number when it is between bounds", () => {
            expect(clamp(-7,-10,-5)).to.equal(-7);
        });

        it("should clamp correctly with the lower bound", () => {
            expect(clamp(-15,-10,-5)).to.equal(-10);
        });

        it("should clamp correctly with the upper bound", () => {
            expect(clamp(-5,-20,-10)).to.equal(-10);
        }); 

    });

    describe("Normal functionality with cross boundaries", () => {

        it("should return the number when it is between bounds", () => {
            expect(clamp(0,-5,10)).to.equal(0);
        });

        it("should clamp correctly with the lower bound", () => {
            expect(clamp(10,-5,5)).to.equal(5);
        });

        it("should clamp correctly with the upper bound", () => {
            expect(clamp(-10,-5,10)).to.equal(-5);
        }); 
            
    });

    describe("Wrong input types", () => {
        

            
    });



});