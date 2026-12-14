
/**
 * @param {number[]} nums
 */
const longestConsecutive = (nums) => {
	const set = new Set(nums)
	let longest = 0


	nums.forEach((num) => {
		if (!set.has(num - 1)) {
			let length = 1

			while (set.has(num + length)) {
				length++
			}

			longest = Math.max(longest, length)
		}
	})

	return longest
}

console.log(longestConsecutive([2, 20, 4, 10, 3, 4, 5]))