function sumOfDigits(n) {
    let rev = 0
    let sum = 0

    while(n>0) {
        let dig = n%10
        sum += dig
        n = Math.floor(n/10)
    }
    return sum
}

console.log(sumOfDigits(12345))
console.log(sumOfDigits(0))
console.log(sumOfDigits(1100))