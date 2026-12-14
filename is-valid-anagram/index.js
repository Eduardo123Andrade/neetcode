/**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
const isAnagram = (s, t) => {
    if (s.length !== t.length) return false;

    const counterS = new Map();
    const counterT = new Map();

    for (let i = 0; i < s.length; i++) {
        counterS.set(s[i], (counterS.get(s[i]) || 0) + 1)

        counterT.set(t[i], (counterT.get(t[i]) || 0) + 1)
    }

    if (counterS.keys().length !== counterT.keys().length) {
        return false
    }

    for (let key of counterS.keys()) {
        if (!counterT.has(key) || counterT.get(key) !== counterS.get(key))
            return false
    }

    return true
}

console.log(isAnagram("racecar", "carrace"))
console.log(isAnagram("jar", "jam"))