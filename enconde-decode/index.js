
/**
 * @param strs {string[]}
 * @return {string}
 */
const encode = (strs) => {
    let joined = ''

    for (let i = 0; i < strs.length; i++) {
        joined += strs[i].length + "@" + strs[i]
    }

    return joined.replace()
}

/**
 * @param str {string}
 * @return {string[]}
 */
const decode = (str) => {
    return str.split(/(\d@)/g)
    // return str.split("5")
}


const encoded = encode(["Hello", "World"])
console.log(encoded)
const decoded = decode(encoded)
console.log(decoded)