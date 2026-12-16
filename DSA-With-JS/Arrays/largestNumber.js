function largestNumber(arr) {
    let max = arr[0]

    for(let i=1;i<arr.length;i++){
        if(arr[i]>max) {
            max = arr[i]
        }
    }
    return max
}

const arr = [10, 30, 50, 70, 90, 100]
console.log(largestNumber(arr))