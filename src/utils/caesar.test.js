import { shift } from "./caesar.js";

test('shift abc', () => {
    expect(shift('abc', 1)).toBe('bcd')
})

test('shift ABC', () => {
    expect(shift('ABC', 1)).toBe('BCD')
})

test('shift aBc', () => {
    expect(shift('aBc', 1)).toBe('bCd')
})

test('shift abc abc abc', () => {
    expect(shift('aBc , aBc , aBc', 1)).toBe('bCd , bCd , bCd')
})

test('shift ZZZ to 3', () => {
    expect(shift('ZZZ', 3)).toBe('CCC')
})