import * as td from "testdouble";
import tdChai from "testdouble-chai";
import { expect, use } from "chai";

use(tdChai(td));


describe("Tests for chunk with test doubles", () => {
    let toInteger;
    let slice;
    let chunk;

    beforeEach(async () => {
        // Replace the modules chunk.js imports.
        toInteger = (await td.replaceEsm("../src/toInteger.js")).default;
        slice = (await td.replaceEsm("../src/slice.js")).default;

        // Import chunk AFTER the replacements.
        chunk = (await import("../src/chunk.js")).default;
    });

    afterEach(() => {
        td.reset();
    });

    
    //oracle from JSDoc
    it("should convert size with toInteger and use slice to make chunks", () => {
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

    //oracle from JSDoc
    it("uses the value returned by toInteger as the chunk size", () => {
        const array = ["a", "b", "c", "d"];
        
        td.when(toInteger("3.7")).thenReturn(3);
        td.when(slice(array, 0, 3)).thenReturn(["a", "b", "c"]);
        td.when(slice(array, 3, 6)).thenReturn(["d"]);

        const result = chunk(array, "3.7");

        expect(result).to.deep.equal([["a", "b", "c"], ["d"]]);
        expect(slice).to.have.been.calledWith(array, 3, 6);
    });

    //oracle from JSDoc
    it("should pass the default size to toInteger when size is not given", () => {
        const array = ["x", "y"];
        td.when(toInteger(1)).thenReturn(1);
        td.when(slice(array, 0, 1)).thenReturn(["x"]);
        td.when(slice(array, 1, 2)).thenReturn(["y"]);

        expect(chunk(array)).to.deep.equal([["x"], ["y"]]);
        expect(toInteger).to.have.been.calledWith(1);
    });

    //oracle from JSDoc
    it("returns [] and never calls slice when toInteger returns 0", () => {
        td.when(toInteger(0)).thenReturn(0);

        expect(chunk([1, 2, 3], 0)).to.deep.equal([]);
        expect(slice).not.to.have.been.called;
    });

    //oracle from JSDoc
    it("returns [] and never calls slice when toInteger returns a negative number", () => {
        td.when(toInteger(-4)).thenReturn(-4);

        expect(chunk([1, 2, 3], -4)).to.deep.equal([]);
        expect(slice).not.to.have.been.called;
    });

    //oracle from JSDoc
    it("returns [] and never calls slice for a null array", () => {
        td.when(toInteger(2)).thenReturn(2);

        expect(chunk(null, 2)).to.deep.equal([]);
        expect(slice).not.to.have.been.called;
    });
});
