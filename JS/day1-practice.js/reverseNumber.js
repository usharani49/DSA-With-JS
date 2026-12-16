function reverse(n) {
    let rev = 0

    while(n>0) {
        let dig = n%10 
        rev = rev * 10 + dig 
        n = Math.floor(n/10)
    }

    return rev
}

console.log(reverse(1234))