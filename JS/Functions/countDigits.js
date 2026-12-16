function countDigits(n) {
    let c = 0

    while(n>0) {
        c++
        n = Math.floor(n/10)
    }

    return c
}

console.log(countDigits(1343))