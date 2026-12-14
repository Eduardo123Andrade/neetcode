/**
 * @param {number[]} nums
 * @return {boolean}
 */
var predictTheWinner = function (nums) {
    return bestResult(nums, 0, nums.length - 1) >= 0
};

var bestResult = (nums, s, e, memo = {}) => {
    const key = `${s}-${e}`

    if (key in memo) return memo[key]

    if (s === e) return nums[s]
    const left = nums[s] - bestResult(nums, s + 1, e, memo)
    const right = nums[e] - bestResult(nums, s, e - 1, memo)

    return memo[key] = Math.max(left, right)
}

console.log(predictTheWinner([1, 567, 1, 1]));