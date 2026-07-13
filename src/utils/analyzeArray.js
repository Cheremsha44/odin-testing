export function analyzeArray(array) {
    const calculatedAverage = array.reduce((acc, curr) => acc + curr, 0) / array.length
    const calculatedMin = Math.min(...array)
    const calculatedMax = Math.max(...array)

    return {
        average: calculatedAverage,
        min: calculatedMin,
        max: calculatedMax,
        length: array.length
    }
}