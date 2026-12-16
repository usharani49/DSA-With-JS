// strings are immutable
let word = "Hello"
console.log(word)
word[0] = "B"
console.log(word)

// immutable means cannot change directly
word = "B" + word.slice(1)
console.log(word)

word = word + "World"
console.log(word)