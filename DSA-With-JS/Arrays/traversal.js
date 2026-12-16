const arr = [10, 20, 30, 40, 50]

// printing side by side
console.log("Printing Side by Side")
console.log(arr.join(" "))

console.log("Using for loop")
for(let i=0; i<arr.length; i++){
    console.log(arr[i])
}

// using for...of
console.log("Using for...of")
for(let i of arr) {
    console.log(i)
}
