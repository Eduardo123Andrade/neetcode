/**
 * 15. 3Sum (LeetCode) — NeetCode 150 › Two Pointers — Medium
 *
 * Dado um array de inteiros `nums`, retorne todas as triplas [nums[i], nums[j], nums[k]]
 * tais que i != j, i != k, j != k e nums[i] + nums[j] + nums[k] == 0.
 *
 * O conjunto de resposta NÃO pode conter triplas duplicadas.
 *
 * Exemplo 1:
 *   Input:  nums = [-1, 0, 1, 2, -1, -4]
 *   Output: [[-1, -1, 2], [-1, 0, 1]]
 *
 * Exemplo 2:
 *   Input:  nums = [0, 1, 1]
 *   Output: []
 *
 * Exemplo 3:
 *   Input:  nums = [0, 0, 0]
 *   Output: [[0, 0, 0]]
 *
 * Restrições:
 *   3 <= nums.length <= 3000
 *   -10^5 <= nums[i] <= 10^5
 *
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
  // seu código aqui
  const orderedNums = nums.sort((a, b) => a - b)

  const result = []

  for (let i = 0; i < orderedNums.length; i++) {
    let fixed = orderedNums[i]
    let left = i + 1 // j
    let right = orderedNums.length - 1 // k
    let target = -fixed

    if (orderedNums[i] != orderedNums[i - 1]) {

      while (left < right) {

        while (orderedNums[left] == orderedNums[left - 1] && (left - 1 != i)) {
          left++
        }

        if (left < right) {


          let sum = orderedNums[left] + orderedNums[right]

          if (sum < target) {
            left++
          }

          if (sum > target) {
            right--
          }

          if (sum === target) {
            result.push([orderedNums[i], orderedNums[left], orderedNums[right]])
            left++
            right--
          }
        }
      }
    }
  }

  return result
};
// [-4, -1, -1, 0, 1, 2]
// 

console.log(threeSum([-1, 0, 1, 2, -1, -4])); // [[-1,-1,2],[-1,0,1]]
console.log(threeSum([0, 1, 1]));             // []
console.log(threeSum([0, 0, 0]));             // [[0,0,0]]
console.log(threeSum([-2, 0, 0, 2, 2]));      // [[-2,0,2]]
