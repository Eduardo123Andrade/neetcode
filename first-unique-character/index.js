var firstUniqChar = function (s) {
    const counter = {}

    for (let i = 0; i < s.length; i++) {
        if (counter[s[i]]) {
            counter[s[i]] = [++counter[s[i]][0], counter[s[i]][1]]
        } else {
            counter[s[i]] = [1, i]
        }
    }

    console.log(Object.values(counter))

    const result = Object.values(counter)
        .sort((a, b) => a[1] - b[1])
        .find(([quantity]) => quantity === 1)


    return (result && result[1]) ?? -1

};

console.log(firstUniqChar("leetcode"))
console.log(firstUniqChar("aabb"))
