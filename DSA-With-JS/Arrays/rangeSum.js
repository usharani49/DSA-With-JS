// For a range from index `left` to `right`
const arr = [2, 4, 6, 8, 10]

function prefixSum(arr) {
    const prefix = []
    let sum = 0

    for(const num of arr) {
        sum += num
        prefix.push(sum)
    }
    return prefix
}

function rangeSum(prefix,left,right){
    if(left==0) {
        return prefix[right]
    }
    return prefix[right] - prefix[left-1]
}
const prefix = prefixSum(arr)
console.log(rangeSum(prefix,1,3))