class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums, k) {
    const counterMap = {};

    for (let i = 0; i < nums.length; i++) {
      if (!!counterMap[nums[i]]) {
        counterMap[nums[i]] += 1;
      } else {
        counterMap[nums[i]] = 1;
      }
    }

    return Object.entries(counterMap)
      .sort(([, counterA], [, counterB]) => {
        //   return counterA - counterB;
        return counterB - counterA;
      })
      .map(([key]) => Number(key))
      .slice(0, k);
  }
}

const x = new Solution().topKFrequent([1, 2, 2, 3, 3, 3], 2);
console.log(x);
