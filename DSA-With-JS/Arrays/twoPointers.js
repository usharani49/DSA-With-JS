// reverse an array

let arr = [10, 20, 30, 40]

function reverseArray(arr) {
    let left = 0
    let right = arr.length - 1

    while(left<right){
        let temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp
        
        left++;
        right--;
    }

    return arr
}

console.log(reverseArray(arr))