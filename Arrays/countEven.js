function countEven(arr) {
    let count = 0

    for(let i of arr) {
        if(arr[i]%2==0) {
            count++
        }
    }
    return count
}

const arr = [1,2,3,4,5,6]
console.log(countEven(arr))