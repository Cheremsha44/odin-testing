 import { reverseString } from "./reverse.js";


test('reverse normal string', () => {

    expect(reverseString('murino')).toBe('onirum')
})

test('reverse empty string', () => {
    expect(reverseString('')).toBe('')
})

test('reverse reversed string', () => {
    expect(reverseString('onirum')).toBe('murino')
})