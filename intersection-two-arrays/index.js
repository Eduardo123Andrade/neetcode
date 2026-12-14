var intersection = function (nums1, nums2) {
    const setNums = new Set(nums1)
    let newIntersections = []

    for (let i = 0; i < nums2.length; i++) {
        if (setNums.has(nums2[i]) && !newIntersections.includes(nums2[i])) {
            newIntersections.push(nums2[i])
        }
    }


    return nums1 & nums2
};

console.log(intersection([1, 2, 2, 1], [2, 2]))