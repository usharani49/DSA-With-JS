const arr = [10, 2, 53, 32, 75]

// function distinctSecondLargest(arr) {
//     let largest = -Infinity
//     let second = -Infinity

//     for(const num of arr) {
//         if(num>largest){
//             second = largest
//             largest = num
//         }
//         else if(num>second && num!==largest){
//             second = num
//         }
//     }
//     return second
// }

function largest(arr) {
    let max = arr[0]

    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            max = arr[i]
        }
    }
    return max
}

function secondLargest(arr){
    let max = largest(arr)
    let second = arr[0]

    for(let i=0;i<arr.length;i++){
        if(arr[i]>second && arr[i]<max){
            second = arr[i]
        }
    }
    return second
}
console.log(secondLargest(arr))