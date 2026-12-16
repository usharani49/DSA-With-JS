function smallest(a,b,c) {
    if(a<=b && a<=c) {
        return a
    }
    else if(b<=a && b<=c) {
        return b
    }
    else {
        return c
    }
}

console.log(smallest(10,20,30))
console.log(smallest(10,0,30))
console.log(smallest(100,90,3))