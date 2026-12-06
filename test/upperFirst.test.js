import {expect} from "chai";
import upperFirst from "../src/upperFirst.js"

describe("Tests for upperFirst", () => {
    describe("Valid strings", () => {
        // oracle from JSDoc
        it("should handle full lowercase strings", () => {
            expect(upperFirst("fred")).to.equal("Fred");
        });

        // oracle from JSDoc
        it("should handle full uppercase strings", () => {
            expect(upperFirst("FRED")).to.equal("FRED");
        });

        // oracle from JSDoc
        it("should handle mixed-case strings", () => {
            expect(upperFirst("fRED")).to.equal("FRED");
        });
    });

    describe("Edge cases", () => {
        // oracle from the assumption that empty strings are valid
        it("should handle empty strings", () => {
            expect(upperFirst("")).to.equal("");
        });

        // oracle from the assumption that numbers are valid characters
        it("should handle numbers as the first character", () => {
            expect(upperFirst("1abc")).to.equal("1abc");
        });

        // oracle from the assumption that spaces are valid characters
        it("should handle spaces as the first character", () => {
            expect(upperFirst(" abc")).to.equal(" abc");
        });

        // oracle from the assumption that basic symbols are valid characters
        it("should handle symbols as the first character", () => {
            expect(upperFirst("!abc!")).to.equal("!abc!");
        });

        // oracle from the assumption that Unicode symbols are valid characters
        it("should handle Unicode characters that do not have an uppercase form", () => {
            expect(upperFirst("ฅᨐฅ")).to.equal("ฅᨐฅ");
        });

        // oracle from the assumption that Unicode symbols can be converted to their uppercase versions
        it("should handle lowercase Unicode characters that have an uppercase form", () => {
            // All lowercase Medefaidrin letters in the first string
            expect(upperFirst("𖹺𖹬𖹾𖹠𖹯")).to.equal("𖹚𖹬𖹾𖹠𖹯");
        });
    });

    describe("Non-strings", () => {
        // oracle from JSDoc: the string parameter should default to ''
        it("should return empty strings when called without a string", () => {
            expect(upperFirst()).to.equal('');
        });

        // oracle from the assumption that nullish values fall back to the JSDoc default value
        it("should return empty strings from nullish values", () => {
            expect(upperFirst(null)).to.equal('');
            expect(upperFirst(undefined)).to.equal('');
        });
    });
});
