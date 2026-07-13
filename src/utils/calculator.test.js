import { calculator } from "./calculator.js";

test('add: 1 + 2 = 3', () => {
    expect(calculator.add(1,2)).toBe(3)
})

test('subtract: 5-3 = 2', () => {
    expect(calculator.subtract(5,3)).toBe(2)
})

test('multiply: 5*3 = 15', () => {
    expect(calculator.multiply(5,3)).toBe(15)
})

test('divide: 6/2 = 3', () => {
    expect(calculator.divide(6,2)).toBe(3)
})
test('divide: 6/0 = 0', () => {
    expect(calculator.divide(6,0)).toBe(null)
})  