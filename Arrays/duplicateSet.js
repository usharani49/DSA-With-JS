const arr = [2, 4, 64, 3, 46, 2, 3, 4, 67]

function duplicateSet(arr) {
    const seen = new Set()
    const dup = new Set()

    for(const num of arr){
        if(seen.has(num)){
            dup.add(num)
        }
        else {
            seen.add(num)
        }
    }
    // return [...dup]
   // return Array.from(dup)
   return [...seen]
}

console.log(duplicateSet(arr))