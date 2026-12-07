import {expect} from "chai";
import words from "../src/words.js"


describe("Tests for words based on test plan", () => {
  describe("Tests directly from test plan", () => {
      //oracle from test plan
      it('should return correct array of words', () => {
          expect(words('abcd')).to.deep.equal(['abcd']);
      });
      //oracle from test plan with modification
      it('should return correct array of words', () => {
          expect(words('Zyx abC')).to.deep.equal(['Zyx', 'ab', 'C']);
      });
      //oracle from test plan with modification
      it('should return correct array of words', () => {
          expect(words('123, abc123, & 9z')).to.deep.equal(['123', 'abc', '123', '9', 'z']);
      });
      //oracle from test plan
      it('should return empty array when input is empty string', () => {
          expect(words(' ')).to.deep.equal([]);
      });
      //oracle from test plan
      it('should return correct array of words when pattern is given', () => {
          expect(words('lorem, ipsum, cat, !!', /[^, ]+/g)).to.deep.equal(['lorem','ipsum','cat','!!']);
      });
  });
});

describe('AI-assisted tests for words', () => {

  // 1. Examples given in the JSDoc (direct oracle)
  describe('documented examples', () => {
    it('splits a string into words, ignoring punctuation', () => {
      expect(words('fred, barney, & pebbles'))
        .to.deep.equal(['fred', 'barney', 'pebbles']);
    });

    it('uses a custom RegExp pattern when given', () => {
      expect(words('fred, barney, & pebbles', /[^, ]+/g))
        .to.deep.equal(['fred', 'barney', '&', 'pebbles']);
    });
  });

  // 2. Return type: @returns {Array}
  describe('return value', () => {
    it('always returns an array', () => {
      expect(words('hello world')).to.be.an('array');
      expect(words('')).to.be.an('array');
      expect(words('abc', /x/g)).to.be.an('array');
    });

    it('returns a new array each call', () => {
      expect(words('a b')).to.not.equal(words('a b'));
    });
  });

  // 3. Default parameter: [string='']
  describe('default string parameter', () => {
    it('returns an empty array when called without arguments', () => {
      expect(words()).to.deep.equal([]);
    });

    it('returns an empty array for an empty string', () => {
      expect(words('')).to.deep.equal([]);
    });

    it('returns an empty array for a string with no words', () => {
      expect(words('   , & ')).to.deep.equal([]);
    });
  });

  // 4. Splitting a normal string 
  describe('default word splitting', () => {
    it('returns a single word unchanged', () => {
      expect(words('fred')).to.deep.equal(['fred']);
    });

    it('handles multiple consecutive separators', () => {
      expect(words('fred   barney')).to.deep.equal(['fred', 'barney']);
    });

    it('ignores leading and trailing whitespace', () => {
      expect(words('  fred barney  ')).to.deep.equal(['fred', 'barney']);
    });

    it('keeps the original order of words', () => {
      expect(words('c b a')).to.deep.equal(['c', 'b', 'a']);
    });

    it('treats numbers as words', () => {
      expect(words('abc 123')).to.deep.equal(['abc', '123']);
    });

    it('does not modify the input string', () => {
      const input = 'fred, barney';
      words(input);
      expect(input).to.equal('fred, barney');
    });
  });

  // 5. Pattern parameter: {RegExp|string}
  describe('pattern parameter', () => {
    it('returns an empty array when the RegExp matches nothing', () => {
      expect(words('fred barney', /xyz/g)).to.deep.equal([]);
    });

    it('returns every match of a global RegExp', () => {
      expect(words('a1b2c3', /\d/g)).to.deep.equal(['1', '2', '3']);
    });

    it('accepts a string as the pattern', () => {
      expect(words('fred barney', 'barney')).to.include('barney');
    });

    it('returns an empty array when the string pattern matches nothing', () => {
      expect(words('fred barney', 'pebbles')).to.deep.equal([]);
    });

    it('falls back to default splitting when pattern is undefined', () => {
      expect(words('fred, barney', undefined))
        .to.deep.equal(['fred', 'barney']);
    });
  });
});