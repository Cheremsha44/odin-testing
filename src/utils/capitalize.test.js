import { capitalized } from "./capitalize.js";

test('capitalizes the first letter of a lowercase word', () => {
    expect(capitalized('murino')).toBe('Murino')
})

test('capitalizes the first letter of a uppercase word', () => {
    expect(capitalized('MURINO')).toBe('Murino')
})

test('capitalizes the first letter of a empty value', () => {
    expect(capitalized('')).toBe('')
})

test('capitalizes the first letter of a normal word', () => {
    expect(capitalized('Murino')).toBe('Murino')
}) 