import * as td from "testdouble";
import tdChai from "testdouble-chai";
import { expect, use } from "chai";

use(tdChai(td));

describe("Tests for isEmpty with test doubles", () => {
    let isArguments;
    let isArrayLike;
    let isBuffer;
    let isTypedArray;
    let isEmpty;

    beforeEach(async () => {
        // Replace the module imports
        isArguments = (await td.replaceEsm("../src/isArguments.js")).default;
        isArrayLike = (await td.replaceEsm("../src/isArrayLike.js")).default;
        isBuffer = (await td.replaceEsm("../src/isBuffer.js")).default;
        isTypedArray = (await td.replaceEsm("../src/isTypedArray.js")).default;

        // Import modules after the replacements
        isEmpty = (await import("../src/isEmpty.js")).default;

        // Set the functions default to false
        td.when(isArguments(td.matchers.anything())).thenReturn(false);
        td.when(isArrayLike(td.matchers.anything())).thenReturn(false);
        td.when(isBuffer(td.matchers.anything())).thenReturn(false);
        td.when(isTypedArray(td.matchers.anything())).thenReturn(false);
    });

    afterEach(() => {
        td.reset();
    });

    describe("Objects", () => {
        // oracle from JSDoc
        it("should return true for empty objects", () => {
            const obj = {};
            expect(isEmpty(obj)).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for regular objects with string keyed properties", () => {
            const obj = {
                "a": "b"
            };
            expect(isEmpty(obj)).to.be.false;
        });

        // oracle from JSDoc
        it("should return false for enumerable objects with string keyed properties", () => {
            const obj = Object.create(null, {
                "key": {
                    enumerable: true
                }
            });
            expect(isEmpty(obj)).to.be.false;
        });

        // oracle from JSDoc
        it("should return true for enumerable objects with only non-string keyed properties", () => {
            const symbolKey = Symbol("key");
            const obj = Object.create(null, {
                [symbolKey]: {
                    enumerable: true
                }
            });
            expect(isEmpty(obj)).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for a non-empty object with an overridden length property", () => {
            const obj = {
                "a": 1,
                "b": 2,
            };
            Object.defineProperty(obj, "length", { value: 0 });
            expect(isEmpty(obj)).to.be.false;
        });

        // oracle from JSDoc
        it("should return false for an object with 'length: 0' as its enumerable string keyed property", () => {
            const obj = {
                length: 0
            };
            expect(isEmpty(obj)).to.be.false;
        });
    });

    describe("Array-like values", () => {
        beforeEach(() => {
            td.when(isArrayLike(td.matchers.anything())).thenReturn(true);
        });

        // oracle from JSDoc
        it("should return true for an empty array", () => {
            expect(isEmpty([])).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for populated regular arrays", () => {
            expect(isEmpty([null])).to.be.false;
            expect(isEmpty([1, 2])).to.be.false;
            expect(isEmpty(["a", "b"])).to.be.false;
            expect(isEmpty([Map, Set])).to.be.false;
            expect(isEmpty([isEmpty])).to.be.false;
        });

        // oracle from JSDoc
        it("should return true for buffers of length 0", () => {
            td.when(isBuffer(td.matchers.anything())).thenReturn(true);
            const buf = new Buffer.alloc(0);
            expect(isEmpty(buf)).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for buffers of length 8", () => {
            td.when(isBuffer(td.matchers.anything())).thenReturn(true);
            const buf = new Buffer.alloc(8);
            expect(isEmpty(buf)).to.be.false;
        });

        // oracle from JSDoc
        it("should return true for empty strings", () => {
            expect(isEmpty("")).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for non-empty strings", () => {
            expect(isEmpty("abc")).to.be.false;
        });

        // oracle from JSDoc
        it("should return true for a non-empty array with the length property overridden to 0", () => {
            const array = [1, 2, 3];
            Object.defineProperty(array, "length", { value: 0 });
            expect(isEmpty(array)).to.be.true;
        });

        // oracle from JSDoc
        it("should return true for 'arguments' objects of length 0", () => {
            td.when(isArguments(td.matchers.anything())).thenReturn(true);
            function args() { return isEmpty(arguments) };
            expect(args()).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for 'arguments' objects of length 1", () => {
            td.when(isArguments(td.matchers.anything())).thenReturn(true);
            function args() { return isEmpty(arguments) };
            expect(args(1)).to.be.false;
        });
    });

    describe("jQuery-like collections", () => {
        beforeEach(() => {
            td.when(isArrayLike(td.matchers.anything())).thenReturn(true);
        });

        // oracle from JSDoc
        it("should return true for empty jQuery-like collections", () => {
            const collection = {
                length: 0,
                splice: Array.prototype.splice
            }
            expect(isEmpty(collection)).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for non-empty jQuery-like collections", () => {
            const collection = {
                0: "div",
                length: 1,
                splice: Array.prototype.splice
            }
            expect(isEmpty(collection)).to.be.false;
        });

        // oracle from JSDoc
        it("should return true on malformed jQuery-like collections with length set to 0", () => {
            const collection = {
                0: "div",
                1: "a",
                length: 0,
                splice: Array.prototype.splice
            }
            expect(isEmpty(collection)).to.be.true;
        });
    });

    describe("Prototypes", () => {
        // oracle from the assumption that prototypes are handled as arrays
        it("should return true for empty prototypes", () => {
            const func = function() {};
            expect(isEmpty(func.prototype)).to.be.true;
        });

        // oracle from the assumption that prototypes are handled as arrays
        it("should return false for non-empty prototypes", () => {
            const func = function() {};
            func.prototype.test = "testing";
            expect(isEmpty(func.prototype)).to.be.false;
        });
    });

    describe("Maps", () => {
        // oracle from JSDoc
        it("should return true for empty maps", () => {
            const map = new Map();
            expect(isEmpty(map)).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for populated maps", () => {
            const map = new Map();
            map.set("a", 1);
            map.set("b", 2);
            expect(isEmpty(map)).to.be.false;
        });

        // oracle from JSDoc
        it("should return false for maps with nullish keys and nullish values", () => {
            const map = new Map();
            map.set(null, null);
            expect(isEmpty(map)).to.be.false;
        });

        // oracle from JSDoc
        it("should return true for populated maps with size property overridden to 0", () => {
            const map = new Map();
            map.set("a", 1);
            Object.defineProperty(map, "size", { value: 0 });
            expect(isEmpty(map)).to.be.true;
        });
    });
    
    describe("Sets", () => {
        // oracle from JSDoc
        it("should return true for empty sets", () => {
            const set = new Set();
            expect(isEmpty(set)).to.be.true;
        });

        // oracle from JSDoc
        it("should return false for populated sets", () => {
            const set = new Set([1, 2, 3]);
            expect(isEmpty(set)).to.be.false;
        });

        // oracle from JSDoc
        it("should return false for populated sets with only nullish values", () => {
            const set = new Set([null, undefined]);
            expect(isEmpty(set)).to.be.false;
        });

        // oracle from JSDoc
        it("should return true for populated sets with size property overridden to 0", () => {
            const set = new Set([1, 2, 3]);
            Object.defineProperty(set ,"size", { value: 0 });
            expect(isEmpty(set)).to.be.true;
        });
    });

    describe("Other types", () => {
        // oracle from the assumption that the value being left out means that it's empty
        it("should return true when the value parameter is omitted", () => {
            expect(isEmpty()).to.be.true;
        });

        // oracle from JSDoc
        it("should return true for nullish types", () => {
            expect(isEmpty(null)).to.be.true;
            expect(isEmpty(undefined)).to.be.true;
        });

        // oracle from JSDoc
        it("should return true for functions", () => {
            expect(isEmpty(isEmpty)).to.be.true;
        });

        // oracle from JSDoc
        it("should return true for numbers and booleans", () => {
            expect(isEmpty(-1)).to.be.true;
            expect(isEmpty(1)).to.be.true;
            expect(isEmpty(true)).to.be.true;
            expect(isEmpty(false)).to.be.true;
        });
    });
});
