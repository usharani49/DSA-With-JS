// reverse a string

const word = "Google"

function reverseString(word){
    let result = ""

    for(let i=word.length-1;i>=0;i--){
        result += word[i]
    }
    return result
}

console.log(reverseString(word))