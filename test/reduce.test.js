import {expect} from "chai";
import reduce from "../src/reduce.js"
import sortBy from "lodash/sortBy.js"

describe("Tests for reduce", () => {

    describe("Arrays", () => {
        // oracle from JSDoc
        it("should reduce array elements into a single value when given a sum function", () => {
            expect(reduce([1, 2], (sum, n) => sum + n, 0)).to.equal(3);
        });

        // oracle from JSDoc
        it("should treat falsy values as valid accumulators", () => {
            expect(reduce([1, 2], (acc) => acc, null)).to.be.null;
        });

        // oracle from JSDoc
        it("should allow reducing into an object based on the indices", () => {
            const result = reduce([-1, 3, 5], (acc, value, idx) => {
                acc[idx] = value;
                return acc
            }, {});
            expect(result).to.have.all.keys('0', '1', '2');
            expect(result['0']).to.equal(-1);
            expect(result['1']).to.equal(3);
            expect(result['2']).to.equal(5);
        });

        // oracle from JSDoc (uses the first element as the accumulator if not passed as a parameter)
        it("should reduce arrays without a given accumulator", () => {
            expect(reduce([3, 4, 1], (sum, n) => sum + n)).to.equal(8);
        });

        // oracle from JSDoc (uses the first element as the accumulator if not passed as a parameter)
        it("should return the first element when given a single element array and an accumulator", () => {
            expect(reduce([3], (sum, n) => sum + 2*n)).to.equal(3);
        });

        // oracle from assumption that an empty array returns the accumulator (initial value)
        it("should return the accumulator when given an empty array and an accumulator", () => {
            expect(reduce([], (sum, n) => sum + n, 2)).to.equal(2);
        });

        // oracle from assumption that reducing an empty array with no accumulator is undefined
        it("should return undefined when given an empty array and no accumulator", () => {
            expect(reduce([], (sum, n) => sum + n)).to.be.undefined;
        });

        // oracle from JSDoc
        it("should handle guarded lodash functions as the iteratee", () => {
            const data = [
                {
                    "name": "epsilon",
                    "value": "30"
                },
                {
                    "name": "alpha",
                    "value": "90"
                },
                {
                    "name": "alpha",
                    "value": "-1"
                }
            ];
            const result = reduce(["value", "name"], sortBy, data);
            expect(result).to.deep.equal([
                {
                    "name": "alpha",
                    "value": "-1"
                },
                {
                    "name": "alpha",
                    "value": "90"
                },
                {
                    "name": "epsilon",
                    "value": "30"
                }
            ]);
        });
    });

    describe("Objects", () => {
        // oracle from JSDoc
        it("should reduce object elements into a single value when given a sum function", () => {
            const data = {
                'a': 1,
                'b': 2,
                'c': 4
            };
            expect(reduce(data, (sum, n) => sum + n, 0)).to.equal(7);
        });

        // oracle from JSDoc
        it("should treat falsy values as valid accumulators", () => {
            const data = {
                'a': 1,
                'b': 2,
                'c': 4
            };
            expect(reduce(data, (acc) => acc, null)).to.be.null;
        });

        // oracle from JSDoc (uses the first element as the accumulator if not passed as a parameter)
        it("should reduce objects without a given accumulator", () => {
            const data = {
                'a': 1,
                'b': 2,
                'c': 4
            };
            expect(reduce(data, (sum, n) => sum + n)).to.equal(7);
        });

        // oracle from JSDoc (uses the first element as the accumulator if not passed as a parameter)
        it("should return the first element when given a single element object and an accumulator", () => {
            const data = {
                'a': 3
            };
            expect(reduce(data, (sum, n) => sum + 2*n)).to.equal(3);
        });

        // oracle from assumption that an empty object returns the accumulator (initial value)
        it("should return the accumulator when given an empty object and an accumulator", () => {
            expect(reduce({}, (sum, n) => sum + n, 9)).to.equal(9);
        });

        // oracle from assumption that reducing an empty object with no accumulator is undefined
        it("should return undefined when given an empty object and no accumulator", () => {
            expect(reduce({}, (sum, n) => sum + n)).to.be.undefined;
        });

        // oracle from JSDoc
        it("should handle objects with custom functions", () => {
            const result = reduce({ 'a': 1, 'b': 2, 'c': 1 }, (acc, value, key) => {
                (acc[value] || (acc[value] = [])).push(key)
                return acc
            }, {});
            
            expect(result).to.have.all.keys('1', '2');
            expect(result['1']).to.have.members(['a', 'c']);
            expect(result['2']).to.have.members(['b']);
        });
    });
});
