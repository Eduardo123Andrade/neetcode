var isPalindrome = function (x) {
    if (x < 0 || (x !== 0 && x % 10 === 0)) return false
    let num = x;
    let r = 0;

    while (num > 0) {
        let rest = num % 10
        r = (r * 10) + rest
        num = Number.parseInt(num / 10)
    }

    return r === x
};


console.log(isPalindrome(121))
console.log(isPalindrome(-121))
console.log(isPalindrome(10))