const arr = [10, 20, 30, 40, 50]

function prefixSum(arr) {
    const prefix = []
    let sum = 0

    for(const num of arr) {
        sum += num 
        prefix.push(sum)
    }
    return prefix
}

console.log(prefixSum(arr))