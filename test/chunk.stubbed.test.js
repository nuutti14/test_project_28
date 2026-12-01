import * as td from "testdouble";
import tdChai from "testdouble-chai";
import { expect, use } from "chai";

use(tdChai(td));

// Tests chunk in isolation: its dependencies toInteger and slice are
// replaced with test doubles, so only chunk's own logic is exercised.
describe("chunk (with test doubles for toInteger and slice)", () => {
    let toInteger;
    let slice;
    let chunk;

    beforeEach(async () => {
        // Replace the modules chunk.js imports. Paths are relative to this test file.
        toInteger = (await td.replaceEsm("../src/toInteger.js")).default;
        slice = (await td.replaceEsm("../src/slice.js")).default;

        // Import chunk only AFTER the replacements, so it receives the fakes.
        chunk = (await import("../src/chunk.js")).default;
    });

    afterEach(() => {
        td.reset();
    });

    it("converts size with toInteger and builds chunks with slice", () => {
        const array = ["a", "b", "c", "d"];
        td.when(toInteger(2)).thenReturn(2);
        td.when(slice(array, 0, 2)).thenReturn(["a", "b"]);
        td.when(slice(array, 2, 4)).thenReturn(["c", "d"]);

        const result = chunk(array, 2);

        expect(result).to.deep.equal([["a", "b"], ["c", "d"]]);
        expect(toInteger).to.have.been.calledWith(2);
        expect(slice).to.have.been.calledWith(array, 0, 2);
        expect(slice).to.have.been.calledWith(array, 2, 4);
    });

    it("uses the value returned by toInteger as the chunk size", () => {
        const array = ["a", "b", "c", "d"];
        // chunk should trust toInteger: "3.7" -> 3
        td.when(toInteger("3.7")).thenReturn(3);
        td.when(slice(array, 0, 3)).thenReturn(["a", "b", "c"]);
        td.when(slice(array, 3, 6)).thenReturn(["d"]);

        const result = chunk(array, "3.7");

        expect(result).to.deep.equal([["a", "b", "c"], ["d"]]);
        expect(slice).to.have.been.calledWith(array, 3, 6);
    });

    it("passes the default size 1 to toInteger when size is omitted", () => {
        const array = ["x", "y"];
        td.when(toInteger(1)).thenReturn(1);
        td.when(slice(array, 0, 1)).thenReturn(["x"]);
        td.when(slice(array, 1, 2)).thenReturn(["y"]);

        expect(chunk(array)).to.deep.equal([["x"], ["y"]]);
        expect(toInteger).to.have.been.calledWith(1);
    });

    it("returns [] and never calls slice when toInteger returns 0", () => {
        td.when(toInteger(0)).thenReturn(0);

        expect(chunk([1, 2, 3], 0)).to.deep.equal([]);
        expect(slice).not.to.have.been.called;
    });

    it("returns [] and never calls slice when toInteger returns a negative number", () => {
        td.when(toInteger(-4)).thenReturn(-4);

        expect(chunk([1, 2, 3], -4)).to.deep.equal([]);
        expect(slice).not.to.have.been.called;
    });

    it("returns [] and never calls slice for a null array", () => {
        td.when(toInteger(2)).thenReturn(2);

        expect(chunk(null, 2)).to.deep.equal([]);
        expect(slice).not.to.have.been.called;
    });
});
