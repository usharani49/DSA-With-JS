function powerOf2(n) {
    if(n==0) return 1

    return 2 * powerOf2(n-1)
}

console.log(powerOf2(3))
console.log(powerOf2(0))
console.log(powerOf2(5))