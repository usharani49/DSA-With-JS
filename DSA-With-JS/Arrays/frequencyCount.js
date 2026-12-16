// count the  number of time each occurs

const arr = [10, 20, 20, 20, 10, 30]

const freq = {}

for(let num of arr) {
    freq[num] = (freq[num] || 0) + 1
}

console.log(freq)