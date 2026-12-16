function palindrome(n) {
    let num = n
    let rev = 0

    while(num>0) {
        let dig = num %10
        rev = rev * 10 + dig
        num = Math.floor(num/10)
    }

    return rev==n
}

console.log(palindrome(121))
console.log(palindrome(1212))