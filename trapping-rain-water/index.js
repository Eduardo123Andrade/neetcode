/**
 * @param {number[]} heights
 * @return {number}
 */
const trap = (heights) => {
	let i = j = 0
	let leftW = rightW = 0
	let accumulator = 0
	let elevatorCounter = 0
	let lookingRightWall = true


	while (j < heights.length) {

		if (heights[i] == 0) {
			j++
			i++
		}

		if (heights[i] != 0) {
			leftW = heights[i]
			lookingRightWall = true
			let higthierWallIndex = j
			let hightierWall = 0

			// while (heights[j] <= leftW || j < heights.length - 1) {
			// console.log("prev", i, j)
			while (lookingRightWall) {
				j++
				elevatorCounter += heights[j]


				if (heights[j] >= leftW) {
					lookingRightWall = false
				}

				if (j == heights.length) {
					lookingRightWall = false
				}

				if (heights[j] > hightierWall && !lookingRightWall) {
					hightierWall = heights[j]
					higthierWallIndex = j
				}

				// if (!!accumulator)
				// 	console.log("inside", heights[j], j, heights[j])
			}
			rightW = heights[j]
			elevatorCounter -= rightW

			if (rightW == undefined) {
				return accumulator
			}

			// console.log("out")
			// console.log(heights.slice(i + 1, j))
			// console.log(heights.slice(i + 1, j).reduce((acc, prev) => acc += prev, 0))
			// console.log({ elevatorCounter })

			let result = Math.abs((j - 1) - i) * Math.min(leftW, rightW) - elevatorCounter
			// console.log({
			// 	i, j, leftW, rightW, result, sub: (j - 1) - i, min: Math.min(leftW, rightW)
			// })

			accumulator += result
			i = j
		}

		// j++
		elevatorCounter = 0
	}

	return accumulator
}

// Test cases
console.log(trap([0, 2, 0, 3, 1, 0, 1, 3, 2, 1])) // expected: 9
console.log(trap([4, 2, 0, 3, 2, 5]))          // expected: 9
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])) // expected: 6
