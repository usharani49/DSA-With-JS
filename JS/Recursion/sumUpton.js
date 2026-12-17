function sum(n) {
    if(n==0) return 0

    return n + sum(n-1)
}

console.log(sum(5))
console.log(sum(0))
console.log(sum(1))