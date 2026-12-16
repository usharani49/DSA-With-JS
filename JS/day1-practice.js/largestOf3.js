function largest(a,b,c) {
    if(a>=b && a>=c){
        return a
    }
    else if(b>=a && b>=c) {
        return b
    }
    else {
        return c
    }
}

console.log(largest(102,35,5))
console.log(largest(35,364,23))
console.log(largest(3,23,124))