/**
 * @param {number[]} heights
 * @return {number}
 */
const maxWater = (heights) => {
    let i = 0;
    let j = heights.length - 1
    let max = 0

    while (i < j) {
        let minH = Math.min(heights[i], heights[j])
        let volume = (j - i) * minH

        if (volume > max) {
            max = volume
        }

        if (heights[i] > heights[j]) {
            j--
        } else {
            i++
        }
    }

    return max
}

// Test cases
console.log(maxWater([1, 7, 2, 5, 4, 7, 3, 6])) // expected: 36
console.log(maxWater([2, 2, 2]))            // expected: 4
console.log(maxWater([1, 8, 6, 2, 5, 4, 8, 3, 7])) // expected: 49
