# DSA With JS

# **JavaScript Fundamentals**

## **What is programming?**

A computer doesn't understand human instructions directly. It needs instructions written in a programming language.

Programming means giving a computer a set of instructions to perform a task.

For example, suppose you want a computer to add two numbers.

Your instruction:

1. Take the first number.
2. Take the second number.
3. Add both numbers.
4. Display the result.

JavaScript code:

```
let a = 10;
let b = 20;

let result = a + b;

console.log(result);
```

Output:

```
30
```

You just instructed the computer to perform an operation.

This is the foundation of programming.

## **Variables**

A variable is a named storage location for a value.

Think of it as a labelled container.

## **How a variable works**

**age**

# **25**

Variable name and value

**name**

# **Alex**

Variable name and value

```
let age = 25;
let name = "Alex";
```

In JavaScript, we mainly use three ways to declare variables.

### **A. var**

```
var age = 25;
```

- Older way of declaring variables.
- Function-scoped.
- Allows redeclaration.
- Avoid using it in modern JavaScript unless you have a specific reason.

### **B. let**

```
let age = 25;

age = 26;

console.log(age);
```

Output:

```
26
```

- Allows reassignment.
- Does not allow redeclaration in the same scope.
- Block-scoped.

### **C. const**

```
const name = "Alex";

console.log(name);
```

- Does not allow reassignment.
- Does not allow redeclaration in the same scope.
- Block-scoped.

Important interview concept:

```
const age = 25;

age = 26;
```

This produces a TypeError because you cannot reassign a `const` variable.

One important exception:

```
const person = {
    name: "Alex"
};

person.name = "John";

console.log(person.name);
```

Output:

```
John
```

Why?

Because `const` prevents reassignment of the variable itself. It does not freeze the object stored in it.

## **Data types in JavaScript**

A data type tells us what kind of value a variable contains.

JavaScript has seven primitive types and one non-primitive category, objects.

### **Primitive data types**

| Data type | Example         | Meaning             |
| --------- | --------------- | ------------------- |
| String    | `"Hello"`       | Text                |
| Number    | `100`, `10.5`   | Numeric values      |
| Boolean   | `true`, `false` | True or false       |
| Undefined | `undefined`     | Value not assigned  |
| Null      | `null`          | Intentionally empty |
| BigInt    | `123n`          | Large integers      |
| Symbol    | `Symbol("id")`  | Unique identifier   |

Examples:

```
let name = "Alex";
let age = 25;
let isEmployed = true;
let salary;
let address = null;
let bigNumber = 12345678901234567890n;
let id = Symbol("userId");
```

### **Non-primitive data type**

Objects store collections of information.

```
let employee = {
    name: "Alex",
    age: 25,
    department: "IT"
};
```

Here, `employee` is an object.

Arrays are also objects in JavaScript.

```
let numbers = [10, 20, 30, 40];
```

We will study arrays in detail in a later module.

## **How do you check a data type?**

JavaScript provides the `typeof` operator.

```
console.log(typeof "Hello");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof {});
```

Output:

```
string
number
boolean
undefined
object
```

Important interview trap:

```
console.log(typeof null);
```

Output:

```
object
```

This is a historical JavaScript behaviour. `null` is a primitive value, even though `typeof null` returns `"object"`.

Another important example:

```
console.log(typeof []);
```

Output:

```
object
```

To check whether something is an array, use:

```
Array.isArray([]);
```

Output:

```
true
```

## **Type conversion and type coercion**

### **Type conversion**

You explicitly convert one data type into another.

Example:

```
let value = "100";

let result = Number(value);

console.log(result);
console.log(typeof result);
```

Output:

```
100
number
```

Other common conversions:

```
String(100);       // "100"
Number("25");      // 25
Boolean(1);        // true
parseInt("25px");  // 25
parseFloat("10.5");// 10.5
```

### **Type coercion**

JavaScript automatically converts values during certain operations.

Example:

```
console.log("10" + 5);
```

Output:

```
105
```

Why?

The `+` operator performs string concatenation when one operand is a string.

Another example:

```
console.log("10" - 5);
```

Output:

```
5
```

Why?

The subtraction operator converts `"10"` into a number.

Look at these interview examples:

```
console.log(10 + "20");
console.log(10 - "20");
console.log(true + 1);
console.log("5" * 2);
console.log(5 == "5");
console.log(5 === "5");
```

Output:

```
1020
-10
2
10
true
false
```

Understand the last two:

- `==` checks equality after allowing type conversion.
- `===` checks equality without type conversion.

In modern JavaScript, prefer `===` unless you have a specific reason to use loose equality.

## **Conditional statements**

Conditional statements allow a program to make decisions.

Suppose you want to check whether someone is eligible to vote based on an age of 18 or above.

```
let age = 20;

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}
```

Output:

```
Eligible to vote
```

The program checks the condition.

- If true, the `if` block executes.
- If false, the `else` block executes.

### **else if**

Use `else if` when you have multiple conditions.

```
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
```

Output:

```
Grade B
```

### **Logical operators**

| Operator | Meaning | Example                             |
| -------- | ------- | ----------------------------------- |
| `&&`     | AND     | Both conditions must be true        |
| `\|\|`   | OR      | At least one condition must be true |
| `!`      | NOT     | Reverses a boolean value            |

Example:

```
let age = 25;
let hasID = true;

if (age >= 18 && hasID === true) {
    console.log("Entry allowed");
}
```

Output:

```
Entry allowed
```

## **7. Loops**

Loops allow you to execute the same instructions repeatedly.

Suppose you want to print numbers from 1 to 5.

Without a loop:

```
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
```

With a loop:

```
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Output:

```
1
2
3
4
5
```

Understand the three parts:

```
for (let i = 1; i <= 5; i++)
```

- `let i = 1`: Starting point.
- `i <= 5`: Condition to continue.
- `i++`: Increase the value by one after each iteration.

### **while loop**

```
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

It produces the same output.

### **Difference**

- `for`: Useful when you know how many iterations you need.
- `while`: Useful when repetition depends on a condition.

## **Functions**

A function is a reusable block of code designed to perform a particular task.

Without a function:

```
let a = 10;
let b = 20;

console.log(a + b);
```

With a function:

```
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);
```

Output:

```
30
```

Understand these terms:

- `function`: Declares a function.
- `add`: Function name.
- `a, b`: Parameters.
- `10, 20`: Arguments passed during the function call.
- `return`: Sends the result back to the caller.

Another example:

```
function isEven(number) {
    return number % 2 === 0;
}

console.log(isEven(10));
console.log(isEven(7));
```

Output:

```
true
false
```

The `%` operator returns the remainder.

10 divided by 2 leaves remainder 0, so 10 is even.

# **Knowledge check**

**Question 1. What is the output?**

let x = 10;\
x = 20;\
console.log(x);

10

20

undefined

Error

**Question 2. What is the output?**

console.log(typeof null);

null

undefined

object

boolean

**Question 3. What is the output?**

console.log("5" + 2);

7

52

Error

NaN

**Question 4. What is the output?**

console.log(5 === "5");

true

false

5

Error

**Question 5. How many times does this loop execute?**

for (let i = 1; i <= 4; i++) {\
    &#x20; console.log(i);\
}

3

4

5

Infinite

**Question 6. What does return do in a function?**

function add(a, b) {\
    &#x20; return a + b;\
}

Prints the result

Stops the entire program

Sends a value back to the caller

Declares a variable


# **Knowledge check answers**

| Question | Correct answer                      | Explanation                                         |
| -------- | ----------------------------------- | --------------------------------------------------- |
| 1        | B. 20                               | `let` allows reassignment.                          |
| 2        | C. object                           | `typeof null` returns `"object"`.                   |
| 3        | B. 52                               | String concatenation happens with `+`.              |
| 4        | B. false                            | `===` checks both value and data type.              |
| 5        | B. 4                                | The loop runs for 1, 2, 3 and 4.                    |
| 6        | C. Sends a value back to the caller | `return` gives the result back to the calling code. |


# **Practical coding assignment**

Open your JavaScript environment, preferably your existing VS Code setup.

Create a file named:

`day1-practice.js`

Complete these five tasks yourself.

1. Declare variables for your name, age and whether you are currently employed. Print all three.
2. Write a program to check whether a number is positive, negative or zero.
3. Print all even numbers between 1 and 20 using a loop.
4. Write a function that accepts two numbers and returns their multiplication.
5. Write a function that accepts an age and returns `true` if the person is eligible to vote, otherwise `false`.

# **Practical coding answers**

## **Declare variables and print them**

```
let name = "Alex";
let age = 25;
let isEmployed = true;

console.log(name);
console.log(age);
console.log(isEmployed);
```

Output:

```
Alex
25
true
```

Explanation:

- `name` stores a string.
- `age` stores a number.
- `isEmployed` stores a boolean.

## **Check whether a number is positive, negative or zero**

```
let number = -10;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

Output:

```
Negative
```

Explanation:

There are three possible conditions:

- Greater than zero: Positive.
- Less than zero: Negative.
- Equal to zero: Zero.

## **Print even numbers between 1 and 20**

```
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
```

Output:

```
2
4
6
8
10
12
14
16
18
20
```

Explanation:

- The loop starts at 1.
- It continues until 20.
- `%` calculates the remainder.
- Even numbers have a remainder of zero when divided by 2.

An alternative approach:

```
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}
```

This is more efficient because it skips odd numbers entirely.

## **Function that multiplies two numbers**

```
function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log(result);
```

Output:

```
20
```

Explanation:

- `a` and `b` are parameters.
- `5` and `4` are arguments.
- `return` sends the multiplication result back.
- `result` stores the returned value.

## **Check voting eligibility**

```
function checkVotingEligibility(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}

console.log(checkVotingEligibility(25));
console.log(checkVotingEligibility(16));
```

Output:

```
true
false
```

A shorter version:

```
function checkVotingEligibility(age) {
    return age >= 18;
}
```

Why does this work?

The expression `age >= 18` itself evaluates to either `true` or `false`. The function returns that result directly.

# **Interviewer review**

| Concept       | Important point          |
| ------------- | ------------------------ |
| `let`         | Reassignment allowed     |
| `const`       | Reassignment not allowed |
| `typeof null` | Returns object           |
| `==`          | Allows type coercion     |
| `===`         | Strict equality          |
| `%`           | Remainder operator       |
| `return`      | Sends a value back       |
| `for`         | Repeated execution       |
| `if/else`     | Decision making          |

## **One additional challenge**

Try answering this without executing the code.

```
function calculate(a, b) {
    let result = a + b;

    if (result > 10) {
        return result * 2;
    }

    return result;
}

console.log(calculate(4, 3));
console.log(calculate(6, 5));
```

What are the two outputs?

# **Previous challenge: Predict the output**

Given:

```
function calculate(a, b) {
    let result = a + b;

    if (result > 10) {
        return result * 2;
    }

    return result;
}

console.log(calculate(4, 3));
console.log(calculate(6, 5));
```

**First execution:**

```
calculate(4, 3);
```

Step by step:

1. `a = 4`, `b = 3`.
2. `result = 4 + 3`, which gives 7.
3. Is `7 > 10`? No.
4. The first return is skipped.
5. `return result` returns 7.

**Second execution:**

```
calculate(6, 5);
```

Step by step:

1. `a = 6`, `b = 5`.
2. `result = 6 + 5`, which gives 11.
3. Is `11 > 10`? Yes.
4. `return result * 2` returns 22.
5. The function stops immediately. The final return is not executed.

**Final output**

# **7**

# **22**

Important concept: Once JavaScript executes `return`, the function immediately terminates.

# **Interview preparation**

## **Question 1: Variable behaviour**

What will this code print?

```
let x = 10;

function test() {
    let x = 20;
    console.log(x);
}

test();

console.log(x);
```

Answer:

```
20
10
```

Why?

The function creates its own local variable named `x`.

The global `x` remains 10.

This introduces an important concept called scope.

- Global scope: Accessible from the surrounding global context.
- Local scope: A variable declared inside a function is accessible within that function.

## **Question 2: Predict the output**

```
console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
console.log("10" - 5 + 2);
```

Answer:

```
123
33
7
```

Explanation:

First:

```
1 + "2" + 3
```

- `1 + "2"` becomes `"12"`.
- `"12" + 3` becomes `"123"`.

Second:

```
1 + 2 + "3"
```

- `1 + 2` becomes `3`.
- `3 + "3"` becomes `"33"`.

Third:

```
"10" - 5 + 2
```

- `"10" - 5` becomes 5.
- `5 + 2` becomes 7.

The order of evaluation matters.

## **Question 3: Understand truthy and falsy values**

JavaScript converts values into booleans when they appear in conditions.

Falsy values include:

```
false
0
-0
0n
""
null
undefined
NaN
```

Most other values are truthy.

For example:

```
if ("hello") {
    console.log("Executed");
}

if (0) {
    console.log("Not executed");
}

if ([]) {
    console.log("Array executed");
}
```

Output:

```
Executed
Array executed
```

Important: An empty array `[]` and an empty object `{}` are truthy in JavaScript.

# **Interview coding problems**

## **Problem 1: Find the largest of three numbers**

Write a function that accepts three numbers and returns the largest.

Example:

```
findLargest(10, 25, 15);
```

Expected output:

```
25
```

Solution:

```
function findLargest(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}

console.log(findLargest(10, 25, 15));
```

## **Problem 2: Reverse a number**

Input:

```
1234
```

Expected output:

```
4321
```

Solution:

```
function reverseNumber(num) {
    let reversed = 0;

    while (num > 0) {
        let digit = num % 10;

        reversed = reversed * 10 + digit;

        num = Math.floor(num / 10);
    }

    return reversed;
}

console.log(reverseNumber(1234));
```

Output:

```
4321
```

Understand the process:

| Iteration | Digit | Reversed |
| --------- | ----- | -------- |
| 1         | 4     | 4        |
| 2         | 3     | 43       |
| 3         | 2     | 432      |
| 4         | 1     | 4321     |

This is a good introduction to mathematical problem solving.

Note: This basic version assumes a non-negative integer input.

## **Problem 3: Check whether a number is prime**

A prime number is a number greater than 1 that has exactly two factors: 1 and itself.

Examples:

- 2 is prime.
- 3 is prime.
- 4 is not prime.
- 7 is prime.
- 9 is not prime.

Solution:

```
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));
console.log(isPrime(9));
```

Output:

```
true
false
```

Why do we check only up to the square root?

If a number has a factor larger than its square root, it must also have a corresponding factor smaller than its square root.

This reduces unnecessary iterations.

For example, checking whether 49 is prime requires testing divisors only up to 7.

# **Additional interview concepts**

Consider these two programs.

**Approach A**

```
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
```

**Approach B**

```
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Both perform five print operations.

But what if you need to print 1,000 numbers?

The second approach scales more naturally.

This leads us to Big O notation, which measures how an algorithm's resource requirements grow as input size increases.

We'll study it properly later.

For now, remember:

| Complexity | Meaning     | Example                          |
| ---------- | ----------- | -------------------------------- |
| O(1)       | Constant    | Accessing an array element       |
| O(n)       | Linear      | Visiting every element           |
| O(n²)      | Quadratic   | Nested loops over the same input |
| O(log n)   | Logarithmic | Binary search                    |

# **Practical assessment**

1. Write a function to find the smallest of three numbers.
2. Write a function to check whether a number is even or odd.
3. Write a program to calculate the sum of numbers from 1 to N using a loop.
4. Write a function to count the digits in a positive integer.
5. Write a function to check whether a number is a palindrome. Example: 121 returns true, 123 returns false.
6. Write a function to calculate the factorial of a number. Example: 5 returns 120.

# **Practical assessment answers**

## **1. Find the smallest of three numbers**

**Problem:** Given three numbers, return the smallest number.

Example:

```
findSmallest(10, 25, 5);
```

Expected output: `5`

**Solution:**

```
function findSmallest(a, b, c) {
    if (a <= b && a <= c) {
        return a;
    } else if (b <= a && b <= c) {
        return b;
    } else {
        return c;
    }
}

console.log(findSmallest(10, 25, 5));
```

Output:

```
5
```

**Explanation:**

- First, check whether `a` is smaller than or equal to both other numbers.
- If not, check whether `b` is the smallest.
- Otherwise, return `c`.

The `<=` operator also handles cases where two or more numbers are equal.

## **2. Check whether a number is even or odd**

**Problem:** Return whether a number is even or odd.

**Solution:**

```
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkEvenOdd(10));
console.log(checkEvenOdd(7));
```

Output:

```
Even
Odd
```

**Explanation:**

The `%` operator returns the remainder.

- 10 % 2 = 0, so 10 is even.
- 7 % 2 = 1, so 7 is odd.

Interview tip: You can also write this in one line:

```
function checkEvenOdd(num) {
    return num % 2 === 0 ? "Even" : "Odd";
}
```

This uses the ternary operator.

## **3. Calculate the sum of numbers from 1 to N**

**Problem:** Calculate the sum of all integers from 1 to N.

Example:

```
sumNumbers(5);
```

Expected calculation:

`1 + 2 + 3 + 4 + 5 = 15`

**Solution using a loop:**

```
function sumNumbers(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }

    return sum;
}

console.log(sumNumbers(5));
```

Output:

```
15
```

**Explanation:**

| Iteration | i | sum |
| --------- | - | --- |
| 1         | 1 | 1   |
| 2         | 2 | 3   |
| 3         | 3 | 6   |
| 4         | 4 | 10  |
| 5         | 5 | 15  |

At every iteration, we add the current number to `sum`.

**Interview improvement:**

There is a mathematical formula:

Sum = (N *( N + 1)) / 2

```
function sumNumbers(n) {
    return n * (n + 1) / 2;
}

console.log(sumNumbers(5));
```

Output: `15`

The loop takes O(n) time. The formula takes O(1) time.

This is an early example of algorithm optimisation.

## **4. Count the digits in a positive integer**

**Problem:** Count how many digits a number contains.

Example:

```
countDigits(12345);
```

Expected output: `5`

**Solution:**

```
function countDigits(num) {
    let count = 0;

    while (num > 0) {
        num = Math.floor(num / 10);
        count++;
    }

    return count;
}

console.log(countDigits(12345));
```

Output:

```
5
```

**Explanation:**

Every division by 10 removes the last digit.

| Iteration | Number after division | Count |
| --------- | --------------------- | ----- |
| 1         | 1234                  | 1     |
| 2         | 123                   | 2     |
| 3         | 12                    | 3     |
| 4         | 1                     | 4     |
| 5         | 0                     | 5     |

The loop stops when the number becomes zero.

Note: This version assumes a positive integer. For a more robust interview solution that also handles zero and negative numbers:

```
function countDigits(num) {
    num = Math.abs(num);

    if (num === 0) {
        return 1;
    }

    let count = 0;

    while (num > 0) {
        num = Math.floor(num / 10);
        count++;
    }

    return count;
}
```

## **5. Check whether a number is a palindrome**

**Problem:** A palindrome number reads the same forwards and backwards.

Examples:

- 121 → true
- 123 → false
- 1221 → true
- 12321 → true

**Solution:**

```
function isPalindrome(num) {
    let original = num;
    let reversed = 0;

    while (num > 0) {
        let digit = num % 10;

        reversed = reversed * 10 + digit;

        num = Math.floor(num / 10);
    }

    return original === reversed;
}

console.log(isPalindrome(121));
console.log(isPalindrome(123));
```

Output:

```
true
false
```

**Explanation:**

For input 121:

| Iteration | Extracted digit | Reversed number |
| --------- | --------------- | --------------- |
| 1         | 1               | 1               |
| 2         | 2               | 12              |
| 3         | 1               | 121             |

Finally:

- Original number = 121
- Reversed number = 121
- Both are equal, so return `true`.

Important: We preserve the original number because the `while` loop changes `num`.

## **6. Calculate factorial of a number**

**Problem:** Factorial means multiplying a number by all positive integers below it.

For example:

5! = 5 * 4 * 3 * 2 * 1 = 120

Remember:

0! = 1

**Solution:**

```
function factorial(num) {
    let result = 1;

    for (let i = 1; i <= num; i++) {
        result = result * i;
    }

    return result;
}

console.log(factorial(5));
console.log(factorial(0));
```

Output:

```
120
1
```

**Explanation:**

| Iteration | i | result |
| --------- | - | ------ |
| 1         | 1 | 1      |
| 2         | 2 | 2      |
| 3         | 3 | 6      |
| 4         | 4 | 24     |
| 5         | 5 | 120    |

We initialise `result` to 1 because multiplying by 1 does not change the value.

For a production-quality interview answer, validate the input as a non-negative integer. Also note that JavaScript's regular `Number` type has precision limits for large factorials.

# **Interviewer's evaluation: What you should learn**

These six problems introduce several important programming concepts.

| Problem           | Main concept                 | Time complexity |
| ----------------- | ---------------------------- | --------------- |
| Smallest of three | Conditions                   | O(1)            |
| Even or odd       | Modulo                       | O(1)            |
| Sum of N numbers  | Loops and optimisation       | O(n) or O(1)    |
| Count digits      | While loop and division      | O(log n)        |
| Palindrome        | Digit extraction             | O(log n)        |
| Factorial         | Iteration and multiplication | O(n)            |

These complexities assume ordinary fixed-width number operations.

# **Additional interview questions**

**Question 1: What is the difference between&#x20;**`break`**&#x20;and&#x20;**`continue`**?**

```
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }

    console.log(i);
}
```

Output:

```
1
2
```

`break` terminates the loop entirely.

Now:

```
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output:

```
1
2
4
5
```

`continue` skips the current iteration and proceeds to the next one.

**Question 2: What is the difference between a parameter and an argument?**

```
function add(a, b) {
    return a + b;
}

add(10, 20);
```

- `a` and `b` are parameters.
- `10` and `20` are arguments.

**Question 3: What is the difference between&#x20;**`return`**&#x20;and&#x20;**`console.log()`**?**

```
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);
```

- `return` sends a value back from the function.
- `console.log()` displays a value in the console.
- They serve different purposes.

## **Scope in JavaScript**

First, what is scope?

Scope determines where you can access a variable or function in your code.

JavaScript has three main types of scope:

- Global scope
- Function scope
- Block scope
### **A. Global scope**

A variable declared outside functions and blocks is generally accessible throughout its containing global scope.

```
let name = "Alex";

function greet() {
    console.log(name);
}

greet();

console.log(name);
```

Output:

```
Alex
Alex
```

Why?

`name` is declared outside the function. The function can access it.

### **B. Function scope**

Variables declared inside a function are accessible only inside that function.

```
function greet() {
    let message = "Hello";

    console.log(message);
}

greet();

console.log(message);
```

Output:

```
Hello
ReferenceError
```

Why?

`message` belongs to the `greet()` function.

The code outside the function cannot access it.

### **C. Block scope**

A block is a section of code enclosed within curly braces `{ }`.

For example:

```
{
    let age = 25;
    const name = "Alex";

    console.log(age);
    console.log(name);
}

console.log(age);
```

Output:

```
25
Alex
ReferenceError
```

Why?

`let` and `const` are block-scoped.

They are accessible inside the block but not outside it.

### **Important interview comparison**

| Declaration | Scope    | Redeclaration  | Reassignment |
| ----------- | -------- | -------------- | ------------ |
| var         | Function | Yes            | Yes          |
| let         | Block    | No, same scope | Yes          |
| const       | Block    | No, same scope | No           |

### **Special case: var**

Unlike `let` and `const`, `var` is not block-scoped.

```
if (true) {
    var a = 10;
    let b = 20;
}

console.log(a);
console.log(b);
```

Output:

```
10
ReferenceError
```

Why?

- `a` is declared using `var`, so it remains accessible outside the `if` block within the same function or global scope.
- `b` is block-scoped, so it is unavailable outside the block.

## **Hoisting in JavaScript**

What is hoisting?

Hoisting describes how JavaScript processes declarations before executing code within a scope.

Let's understand it through examples.

### **A. Hoisting with var**

```
console.log(a);

var a = 10;
```

Output:

```
undefined
```

Why?

JavaScript processes the `var` declaration before executing the code.

Conceptually, it behaves like this:

```
var a;

console.log(a);

a = 10;
```

The variable exists, but its value is initially `undefined`.

### **B. Hoisting with let**

```
console.log(a);

let a = 10;
```

Output:

```
ReferenceError
```

Why?

`let` declarations are also processed before execution, but they remain uninitialised until their declaration is evaluated.

The period between entering the scope and initialising the variable is called the Temporal Dead Zone (TDZ).

### **C. Hoisting with const**

```
console.log(a);

const a = 10;
```

Output:

```
ReferenceError
```

`const` also has a Temporal Dead Zone.

### **Interview comparison**

| Declaration | Hoisted? | Access before declaration |
| ----------- | -------- | ------------------------- |
| var         | Yes      | Returns undefined         |
| let         | Yes      | ReferenceError            |
| const       | Yes      | ReferenceError            |

Important: Don't say `let` and `const` are not hoisted. They are hoisted, but remain inaccessible in the TDZ before initialisation.

### **D. Function hoisting**

Consider this:

```
greet();

function greet() {
    console.log("Hello Google!");
}
```

Output:

```
Hello Google!
```

Why?

A function declaration is available before its position in the code.

But look at this:

```
greet();

var greet = function() {
    console.log("Hello");
};
```

Output:

```
TypeError
```

Why?

The variable `greet` is hoisted and initially set to `undefined`. The function assignment happens later.

Calling `undefined()` produces a TypeError.

Remember the difference between function declarations and function expressions.

## **JavaScript Execution Context**

Now let's understand what happens when JavaScript runs your code.

An execution context is the environment in which JavaScript executes code.

JavaScript creates two important kinds of execution contexts:

1. Global Execution Context.
2. Function Execution Context.

Let's use an example.

```
let a = 10;
let b = 20;

function add(x, y) {
    let result = x + y;
    return result;
}

let answer = add(a, b);

console.log(answer);
```

Output:

```
30
```

What happens internally?

**Step 1: Global execution context**

JavaScript creates the global environment and prepares declarations.

**Global variables**

- `a` = 10
- `b` = 20
- `add` = function
- `answer` = initially uninitialised

**Step 2: Function execution context**

When `add(a, b)` runs, JavaScript creates a new function execution context.

**Function: add**

- `x` = 10
- `y` = 20
- `result` = 30

**Step 3: Return**

The function returns 30.

Its execution context is removed from the call stack.

**Step 4: Global execution continues**

`answer` receives 30 and `console.log(answer)` prints it.

### **What is the Call Stack?**

The call stack tracks which function is currently executing.

Example:

```
function first() {
    second();
    console.log("First");
}

function second() {
    console.log("Second");
}

first();
```

Output:

```
Second
First
```

Why?

1. `first()` is called.
2. `first()` calls `second()`.
3. `second()` executes first.
4. `second()` finishes.
5. Execution returns to `first()`.
6. `first()` prints its message.

This is called Last In, First Out (LIFO).

**Call stack illustration**

**first()**

**second()**

Currently executing

second() finishes first, then first() resumes.

# **4. Interview questions**

### **Question 1: Scope**

What is the output?

```
let x = 10;

function test() {
    let x = 20;

    if (true) {
        let x = 30;
        console.log(x);
    }

    console.log(x);
}

test();

console.log(x);
```

Answer:

```
30
20
10
```

Explanation:

There are three separate variables named `x`, each belonging to a different scope.

### **Question 2: Hoisting**

Predict the output.

```
console.log(a);

var a = 10;

function test() {
    console.log(a);
    var a = 20;
    console.log(a);
}

test();

console.log(a);
```

Answer:

```
undefined
undefined
20
10
```

Explanation:

Inside `test()`, the local `var a` is hoisted.

It shadows the global `a` throughout the function.

So the first `console.log(a)` inside the function accesses the local variable, which is initially `undefined`.

### **Question 3: Function hoisting**

```
sayHello();

function sayHello() {
    console.log("Hello");
}

sayHello();
```

Answer:

```
Hello
Hello
```

Both calls work because the function declaration is available throughout its scope.

### **Question 4: Call stack**

Predict the output.

```
function one() {
    console.log("One");
    two();
    console.log("Four");
}

function two() {
    console.log("Two");
    three();
}

function three() {
    console.log("Three");
}

one();
```

Answer:

```
One
Two
Three
Four
```

The call stack executes the innermost function first and returns to the previous function.

# **Practical coding exercises**

### **Exercise 1: Scope debugging**

Find the error and explain why it happens.

```
function calculate() {
    let total = 100;
}

calculate();

console.log(total);
```

### **Exercise 2: Hoisting prediction**

Without running the code, predict the output.

```
console.log(a);

var a = 5;

function test() {
    console.log(a);
    var a = 15;
}

test();
```

### **Exercise 3: Call stack**

Write down the exact output.

```
function a() {
    console.log("A");
    b();
    console.log("B");
}

function b() {
    console.log("C");
    c();
}

function c() {
    console.log("D");
}

a();
```

### **Exercise 4: Coding challenge**

Write a function that accepts a number and returns the sum of its digits.

Example:

```
sumOfDigits(1234);
```

Expected output:

```
10
```

Hint:

- Use `% 10` to extract the last digit.
- Use `Math.floor(num / 10)` to remove the last digit.
- Use a loop until the number becomes zero.

# **Practical exercise answers**

## **1. Scope debugging**

**Given code:**

```
function calculate() {
    let total = 100;
}

calculate();

console.log(total);
```

Correct answer

Output:

```
ReferenceError: total is not defined
```

**Why?**

1. The function `calculate()` is called.
2. Inside the function, `total` is declared using `let`.
3. The variable exists only inside the function.
4. Outside the function, JavaScript cannot access `total`.

**How to fix it?**

Use `return` to send the value outside the function.

```
function calculate() {
    let total = 100;
    return total;
}

let result = calculate();

console.log(result);
```

Output:

```
100
```

Interview takeaway: Understand the difference between local variables and returned values.

## **2. Hoisting prediction**

**Given code:**

```
console.log(a);

var a = 5;

function test() {
    console.log(a);
    var a = 15;
}

test();
```

Correct answer

Output:

```
undefined
undefined
```

Let's understand why.

**First console.log:**

```
console.log(a);
var a = 5;
```

Because `var` is hoisted, JavaScript processes it conceptually as:

```
var a;

console.log(a);

a = 5;
```

So the output is `undefined`.

**Inside the function:**

```
function test() {
    console.log(a);
    var a = 15;
}
```

The local `var a` is hoisted within the function.

Conceptually:

```
function test() {
    var a;

    console.log(a);

    a = 15;
}
```

Therefore, the second output is also `undefined`.

Important interview concept: The local variable shadows the global variable throughout the function, even before its assignment.

## **3. Call stack**

**Given code:**

```
function a() {
    console.log("A");
    b();
    console.log("B");
}

function b() {
    console.log("C");
    c();
}

function c() {
    console.log("D");
}

a();
```

Correct answer

Output:

```
A
C
D
B
```

**Execution step by step:**

| Step | Execution         | Output |
| ---- | ----------------- | ------ |
| 1    | `a()` starts      | A      |
| 2    | `a()` calls `b()` |        |
| 3    | `b()` starts      | C      |
| 4    | `b()` calls `c()` |        |
| 5    | `c()` starts      | D      |
| 6    | `c()` finishes    |        |
| 7    | `b()` finishes    |        |
| 8    | `a()` resumes     | B      |

The call stack follows LIFO, Last In, First Out.

**Call stack execution**

a()

b()

c()&#x20;

Executes first to finish



When c() finishes, control returns to b(), then a().

Interview takeaway: When one function calls another, the calling function pauses until the called function finishes.

## **4. Coding challenge: Sum of digits**

**Problem:** Write a function that accepts a number and returns the sum of its digits.

Example:

```
sumOfDigits(1234);
```

Expected output:

```
10
```

**Solution:**

```
function sumOfDigits(num) {
    let sum = 0;

    while (num > 0) {
        let digit = num % 10;

        sum = sum + digit;

        num = Math.floor(num / 10);
    }

    return sum;
}

console.log(sumOfDigits(1234));
```

Output:

```
10
```

**Step-by-step execution:**

| Iteration | Number | Extracted digit | Sum |
| --------- | ------ | --------------- | --- |
| 1         | 1234   | 4               | 4   |
| 2         | 123    | 3               | 7   |
| 3         | 12     | 2               | 9   |
| 4         | 1      | 1               | 10  |

Let's understand the two important operations.

`num % 10`

Extracts the last digit.

Example: `1234 % 10 = 4`

`Math.floor(num / 10)`

Removes the last digit.

Example: `Math.floor(1234 / 10) = 123`

We repeat until the number becomes zero.

**Improved version that handles zero and negative inputs:**

```
function sumOfDigits(num) {
    num = Math.abs(num);

    let sum = 0;

    while (num > 0) {
        let digit = num % 10;
        sum += digit;
        num = Math.floor(num / 10);
    }

    return sum;
}

console.log(sumOfDigits(1234));  // 10
console.log(sumOfDigits(-1234)); // 10
console.log(sumOfDigits(0));     // 0
```

## **Important concepts and definitions**

| Concept                  | Definition                                                                                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Scope                    | The region of a program where a variable or function is accessible.                                                                                   |
| Global scope             | A variable declared outside functions and blocks. It is accessible throughout the relevant program scope.                                             |
| Function scope           | Variables declared inside a function are accessible within that function.                                                                             |
| Block scope              | Variables declared with `let` or `const` inside `{ }` are accessible only within that block.                                                          |
| Hoisting                 | JavaScript processes declarations before executing the code. This affects when variables and functions are accessible.                                |
| Temporal Dead Zone (TDZ) | The period between entering a scope and reaching a `let` or `const` declaration. Accessing the variable during this period causes a `ReferenceError`. |
| Shadowing                | Declaring a variable inside a scope with the same name as a variable in an outer scope. The inner variable takes precedence within its scope.         |
| Execution context        | The environment JavaScript creates to execute code. It tracks variables, functions and the current execution.                                         |
| Call stack               | A structure JavaScript uses to track function calls. It follows Last In, First Out (LIFO).                                                            |
| Parameter                | A variable listed in a function definition that receives an input value.                                                                              |
| Argument                 | The actual value passed to a function when calling it.                                                                                                |
| Return                   | The statement that sends a result back from a function and ends that function's current execution.                                                    |
| `console.log()`          | A method used to display information in the console. It does not return the displayed value.                                                          |
| Modulo (`%`)             | An operator that returns the remainder after division.                                                                                                |
| `Math.floor()`           | A JavaScript method that rounds a number down to the nearest integer.                                                                                 |
| Recursion                | A technique where a function calls itself to solve a smaller version of a problem.                                                                    |
| Base case                | The condition that stops a recursive function from calling itself.                                                                                    |
| Recursive case           | The part of a recursive function that calls itself with a smaller or simpler input.                                                                   |
| Time complexity          | A measure of how an algorithm's running time grows as its input size increases.                                                                       |
| Space complexity         | A measure of how an algorithm's memory usage grows as its input size increases.                                                                       |
| Big O notation           | A way to describe the growth rate of an algorithm's time or space requirements.                                                                       |

## **Recursion**

### **What is recursion?**

Recursion is a programming technique in which a function calls itself to solve a problem.

Instead of solving the entire problem at once, the function breaks it into smaller versions of the same problem.

Consider this task:

Print numbers from 5 down to 1.

You can solve it using a loop:

```
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
```

You can also solve it using recursion:

```
function countDown(n) {
  if (n === 0) {
    return;
  }

  console.log(n);
  countDown(n - 1);
}

countDown(5);
```

Output:

```
5
4
3
2
1
```

### **Two essential parts of recursion**

Every properly designed recursive function needs two parts.

**Base case**

The condition that stops the function from calling itself.

```
if (n === 0) {
  return;
}
```

Without a base case, the function keeps calling itself until JavaScript runs out of call stack space.

**Recursive case**

The part where the function calls itself with a smaller or simpler input.

```
countDown(n - 1);
```

Here, `n` decreases by one each time. This moves the function towards the base case.

### **Understand how recursion executes**

For this call:

```
countDown(3);
```

The execution happens like this:

## **Function calls**

1. `countDown(3)` prints 3 and calls `countDown(2)`.
2. `countDown(2)` prints 2 and calls `countDown(1)`.
3. `countDown(1)` prints 1 and calls `countDown(0)`.
4. `countDown(0)` reaches the base case and returns.

Output: 3, 2, 1

Each function call gets its own execution context. The call stack tracks these calls until they return.

### **Recursion example: Factorial**

First, understand factorial.

The factorial of a positive integer is the product of all positive integers from 1 up to that number.

For example:

4! = 4 * 3 * 2 * 1 = 24

Special rule:

0! = 1

Now let's write a recursive function.

```
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorial(n - 1);
}

console.log(factorial(4));
```

Output:

```
24
```

**How does&#x20;**`factorial(4)`**&#x20;work?**

The function keeps calling itself:

```
factorial(4)
4 * factorial(3)

factorial(3)
3 * factorial(2)

factorial(2)
2 * factorial(1)

factorial(1)
Returns 1
```

Now the calls return in reverse order:

```
factorial(1) = 1
factorial(2) = 2 * 1 = 2
factorial(3) = 3 * 2 = 6
factorial(4) = 4 * 6 = 24
```

**Remember the two directions**

Going down

`4 → 3 → 2 → 1`

Returning

`1 → 2 → 6 → 24`

### **Recursion versus iteration**

Iteration means repeating instructions using loops.

Recursion means repeating work through function calls.

| Factor             | Iteration      | Recursion       |
| ------------------ | -------------- | --------------- |
| Repetition         | Loops          | Function calls  |
| Stopping condition | Loop condition | Base case       |
| Memory             | Usually less   | Uses call stack |
| Common risk        | Infinite loop  | Stack overflow  |

Both approaches solve many of the same problems. Recursion is especially useful for trees, graphs and divide-and-conquer algorithms.

### **Common recursion mistakes**

**Mistake 1: Missing base case**

```
function test(n) {
  console.log(n);
  test(n - 1);
}
```

This function never stops on its own. It eventually causes a stack overflow.

**Mistake 2: Not moving towards the base case**

```
function test(n) {
  if (n === 0) return;

  test(n);
}
```

The value never changes. The base case is never reached.

**Mistake 3: Forgetting to return the recursive result**

```
function factorial(n) {
  if (n === 1) return 1;

  n * factorial(n - 1);
}
```

This function calculates the multiplication but does not return the result to its caller. The correct statement is:

```
return n * factorial(n - 1);
```

### **Another interview example: Sum of numbers using recursion**

Task: Find the sum of numbers from 1 to 5.

Expected result:

1+2+3+4+5=15

Code:

```
function sum(n) {
  if (n === 0) {
    return 0;
  }

  return n + sum(n - 1);
}

console.log(sum(5));
```

Output:

```
15
```

Execution:

```
sum(5) = 5 + sum(4)
sum(4) = 4 + sum(3)
sum(3) = 3 + sum(2)
sum(2) = 2 + sum(1)
sum(1) = 1 + sum(0)
sum(0) = 0
```

Returning:

```
1 + 0  = 1
2 + 1  = 3
3 + 3  = 6
4 + 6  = 10
5 + 10 = 15
```

### **Recursion practice questions**

These are useful for checking your understanding.

**Question 1. Predict the output.**

```
function print(n) {
  if (n === 0) return;

  console.log(n);
  print(n - 1);
}

print(4);
```

Answer:

```
4
3
2
1
```

**Question 2. Predict the output.**

```
function calculate(n) {
  if (n === 1) return 1;

  return n + calculate(n - 1);
}

console.log(calculate(4));
```

Answer:

```
10
```

Because 4+3+2+1=10.

**Question 3. What is the base case?**

```
function powerOfTwo(n) {
  if (n === 0) return 1;

  return 2 * powerOfTwo(n - 1);
}
```

Answer: `n === 0`. It stops further function calls.

**Question 4. What happens if a recursive function has no valid stopping condition?**

Answer: It keeps making function calls until the call stack limit is reached, resulting in a stack overflow error.

# **Complete Big O and complexity analysis**

## **First understand what we are measuring**

Suppose you have an array containing 10 numbers.

```
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
```

Now suppose you have 10,000 numbers.

An algorithm that performs 10 operations on the first input might perform 10,000 operations on the second.

We use `n` to represent the input size.

Complexity analysis answers two questions:

1. Time complexity: How does the amount of work grow as `n` increases?
2. Space complexity: How does the additional memory required grow as `n` increases?

Important: Big O does not measure exact seconds. It describes growth as input size increases.

## **The complexity classes you must know**

From slower growth to faster growth, for sufficiently large n.

| Complexity | Name                      | Typical pattern              |
| ---------- | ------------------------- | ---------------------------- |
| O(1)       | Constant                  | Direct access                |
| O(log n)   | Logarithmic               | Repeated halving             |
| O(√n)      | Square root               | Checking up to square root   |
| O(n)       | Linear                    | One full traversal           |
| O(n log n) | Linearithmic              | Efficient comparison sorting |
| O(n + k)   | Linear in two input sizes | Processing two collections   |
| O(n²)      | Quadratic                 | Two nested loops             |
| O(n³)      | Cubic                     | Three nested loops           |
| O(2ⁿ)      | Exponential               | Some recursive branching     |
| O(n!)      | Factorial                 | Generating all permutations  |

There is no single universal ranking for every expression involving multiple variables. For example, compare `n + k` and `n²` only after understanding how `n` and `k` relate.

## **Learn each complexity with code**

### **A. O(1), Constant time**

The number of operations does not grow with input size.

```
function getElement(arr) {
  return arr[0];
}
```

Whether the array contains 10 or 10 lakh elements, accessing the first element takes a constant number of operations.

Another example:

```
function add(a, b) {
  return a + b;
}
```

Time: O(1).

### **B. O(log n), Logarithmic time**

The input size gets divided by a fixed factor in each iteration.

```
function example(n) {
  while (n > 1) {
    n = Math.floor(n / 2);
  }
}
```

Suppose `n = 32`.

```
32 → 16 → 8 → 4 → 2 → 1
```

There are 5 iterations.

If `n = 1024`, there are only 10 iterations.

Why? Because:

2^5=32, 2^10=1024

This gives O(log n).

Common examples:

- Binary search.
- Repeatedly dividing a number by 2.
- Searching in a balanced binary search tree.

**Interview trick:** Look for `i = i * 2`, `i = i / 2`, or repeatedly halving the search space.

### **C. O(√n), Square-root time**

Consider checking whether a number is prime.

A simple method checks every number from 2 to `n - 1`.

But you only need to check divisors up to the square root of `n`.

Why?

If a number has a divisor greater than its square root, it must also have a corresponding divisor smaller than its square root.

```
function isPrime(n) {
  if (n <= 1) return false;

  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}
```

The loop runs approximately (√n) times.

Time: O(√n).

**Interview trick:** Look for a loop condition like:

```
i * i <= n
```

or:

```
i <= Math.sqrt(n)
```

### **D. O(n), Linear time**

One operation for each input element.

```
function printArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}
```

For `n` elements, the loop runs `n` times.

Time: O(n).

### **E. O(n log n), Linearithmic time**

It often occurs when:

- You divide the input into smaller parts.
- Each level processes approximately `n` elements.
- The number of levels is approximately `log n`.

Example: Merge Sort.

Merge Sort divides an array into halves until individual elements remain. It then merges those parts in sorted order.

```
[8, 4, 2, 6]

Divide:
[8, 4] [2, 6]

Divide:
[8] [4] [2] [6]

Merge:
[4, 8] [2, 6]

Final merge:
[2, 4, 6, 8]
```

Why O(n log n)?

- Number of levels: O(log n).
- Work at each level: O(n).

Therefore:

O(n)* O(\log n)=O(n\log n)

Time: O(n log n).

Auxiliary space for a typical array-based Merge Sort: O(n).

Other examples include Heap Sort and average-case Quick Sort.

### **F. O(n + k), Linear time in two input sizes**

You specifically asked about this.

Here, `n` and `k` represent two separate input sizes.

Consider this code:

```
function printTwoArrays(arr1, arr2) {
  for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
  }

  for (let j = 0; j < arr2.length; j++) {
    console.log(arr2[j]);
  }
}
```

Let:

- `n` = number of elements in `arr1`.
- `k` = number of elements in `arr2`.

The first loop runs `n` times.

The second loop runs `k` times.

Total work:

n+k

Time complexity: O(n + k).

**Important interview trick:** Do not automatically convert O(n + k) into O(n).

You only simplify it to O(n) if you know that `k` is bounded by or grows proportionally with `n`.

For example, if both arrays always have the same length, then:

O(n+n)=O(2n)=O(n)

But if their sizes are independent, preserve O(n + k).

### **G. O(nk), Product of two independent input sizes**

Consider:

```
function compareArrays(arr1, arr2) {
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      console.log(arr1[i], arr2[j]);
    }
  }
}
```

Let:

- `n` = size of the first array.
- `k` = size of the second array.

The outer loop runs `n` times.

For every outer iteration, the inner loop runs `k` times.

Total operations:

n * k

Time complexity: O(nk).

If both arrays have the same size, this becomes O(n²).

### **H. O(n²), Quadratic time**

Two nested loops that each run `n` times.

```
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    console.log(i, j);
  }
}
```

Total operations:

n * n = n^2

Time: O(n²).

### **I. O(n³), Cubic time**

Three nested loops, each running `n` times.

```
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    for (let k = 0; k < n; k++) {
      console.log(i, j, k);
    }
  }
}
```

Total operations:

n * n *n = n^3

Time: O(n³).

### **J. O(2ⁿ), Exponential time**

This occurs in some recursive algorithms where each call creates two more calls.

Example: naive recursive Fibonacci.

```
function fibonacci(n) {
  if (n <= 1) return n;

  return fibonacci(n - 1) + fibonacci(n - 2);
}
```

The function repeatedly recalculates the same Fibonacci values.

Time: O(2ⁿ) as a common upper-bound description.

### **K. O(n!), Factorial time**

This often appears when generating every possible arrangement of `n` distinct elements.

For example, the permutations of `[1, 2, 3]` are:

```
123
132
213
231
312
321
```

There are:

3!= 3 * 2 = 6

For `n` distinct elements, there are `n!` permutations.

A common algorithm that generates all permutations takes O(n × n!) time if it also copies or outputs each length-`n` permutation. The recursive search overhead alone is often described as O(n!).

## **Big O, Big Omega and Big Theta**

These three notations describe bounds on how an algorithm's resource usage grows.

**Big O: O**

Upper bound

Describes an asymptotic upper bound on growth.

Example: An algorithm with O(n²) time does not grow faster than a constant multiple of n² for sufficiently large inputs.

**Big Omega: Ω**

Lower bound

Describes an asymptotic lower bound on growth.

Example: Ω(n) means the growth is at least a constant multiple of n for sufficiently large inputs.

**Big Theta: Θ**

Tight bound

Describes an asymptotically tight bound. The growth is bounded both above and below by constant multiples of the same function.

Example: Θ(n) means the growth rate is linear.

### **Understand with one code example**

```
function search(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}
```

Assume the array has `n` elements.

| Case         | Situation                                                                 | Time |
| ------------ | ------------------------------------------------------------------------- | ---- |
| Best case    | Target is at the first position                                           | Θ(1) |
| Average case | Target is somewhere in the middle on average, assuming a uniform position | Θ(n) |
| Worst case   | Target is at the end or absent                                            | Θ(n) |

For this algorithm:

- Worst-case time: O(n).
- Best-case time: Ω(1).
- Worst-case growth is also Θ(n), because it takes linear time in the worst case.

**Important distinction:** O, Ω and Θ describe mathematical bounds. Best case, average case and worst case describe which input situation you are analysing. They are related, but they are not interchangeable.

For example, saying "Big O always means worst case" is an oversimplification. In interviews, people often ask for worst-case Big O, so state the case you are analysing.

## **Time complexity tricks for coding interviews**

### **Pattern 1: One loop**

```
for (let i = 0; i < n; i++) {
  // work
}
```

Answer: O(n).

### **Pattern 2: Two separate loops**

```
for (let i = 0; i < n; i++) {
  // work
}

for (let j = 0; j < n; j++) {
  // work
}
```

Answer:

O(n+n)=O(2n)=O(n)

Remember: Add sequential loops.

### **Pattern 3: Nested loops**

```
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    // work
  }
}
```

Answer: O(n²).

Remember: Multiply nested loops.

### **Pattern 4: Different input sizes**

```
for (let i = 0; i < n; i++) {
  // work
}

for (let j = 0; j < k; j++) {
  // work
}
```

Answer: O(n + k).

Do not assume `n` and `k` are equal.

### **Pattern 5: Nested loops with different sizes**

```
for (let i = 0; i < n; i++) {
  for (let j = 0; j < k; j++) {
    // work
  }
}
```

Answer: O(nk).

### **Pattern 6: Loop that doubles**

```
for (let i = 1; i < n; i *= 2) {
  // work
}
```

Answer: O(log n).

The values are:

```
1 → 2 → 4 → 8 → 16 → 32
```

### **Pattern 7: Loop that halves**

```
for (let i = n; i > 1; i = Math.floor(i / 2)) {
  // work
}
```

Answer: O(log n).

### **Pattern 8: Nested loops with a changing inner limit**

```
for (let i = 0; i < n; i++) {
  for (let j = 0; j < i; j++) {
    // work
  }
}
```

This is a common interview trap.

The inner loop does not run `n` times on every iteration.

It runs:

```
0 + 1 + 2 + 3 + ... + (n - 1)
```

Using the arithmetic series formula:

(n(n-1))/2

Remove constants and lower-order terms.

Answer: O(n²).

### **Pattern 9: A loop containing a logarithmic loop**

```
for (let i = 0; i < n; i++) {
  for (let j = 1; j < n; j *= 2) {
    // work
  }
}
```

- Outer loop: O(n).
- Inner loop: O(log n).

Multiply them:

O(n log n)

### **Pattern 10: A loop followed by a nested loop**

```
for (let i = 0; i < n; i++) {
  // work
}

for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    // work
  }
}
```

Total:

O(n+n^2)

Keep the dominant term.

Answer: O(n²).

## **Time and space complexity together**

Interviewers often ask for both. Practise stating them separately.

| Algorithm                      | Time              | Auxiliary space |
| ------------------------------ | ----------------- | --------------- |
| Access first array element     | O(1)              | O(1)            |
| Find maximum in an array       | O(n)              | O(1)            |
| Create a copy of an array      | O(n)              | O(n)            |
| Compare every pair in an array | O(n²)             | O(1)            |
| Binary search, iterative       | O(log n)          | O(1)            |
| Binary search, recursive       | O(log n)          | O(log n)        |
| Merge Sort on an array         | O(n log n)        | O(n)            |
| Naive recursive Fibonacci      | O(2ⁿ) upper bound | O(n)            |

The key lesson: An algorithm with good time complexity might still consume more memory. You need to evaluate both.

## **Simplification rules you must memorise**

These rules appear frequently in interview questions.

| Expression     | Simplified result | Reason                         |
| -------------- | ----------------- | ------------------------------ |
| O(5n)          | O(n)              | Ignore constants               |
| O(10n + 20)    | O(n)              | Keep dominant growth           |
| O(n² + n)      | O(n²)             | n² grows faster                |
| O(n³ + n² + n) | O(n³)             | Keep highest-order term        |
| O(n + n)       | O(n)              | Combine terms                  |
| O(n × n)       | O(n²)             | Multiply nested work           |
| O(n + k)       | O(n + k)          | Independent input sizes        |
| O(n × k)       | O(nk)             | Independent nested input sizes |

## **Big O revision sheet**

**Time complexity patterns**

| Code pattern                                | Complexity  |
| ------------------------------------------- | ----------- |
| Direct access                               | O(1)        |
| Loop through n elements                     | O(n)        |
| Repeatedly halve n                          | O(log n)    |
| Check divisors up to √n                     | O(√n)       |
| Divide and process all n elements per level | O(n log n)  |
| Two independent sequential loops            | O(n + k)    |
| Nested loops over n and k                   | O(nk)       |
| Two full nested n loops                     | O(n²)       |
| Three full nested n loops                   | O(n³)       |
| Two recursive branches                      | Often O(2ⁿ) |
| Generate all permutations                   | Often O(n!) |

**Asymptotic notation**

- O: Upper bound.
- Ω: Lower bound.
- Θ: Tight bound.

## **Big O practice**

### **Level 1: Basic**

**Question 1. Find the time complexity.**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    console.log(i);
  }
}
```

Answer: O(n).

Reason: The loop executes `n` times.

**Question 2. Find the time complexity.**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    console.log(i);
  }

  for (let j = 0; j < n; j++) {
    console.log(j);
  }
}
```

Answer: O(n).

Reason:

O(n+n)=O(2n)=O(n)

**Question 3. Find the time complexity.**

```
function example(n) {
  for (let i = 1; i < n; i *= 2) {
    console.log(i);
  }
}
```

Answer: O(log n).

Reason: The value doubles each time.

### **Level 2: Intermediate**

**Question 4. Find the time complexity.**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log(i, j);
    }
  }
}
```

Answer: O(n²).

Reason: `n` iterations multiplied by `n` iterations.

**Question 5. Find the time complexity.**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 1; j < n; j *= 2) {
      console.log(i, j);
    }
  }
}
```

Answer: O(n log n).

Reason:

- Outer loop: O(n).
- Inner loop: O(log n).
- Combined: O(n log n).

**Question 6. Find the time complexity.**

```
function example(arr1, arr2) {
  for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
  }

  for (let j = 0; j < arr2.length; j++) {
    console.log(arr2[j]);
  }
}
```

Answer: O(n + k).

Reason: The two arrays have independent sizes. The loops execute sequentially.

### **Level 3: Interview-style traps**

**Question 7. Find the time complexity.**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      console.log(i, j);
    }
  }
}
```

Answer: O(n²).

Reason:

The inner loop runs:

0+1+2+...+(n-1)

Using the sum formula:

(n(n-1))/2

After simplification, O(n²).

**Question 8. Find the time complexity.**

```
function example(n) {
  for (let i = 1; i < n; i *= 2) {
    for (let j = 0; j < n; j++) {
      console.log(i, j);
    }
  }
}
```

Answer: O(n log n).

Reason:

- Outer loop: O(log n).
- Inner loop: O(n).
- Combined: O(n log n).

**Question 9. Find the time complexity.**

```
function example(n) {
  for (let i = n; i > 0; i--) {
    for (let j = 1; j < n; j *= 2) {
      console.log(i, j);
    }
  }
}
```

Answer: O(n log n).

Reason: The outer loop runs `n` times. The inner loop runs log n times.

**Question 10. Find the time complexity.**

```
function example(n) {
  if (n <= 1) return;

  example(n / 2);
  example(n / 2);
}
```

Answer: O(n).

Reason: Each call creates two calls, but the input size halves. The recurrence is:

T(n)=2T(n/2)+O(1)

This produces O(n) total work.

## **Level 4: Space complexity**

| Code                       | Auxiliary space | Reason                   |
| -------------------------- | --------------- | ------------------------ |
| `let total = 0`            | O(1)            | Fixed variable           |
| `new Array(n)`             | O(n)            | Array grows with n       |
| `new Array(n * n)`         | O(n²)           | Stores n² elements       |
| Recursive call depth n     | O(n)            | n active calls           |
| Recursive call depth log n | O(log n)        | Logarithmic active calls |

## **Space complexity**

First, understand two terms.

**Input space:** Memory occupied by the input provided to the algorithm.

**Auxiliary space:** Additional memory used by the algorithm while processing the input.

In many coding interviews, when someone asks for space complexity, they expect auxiliary space. State your convention clearly.

### **Pattern 1: Constant auxiliary space, O(1)**

```
function sum(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}
```

Variables used:

- `total`
- `i`

The function uses a fixed number of additional variables.

Even if the array grows to one million elements, the number of extra variables stays the same.

Auxiliary space: O(1).

### **Pattern 2: Linear auxiliary space, O(n)**

```
function doubleValues(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * 2);
  }

  return result;
}
```

The new array grows with the input.

If the input contains 100 elements, the result contains 100 elements.

Auxiliary space: O(n).

### **Pattern 3: Two additional arrays, O(n + k)**

```
function createResults(n, k) {
  const first = new Array(n);
  const second = new Array(k);

  return [first, second];
}
```

The function creates:

- An array of size `n`.
- An array of size `k`.

Total auxiliary space: O(n + k).

### **Pattern 4: Two-dimensional array, O(n²)**

```
function createMatrix(n) {
  const matrix = [];

  for (let i = 0; i < n; i++) {
    matrix.push(new Array(n).fill(0));
  }

  return matrix;
}
```

The matrix contains `n × n` elements.

Auxiliary space: O(n²).

### **Pattern 5: Recursive call stack, O(n)**

```
function countDown(n) {
  if (n === 0) return;

  countDown(n - 1);
}
```

For `countDown(5)`, the function creates a chain of calls.

For input `n`, the maximum active call depth is proportional to `n`.

Auxiliary space: O(n).

### **Pattern 6: Recursive call stack, O(log n)**

```
function divide(n) {
  if (n <= 1) return;

  divide(Math.floor(n / 2));
}
```

Each call halves the input.

The maximum call depth is proportional to log n.

Auxiliary space: O(log n).

## **Time and space complexity together**

Interviewers often ask for both. Practise stating them separately.

| Algorithm                      | Time              | Auxiliary space |
| ------------------------------ | ----------------- | --------------- |
| Access first array element     | O(1)              | O(1)            |
| Find maximum in an array       | O(n)              | O(1)            |
| Create a copy of an array      | O(n)              | O(n)            |
| Compare every pair in an array | O(n²)             | O(1)            |
| Binary search, iterative       | O(log n)          | O(1)            |
| Binary search, recursive       | O(log n)          | O(log n)        |
| Merge Sort on an array         | O(n log n)        | O(n)            |
| Naive recursive Fibonacci      | O(2ⁿ) upper bound | O(n)            |

The key lesson: An algorithm with good time complexity might still consume more memory. You need to evaluate both.

# **How to calculate space complexity**

## **What exactly is space complexity?**

Space complexity measures how much memory an algorithm requires as its input size increases.

Consider this function:

```
function sum(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}
```

Suppose the array contains 5 elements.

The function uses:

- The input array.
- One variable called `total`.
- One loop variable called `i`.

Now suppose the array contains 10,000 elements.

The function still uses only two additional variables.

Its additional memory does not grow with the input size.

Therefore, its auxiliary space complexity is O(1).

## **Understand input space versus auxiliary space**

These are two important terms.

| Term            | Meaning                                                                  |
| --------------- | ------------------------------------------------------------------------ |
| Input space     | Memory occupied by the input provided to the algorithm                   |
| Auxiliary space | Extra memory used by the algorithm while processing the input            |
| Total space     | Input space plus auxiliary space, under the chosen accounting convention |

Consider:

```
function findMaximum(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}
```

Assume the input array has `n` elements.

- Input array: O(n).
- Extra variables: O(1).
- Auxiliary space: O(1).
- Total space: O(n), counting the input array.

Interview answer

If an interviewer asks for auxiliary space, answer O(1). If they ask for total space including the input, state O(n).

This distinction matters.

## **A step-by-step method to calculate space complexity**

Follow these five steps for every coding question.

1. **Identify the input size**

   Find the variable representing input size, usually `n`.
2. **Identify additional variables**

   Count variables and fixed-size objects. A fixed number of variables takes O(1) space.
3. **Look for additional data structures**

   Check whether the code creates arrays, objects, maps, sets, matrices or other collections.
4. **Check recursive function calls**

   Count the maximum number of simultaneously active function calls.
5. **Combine the memory requirements**

   Add the space used by independent allocations. Keep the dominant growth term.

Let's apply this method.

## **Space complexity examples**

### **Example A: O(1), Constant space**

```
function calculate(arr) {
  let total = 0;
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
    count++;
  }

  return total / count;
}
```

Analysis:

| Variable | Space |
| -------- | ----- |
| `total`  | O(1)  |
| `count`  | O(1)  |
| `i`      | O(1)  |

There are three variables. Their number does not increase with `n`.

O(1+1+1)=O(1)

Answer: O(1) auxiliary space.

Important: A loop does not automatically increase space complexity. It increases time complexity when it performs more iterations. The loop variables still occupy constant space.

### **Example B: O(n), Linear space**

```
function createArray(n) {
  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(i);
  }

  return result;
}
```

Analysis:

- `result` stores `n` elements.
- `i` occupies constant space.

O(n+1)=O(n)

Answer: O(n) auxiliary space.

### **Example C: O(n²), Quadratic space**

```
function createMatrix(n) {
  const matrix = [];

  for (let i = 0; i < n; i++) {
    matrix.push(new Array(n).fill(0));
  }

  return matrix;
}
```

Suppose `n = 3`.

The matrix contains:

```
0 0 0
0 0 0
0 0 0
```

Number of elements:

3 * 3=9

For general input size:

n * n=n^2

Answer: O(n²) auxiliary space.

### **Example D: O(n + k), Space with two input sizes**

```
function createCollections(n, k) {
  const first = new Array(n);
  const second = new Array(k);

  return [first, second];
}
```

Analysis:

- First array stores `n` elements.
- Second array stores `k` elements.

Total:

O(n+k)

Answer: O(n + k).

Do not convert this into O(n) unless the relationship between `n` and `k` allows it.

### **Example E: O(n²), But not because of nested loops**

```
function createPairs(arr) {
  const pairs = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      pairs.push([arr[i], arr[j]]);
    }
  }

  return pairs;
}
```

This is an important interview example.

The loops generate every unique pair.

For an array of 4 elements:

```
(1,2)
(1,3)
(1,4)
(2,3)
(2,4)
(3,4)
```

Number of pairs:

(n(n-1))/2

The function stores all those pairs.

Answer:

- Time: O(n²).
- Auxiliary space: O(n²).

Compare that with nested loops that only print the pairs. Those would use O(1) auxiliary space.

The difference is whether the algorithm stores the results.

## **5. How to calculate recursive space complexity**

This is especially important for coding interviews.

Remember our recursive function:

```
function countDown(n) {
  if (n === 0) return;

  countDown(n - 1);
}
```

Call:

```
countDown(4);
```

The calls look like this before returning:

**Call stack**

`countDown(0)`

Top of stack

`countDown(1)`

`countDown(2)`

`countDown(3)`

`countDown(4)`

Each active function call occupies stack memory.

There are approximately `n + 1` active calls.

Therefore:

- Time: O(n).
- Auxiliary space: O(n).

Now compare this function:

```
function divide(n) {
  if (n <= 1) return;

  divide(Math.floor(n / 2));
}
```

For `n = 16`:

```
16 → 8 → 4 → 2 → 1
```

The maximum number of active calls grows logarithmically.

- Time: O(log n).
- Auxiliary space: O(log n).

### **Important distinction**

Consider two ways to calculate factorial.

Recursive:

```
function factorial(n) {
  if (n <= 1) return 1;

  return n * factorial(n - 1);
}
```

Iterative:

```
function factorial(n) {
  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}
```

| Approach  | Time | Auxiliary space |
| --------- | ---- | --------------- |
| Recursive | O(n) | O(n)            |
| Iterative | O(n) | O(1)            |

Both take linear time. But recursion uses additional call stack memory.

# **Big O, Big Omega and Big Theta**

Now let's understand what these three mathematical notations really mean.

## **Why do we need three notations?**

Suppose an algorithm processes an array of `n` elements.

Depending on the input, it might:

- Finish after checking one element.
- Check several elements.
- Check every element.

We need a way to describe the upper, lower and tight growth bounds.

That is where these notations come in.

# **O(g(n))**

**Big O, Upper bound**

The algorithm's growth does not exceed a constant multiple of `g(n)` for sufficiently large input sizes.

# **Ω(g(n))**

**Big Omega, Lower bound**

The algorithm's growth is at least a constant multiple of `g(n)` for sufficiently large input sizes.

# **Θ(g(n))**

**Big Theta, Tight bound**

The algorithm's growth is bounded both above and below by constant multiples of `g(n)`.

## **Understand using a mathematical example**

Suppose an algorithm performs this many operations:

f(n)=3n^2+5n+2

For large values of `n`, the `n²` term dominates.

So its tight growth rate is:

Theta(n^2)

It also belongs to these bounds:

- O(n²), because n² is an upper bound.
- Ω(n²), because n² is a lower bound.
- Θ(n²), because both bounds match.

It is also true that this function is O(n³) and Ω(n). Those are valid but less tight bounds.

This is why Θ is useful. It gives the tightest growth category when the upper and lower bounds match.

## **Understand using a real coding example**

Consider linear search.

```
function search(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}
```

Assume the array has `n` elements.

### **Best case**

The target is the first element.

```
const arr = [10, 20, 30, 40, 50];
search(arr, 10);
```

Only one comparison is needed.

Time:

Theta(1)

### **Worst case**

The target is the last element or is absent.

```
search(arr, 50);
```

or

```
search(arr, 100);
```

The algorithm checks all `n` elements.

Time:

Theta(n)

### **Average case**

Assume the target is equally likely to be at any position in the array.

On average, the algorithm checks approximately half the elements.

(n+1)/2

Ignoring constants, the average-case time is:

Theta(n)

### **Summary**

| Case    | Comparisons       | Tight complexity |
| ------- | ----------------- | ---------------- |
| Best    | 1                 | Θ(1)             |
| Average | Approximately n/2 | Θ(n)             |
| Worst   | n                 | Θ(n)             |

This example is important because it connects the three notations to actual algorithm behaviour.

## **Are Big O and worst case the same?**

No. This is a common interview misunderstanding.

There are two separate ideas:

| Idea         | What it describes                              |
| ------------ | ---------------------------------------------- |
| Best case    | The most favourable input                      |
| Average case | Expected behaviour under an input distribution |
| Worst case   | The least favourable input                     |
| Big O        | An asymptotic upper bound                      |
| Big Omega    | An asymptotic lower bound                      |
| Big Theta    | An asymptotically tight bound                  |

You can apply Big O, Ω or Θ to a best-case, average-case or worst-case function.

For example:

- Linear search best-case time: Θ(1).
- Linear search worst-case time: Θ(n).

In interviews, when someone asks "What is the Big O?", they often expect worst-case time complexity. But you should identify the case instead of assuming the notation itself means worst case.

## **One more example to test the distinction**

```
function findNumber(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return true;
    }
  }

  return false;
}
```

Suppose `n = 100`.

- If the first element matches, one comparison.
- If the last element matches, 100 comparisons.
- If the target is missing, 100 comparisons.

Now answer these:

| Question               | Answer |
| ---------------------- | ------ |
| Best-case tight bound  | Θ(1)   |
| Worst-case tight bound | Θ(n)   |
| Worst-case upper bound | O(n)   |
| Worst-case lower bound | Ω(n)   |

Notice that the worst-case function is Θ(n), because it grows linearly from both sides.

# **Interview rules to remember**

| If you see...                            | Think about...          |
| ---------------------------------------- | ----------------------- |
| Fixed number of variables                | O(1) auxiliary space    |
| New array containing n elements          | O(n) auxiliary space    |
| Matrix with n rows and n columns         | O(n²) auxiliary space   |
| Recursive calls decreasing by 1          | O(n) stack space        |
| Recursive calls halving the input        | O(log n) stack space    |
| Algorithm always scans all n elements    | Θ(n) time               |
| Algorithm might stop after first element | Best case might be Θ(1) |
| Upper growth bound                       | Big O                   |
| Lower growth bound                       | Big Omega               |
| Matching upper and lower bounds          | Big Theta               |

# **Check your understanding**

**Space and asymptotic notation test**

**1. A function creates a new array containing n elements. What is its auxiliary space complexity?**

O(1)

O(log n)

O(n)

O(n²)

**2. A function uses three variables and one loop. The loop runs n times. What is its auxiliary space complexity?**

O(1)

O(n)

O(n²)

O(log n)

**3. A recursive function calls itself with n - 1 until it reaches zero. What is its maximum call-stack space?**

O(1)

O(log n)

O(n)

O(n²)

**4. For f(n) = 4n² + 3n + 10, what is its tight asymptotic bound?**

O(n)

Θ(n²)

Ω(n³)

Θ(n)

**5. What does Big Omega describe?**

An upper bound

A lower bound

A tight bound only

Exact execution time

**6. An algorithm's worst-case running time is 7n + 4. Which is its tight bound?**

Θ(1)

Θ(log n)

Θ(n)

Θ(n²)

**7. Two separate arrays have sizes n and k. The algorithm creates a copy of each. What is auxiliary space?**

O(nk)

O(n + k)

O(n²)

O(1)


## **Answers to the previous assessment**

| Question | Correct answer | Explanation                                                   |
| -------- | -------------- | ------------------------------------------------------------- |
| 1        | O(n)           | A new array stores n elements.                                |
| 2        | O(1)           | Three fixed variables use constant extra memory.              |
| 3        | O(n)           | Recursive calls decrease by one, creating linear stack depth. |
| 4        | Θ(n²)          | The n² term dominates.                                        |
| 5        | Ω              | Big Omega describes an asymptotic lower bound.                |
| 6        | Θ(n)           | The function grows linearly.                                  |
| 7        | O(n + k)       | Two arrays store n and k elements.                            |

## **Big O vs Big Omega vs Big Theta**

Let's use one mathematical function:

f(n)=5n^2+3n+10

Its complexity is:

| Notation | Result | Why         |
| -------- | ------ | ----------- |
| O        | O(n²)  | Upper bound |
| Ω        | Ω(n²)  | Lower bound |
| Θ        | Θ(n²)  | Tight bound |

Remember:

- O gives an upper bound.
- Ω gives a lower bound.
- Θ gives a tight bound.

A tight bound means both the upper and lower bounds have the same growth rate.

## **Big O, Omega and Theta practice**

These are additional problems specifically for these three notations.

### **Mathematical expressions**

**Question 1**

f(n)=4n+10

Find:

- Big O
- Big Omega
- Big Theta

Answer:

- O(n)
- Ω(n)
- Θ(n)

Reason: The linear term dominates.

**Question 2**

f(n)=3n^2+5n+7

Answer:

- O(n²)
- Ω(n²)
- Θ(n²)

Reason: The quadratic term dominates.

**Question 3**

f(n)=8n^3+4n^2+2n+1

Answer:

- O(n³)
- Ω(n³)
- Θ(n³)

Reason: The cubic term dominates.

**Question 4**

f(n)=6\log n+20

Answer:

- O(log n)
- Ω(log n)
- Θ(log n)

Reason: The logarithmic term dominates the constant.

### **Code-based questions**

**Question 5. Linear search**

```
function search(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return true;
    }
  }

  return false;
}
```

Find the best-case and worst-case tight complexities.

Answer:

| Case  | Complexity | Explanation                               |
| ----- | ---------- | ----------------------------------------- |
| Best  | Θ(1)       | First element matches.                    |
| Worst | Θ(n)       | Last element matches or target is absent. |

For the worst-case function, O(n) and Ω(n) are both valid bounds, so Θ(n) is the tight bound.

**Question 6. Binary search**

```
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
```

Answer:

| Case  | Complexity |
| ----- | ---------- |
| Best  | Θ(1)       |
| Worst | Θ(log n)   |

The search space gets divided in half each time.

**Question 7. Nested loops**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log(i, j);
    }
  }
}
```

Answer:

- Best: Θ(n²).
- Worst: Θ(n²).
- Upper bound: O(n²).
- Lower bound: Ω(n²).

Both loops always run their full iterations.

### **Understand valid bounds versus tight bounds**

This is where many candidates get confused.

Consider:

f(n)=5n^2+3n+10

All these statements are mathematically valid:

- O(n²)
- O(n³)
- O(n⁴)
- Ω(n²)
- Ω(n)
- Ω(1)
- Θ(n²)

But these are not tight:

- O(n³) is a valid but loose upper bound.
- Ω(n) is a valid but loose lower bound.

Θ(n²) gives the tight growth rate.

**Question 8**

For:

f(n)=7n+12

Which of these are valid?

1. O(n)
2. O(n²)
3. Ω(n)
4. Ω(1)
5. Θ(n²)
6. Θ(n)

Answer:

| Statement | Valid? | Explanation                     |
| --------- | ------ | ------------------------------- |
| O(n)      | Yes    | Tight upper bound               |
| O(n²)     | Yes    | Loose upper bound               |
| Ω(n)      | Yes    | Tight lower bound               |
| Ω(1)      | Yes    | Loose lower bound               |
| Θ(n²)     | No     | Growth is linear, not quadratic |
| Θ(n)      | Yes    | Tight bound                     |

## **More challenging questions**

**O, Ω and Θ assessment**

**1. f(n) = 9n⁴ + 3n² + 100. What is its tight bound?**

Θ(n²)

Θ(n³)

Θ(n⁴)

Θ(n⁵)

**2. A function always executes a loop exactly n times. What is its tight time complexity?**

Θ(1)

Θ(log n)

Θ(n)

Θ(n²)

**3. A search algorithm checks the first element and returns immediately if it matches. What is its best-case tight bound?**

Θ(1)

Θ(log n)

Θ(n)

Θ(n²)

**4. Which is a valid upper bound for f(n) = 3n² + 2n?**

O(n)

O(n²)

O(log n)

O(1)

**5. Which notation expresses matching upper and lower bounds?**

O

Ω

Θ

None

**6. A loop runs from 1 to n, and its body always executes. What is the lower bound of its running time?**

Ω(1) only

Ω(log n) only

Ω(n)

Ω(n²)

**7. For f(n) = 4n³ + n, which statement is false?**

O(n³)

Ω(n³)

Θ(n³)

Θ(n²)

## **Answers to the 7-question assessment**

## 1. $f(n) = 9n^4 + 3n^2 + 100$. What is its tight bound?

* Answer: $\Theta(n^4)$
* Reason: To find the tight bound ($\Theta$), keep only the highest-order term ($9n^4$) and drop its constant coefficient ($9$), as $n^4$ dominates the growth rate for large values of $n$.

## 2. A function always executes a loop exactly $n$ times. What is its tight time complexity?

* Answer: $\Theta(n)$
* Reason: Because the loop always runs $n$ times regardless of the input, its upper bound ($O(n)$) and lower bound ($\Omega(n)$) are identical, giving a tight bound of $\Theta(n)$.

## 3. A search algorithm checks the first element and returns immediately if it matches. What is its best-case tight bound?

* Answer: $\Theta(1)$
* Reason: In the best-case scenario, the target is at the very first position. The algorithm performs a constant number of operations independent of the input size $n$.

## 4. Which is a valid upper bound for $f(n) = 3n^2 + 2n$?

* Answer: $O(n^2)$
* Reason: Big-O ($O$) represents an asymptotic upper bound. Since the dominant term of $f(n)$ is $n^2$, $f(n)$ grows no faster than $n^2$ for sufficiently large $n$.

## 5. Which notation expresses matching upper and lower bounds?

* Answer: $\Theta$
* Reason: Big-Theta ($\Theta$) defines a tight bound, meaning a function is bounded both from above ($O$) and from below ($\Omega$) by the same growth rate.

## 6. A loop runs from $1$ to $n$, and its body always executes. What is the lower bound of its running time?

* Answer: $\Omega(n)$
* Reason: Because the loop is guaranteed to complete all $n$ iterations, it takes at least linear time to finish, establishing an asymptotic lower bound of $\Omega(n)$.

## 7. For $f(n) = 4n^3 + n$, which statement is false?

* Answer: $\Theta(n^2)$
* Reason: The highest-order term is $4n^3$, so the function's true tight bound is $\Theta(n^3)$ (which also makes $O(n^3)$ and $\Omega(n^3)$ true). Saying it is $\Theta(n^2)$ is false because $n^3$ grows strictly faster than $n^2$.

## **Big O, Omega and Theta questions**

### **Question 1**

f(n)=4n+10

Answer:

- O(n)
- Ω(n)
- Θ(n)

Reason: The linear term dominates as `n` grows.

### **Question 2**

f(n)=3n^2+5n+7

Answer:

- O(n²)
- Ω(n²)
- Θ(n²)

Reason: The quadratic term dominates the remaining terms.

### **Question 3**

f(n)=8n^3+4n^2+2n+1

Answer:

- O(n³)
- Ω(n³)
- Θ(n³)

Reason: The cubic term dominates.

### **Question 4**

f(n)=6 log n+20

Answer:

- O(log n)
- Ω(log n)
- Θ(log n)

Reason: The logarithmic term dominates the constant as `n` grows.

### **Question 5: Linear search**

You search for a value in an array of `n` elements.

Best case:

- The value is at the first position.
- One comparison.
- Θ(1).

Worst case:

- The value is at the last position or absent.
- Up to `n` comparisons.
- Θ(n).

Average case:

- Assuming the target is equally likely to be at any position, the expected number of comparisons grows proportionally to `n`.
- Θ(n).

### **Question 6: Binary search**

You search for a value in a sorted array.

Best case:

- The middle element is the target.
- Θ(1).

Worst case:

- The search space is repeatedly divided by two.
- Θ(log n).

Average case:

\- Θ(log n), under the usual assumption of a target position distributed across the array.

### **Question 7: Nested loops**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            console.log(i, j);
        }
    }
}
```

Answer:

- Best case: Θ(n²)
- Worst case: Θ(n²)
- Overall: Θ(n²)

Reason: Neither loop exits early. Both execute all their iterations.

### **Question 8: Valid and invalid bounds**

Given:

f(n)=7n+12

Check each statement.

| Bound | Valid? | Reason                  |
| ----- | ------ | ----------------------- |
| O(n)  | Yes    | Linear upper bound      |
| O(n²) | Yes    | Loose upper bound       |
| Ω(n)  | Yes    | Linear lower bound      |
| Ω(1)  | Yes    | Constant lower bound    |
| Θ(n²) | No     | Function grows linearly |
| Θ(n)  | Yes    | Tight linear bound      |

Important: A function can have several valid Big O and Omega bounds. Theta identifies its tight asymptotic growth.

## **Space complexity practice answers**

### **Question 1: Fixed variables**

```
function calculate(n) {
    let sum = 0;
    let count = 0;
    let result = 1;

    return sum + count + result + n;
}
```

Answer: O(1) auxiliary space.

Reason: Only a fixed number of variables are created.

### **Question 2: New array**

```
function copyArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i]);
    }

    return result;
}
```

Answer: O(n) auxiliary space.

Reason: The new array stores `n` elements.

### **Question 3: Nested loops without storage**

```
function printPairs(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            console.log(i, j);
        }
    }
}
```

Answer:

- Time: Θ(n²)
- Auxiliary space: O(1)

Reason: The loops take quadratic time, but they create no data structure that grows with `n`.

### **Question 4: Matrix**

```
function createMatrix(n) {
    let matrix = [];

    for (let i = 0; i < n; i++) {
        let row = [];

        for (let j = 0; j < n; j++) {
            row.push(0);
        }

        matrix.push(row);
    }

    return matrix;
}
```

Answer:

- Time: Θ(n²)
- Auxiliary space: O(n²)

Reason: The matrix contains `n × n` elements.

### **Question 5: Two arrays**

```
function combine(n, k) {
    let first = new Array(n);
    let second = new Array(k);

    return [first, second];
}
```

Answer: O(n + k) auxiliary space.

Reason: The first array uses `n` spaces and the second uses `k` spaces.

### **Question 6: Recursive countdown**

```
function countdown(n) {
    if (n <= 0) {
        return;
    }

    countdown(n - 1);
}
```

Answer:

- Time: Θ(n)
- Auxiliary space: O(n)

Reason: The function makes `n` recursive calls. Each call occupies a stack frame until the recursion reaches the base case.

### **Question 7: Recursive binary search**

Answer:

- Time: O(log n) worst case.
- Auxiliary space: O(log n) for a recursive implementation.

Reason: Each recursive call reduces the search space by half. The maximum recursion depth grows logarithmically.

## **Important rules to remember**

| Concept         | Meaning                               |
| --------------- | ------------------------------------- |
| O(1)            | Constant growth                       |
| O(log n)        | Logarithmic growth                    |
| O(n)            | Linear growth                         |
| O(n log n)      | Linearithmic growth                   |
| O(n²)           | Quadratic growth                      |
| O(2ⁿ)           | Exponential growth                    |
| O(n!)           | Factorial growth                      |
| Big O           | Upper bound                           |
| Omega (Ω)       | Lower bound                           |
| Theta (Θ)       | Tight bound                           |
| Auxiliary space | Extra memory used by the algorithm    |
| Input space     | Memory occupied by the input          |
| Recursion stack | Memory used by active recursive calls |

## **The calculation method you should follow**

For every coding problem, use this sequence:

1. Identify the input size. Is it `n`, `m`, `n × m`, or something else?
2. Count how many times each loop executes.
3. Add the costs of sequential operations.
4. Multiply the costs of nested loops when their iteration counts are independent.
5. Check whether loops stop early or divide the input.
6. Identify every new array, object, map, set, or other data structure.
7. Count recursive calls and maximum recursion depth.
8. Separate auxiliary space from returned output space.
9. Find the tight growth rate using Θ.
10. State the required upper or lower bound using O or Ω.

# **Time and space complexity, practical calculations**

## **First understand the difference**

Consider this function:

```
function doubleArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i] * 2);
    }

    return result;
}
```

Assume the input array contains `n` elements.

Time complexity:

- The loop executes `n` times.
- Each iteration performs constant-time work.
- Total work grows proportionally to `n`.
- Time complexity: Θ(n).

Space complexity:

- `result` stores `n` elements.
- The loop variables use constant space.
- The new array dominates memory usage.
- Auxiliary space: O(n).

Notice the difference:

| Complexity      | Answer | Why                   |
| --------------- | ------ | --------------------- |
| Time            | Θ(n)   | Visits every element  |
| Auxiliary space | O(n)   | Creates another array |

A function might take O(n) time but O(1) extra space. Time and space must be calculated separately.

## **In-place algorithms**

An in-place algorithm modifies the original input instead of creating another data structure proportional to its size.

Example:

```
function doubleArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i] * 2;
    }

    return arr;
}
```

Assume `n` elements.

Time complexity:

- One loop.
- `n` iterations.
- Θ(n).

Auxiliary space:

- Only the loop variable `i` is added.
- No new array is created.
- O(1).

Key interview point

Both functions take Θ(n) time, but their auxiliary space differs.

- First function: O(n) space.
- Second function: O(1) space.

Do not assume an array operation always needs O(n) extra space. Check whether it creates a new array or modifies the existing one.

## **Nested loops with different limits**

Consider this code:

```
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            console.log(i, j);
        }
    }
}
```

Many beginners see two loops and immediately answer O(n²). The answer happens to be right, but you should know how to calculate it.

Let's count the iterations.

| Outer loop `i` | Inner loop iterations |
| -------------- | --------------------- |
| 0              | 0                     |
| 1              | 1                     |
| 2              | 2                     |
| 3              | 3                     |
| 4              | 4                     |
| ...            | ...                   |
| n-1            | n-1                   |

Total iterations:

0+1+2+...+(n-1)

Using the sum formula:

n(n-1)/2

Expand:

(n^2-n)/2

Ignore constants and lower-order terms:

Theta(n^2)

Space complexity:

- Only `i` and `j` are used.
- No additional data structure grows with `n`.

Answer: O(1) auxiliary space.

**Trick:** When the inner loop runs up to `i`, count the total iterations using a summation. Do not multiply the maximum iteration counts blindly.

## **A logarithmic loop inside a linear loop**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        let j = 1;

        while (j < n) {
            j = j * 2;
        }
    }
}
```

Let's calculate it.

Outer loop:

- Executes `n` times.
- Complexity: Θ(n).

Inner loop:

- Starts at 1.
- Then 2, 4, 8, 16, 32...
- Doubles every iteration.

Suppose `n = 16`.

The values of `j` are:

`1 → 2 → 4 → 8 → 16`

It takes approximately log_2 n iterations.

Inner complexity: Θ(log n).

Total complexity:

n * log n

Answer

- Time: Θ(n log n).
- Auxiliary space: O(1).

**Trick:** An outer loop running `n` times and an inner loop doubling or halving its variable usually gives O(n log n).

## **Two independent input sizes**

```
function compareArrays(arr1, arr2) {
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            console.log(arr1[i], arr2[j]);
        }
    }
}
```

Let:

- First array size = `n`.
- Second array size = `k`.

Outer loop: `n` iterations.

Inner loop: `k` iterations.

Total:

n * k = nk

Answer:

- Time: Θ(nk).
- Auxiliary space: O(1).

Do not write O(n²) unless you know both input sizes are equal or have an appropriate relationship.

## **Recursion and space complexity**

Consider:

```
function factorial(n) {
    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
```

Let's trace `factorial(4)`.

## **Recursive calls**

1. `factorial(4)`

   Waits for factorial(3)
2. `factorial(3)`

   Waits for factorial(2)
3. `factorial(2)`

   Waits for factorial(1)
4. `factorial(1)`

   Returns 1, the base case

**Return sequence**

- factorial(1) = 1
- factorial(2) = 2 × 1 = 2
- factorial(3) = 3 × 2 = 6
- factorial(4) = 4 × 6 = 24

Time complexity:

- There are `n` recursive calls.
- Each call performs constant work.
- Θ(n).

Space complexity:

- Each active call occupies a stack frame.
- Maximum active calls: `n`.
- O(n) auxiliary space.

Compare it with the iterative version:

```
function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}
```

- Time: Θ(n).
- Auxiliary space: O(1).

Both calculate factorial. Their time complexity is the same, but their auxiliary space differs.

# **Practice questions**

Try these five problems. For each one, calculate:

1. Time complexity.
2. Auxiliary space complexity.
3. The reason for your answer.

**Question 1**

function test(n) {\
&#x20;   for (let i = 1; i <= n; i++) {\
&#x20;       console.log(i);\
&#x20;   }\
}

**Question 2**

function test(n) {\
&#x20;   let arr = [];\
&#x20;   for (let i = 0; i < n; i++) {\
&#x20;       arr.push(i);\
&#x20;   }\
&#x20;   return arr;\
}

**Question 3**

function test(n) {\
&#x20;   for (let i = 1; i < n; i \*= 2) {\
&#x20;       console.log(i);\
&#x20;   }\
}

**Question 4**

function test(n) {\
&#x20;   for (let i = 0; i < n; i++) {\
&#x20;       for (let j = 0; j < n; j++) {\
&#x20;           for (let k = 0; k < 5; k++) {\
&#x20;               console.log(i, j, k);\
&#x20;           }\
&#x20;       }\
&#x20;   }\
}

**Question 5**

function test(n) {\
&#x20;   if (n <= 1) return;\
&#x20;   test(Math.floor(n / 2));\
}

# **Practice questions Answers**

## **Question 1: Single loop**

```
function test(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}
```

Time complexity: Θ(n)

Reason:

- The loop starts at 1.
- It runs until `i` reaches `n`.
- Total iterations = `n`.
- Each iteration performs constant-time work.

Auxiliary space: O(1)

Reason:

- Only the variable `i` is used.
- No additional data structure is created.

## **Question 2: Creating an array**

```
function test(n) {
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr.push(i);
    }

    return arr;
}
```

Time complexity: Θ(n)

Reason:

- The loop executes `n` times.
- Each `push` takes amortized O(1) time.
- Total time grows linearly.

Auxiliary space: O(n)

Reason:

- The new array stores `n` elements.
- Its memory grows with the input size.

Note: The returned array is output space. If an interviewer asks for auxiliary space excluding output, the answer is O(1). If they count the newly allocated result as extra memory, it is O(n). State your convention.

## **Question 3: Doubling loop**

```
function test(n) {
    for (let i = 1; i < n; i *= 2) {
        console.log(i);
    }
}
```

Time complexity: Θ(log n)

Reason:

For `n = 16`, the values are:

`1 → 2 → 4 → 8`

The variable doubles every iteration.

After `k` iterations:

i=2^k

The loop stops when:

2^k >= n

Therefore:

k ~= log_2 n

Auxiliary space: O(1)

Reason:

- Only the variable `i` is used.
- No additional data structure is created.

## **Question 4: Three nested loops**

```
function test(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            for (let k = 0; k < 5; k++) {
                console.log(i, j, k);
            }
        }
    }
}
```

Time complexity: Θ(n²)

Reason:

- First loop: `n` iterations.
- Second loop: `n` iterations for each outer iteration.
- Third loop: exactly 5 iterations.

Total operations:

n * n * 5 = 5n^2

Ignore the constant 5.

Theta(n^2)

Auxiliary space: O(1)

Reason:

- Only three loop variables are used.
- No additional data structure grows with `n`.

Important interview trick: Three nested loops do not automatically mean O(n³). Check the iteration count of each loop. A fixed loop contributes O(1).

## **Question 5: Recursive halving**

```
function test(n) {
    if (n <= 1) return;

    test(Math.floor(n / 2));
}
```

Time complexity: Θ(log n)

Reason:

Suppose `n = 16`.

The recursive calls are:

`16 → 8 → 4 → 2 → 1`

Each call halves the input.

After `k` calls:

n/(2^k)=1

Therefore:

2^k=n

k=log_2 n

So the number of recursive calls grows logarithmically.

Auxiliary space: O(log n)

Reason:

- Each recursive call occupies a stack frame.
- The calls remain active until the base case returns.
- Maximum recursion depth is proportional to log n.

## **Final answer table**

| Question              | Time complexity | Auxiliary space              |
| --------------------- | --------------- | ---------------------------- |
| 1. Single loop        | Θ(n)            | O(1)                         |
| 2. New array          | Θ(n)            | O(n), excluding output: O(1) |
| 3. Doubling loop      | Θ(log n)        | O(1)                         |
| 4. Three nested loops | Θ(n²)           | O(1)                         |
| 5. Recursive halving  | Θ(log n)        | O(log n)                     |

## **Five rules to remember**

1. A loop running `n` times usually takes Θ(n).
2. A loop doubling or halving its variable usually takes Θ(log n).
3. Nested independent loops multiply their iteration counts.
4. A fixed number of variables uses O(1) auxiliary space.
5. Recursive space depends on maximum active recursion depth, not simply the total number of calls.

# **Understanding input cases**

An algorithm's execution time often depends on the input, not only its size.

Consider searching for a number in an array.

```
function search(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}
```

Assume the array contains `n` elements.

## **Best-case complexity**

The target is at the first position.

Example:

```
arr = [10, 20, 30, 40, 50];
target = 10;
```

The algorithm finds the target immediately.

- Comparisons: 1
- Time complexity: Θ(1)

Best case means the minimum work for an input of size `n`.

## **Worst-case complexity**

The target is at the last position or does not exist.

Example:

```
arr = [10, 20, 30, 40, 50];
target = 50;
```

The algorithm checks every element.

- Comparisons: `n`
- Time complexity: Θ(n)

Worst case means the maximum work for an input of size `n`.

## **Average-case complexity**

Assume the target is equally likely to appear at any position.

For an array of five elements:

| Target position | Comparisons |
| --------------- | ----------- |
| First           | 1           |
| Second          | 2           |
| Third           | 3           |
| Fourth          | 4           |
| Fifth           | 5           |

Average comparisons:

(1+2+3+4+5)/5=3

For `n` elements:

(1+2+...+n)/n = (n+1)/2

Therefore, average-case complexity is Θ(n).

Average case depends on the assumed probability distribution of inputs. It is not always the midpoint between best and worst.

## **Compare all three**

| Case    | Work                          | Complexity |
| ------- | ----------------------------- | ---------- |
| Best    | 1 comparison                  | Θ(1)       |
| Average | Approximately n/2 comparisons | Θ(n)       |
| Worst   | n comparisons                 | Θ(n)       |

Important: Best, average and worst describe different input situations. Big O, Omega and Theta describe mathematical bounds on a function.

For example, the worst-case linear search function is Θ(n). It is also O(n) and Ω(n).

## **Another example: Finding a pair**

```
function hasPair(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return true;
            }
        }
    }

    return false;
}
```

Assume `n` elements.

Best case:

- The first pair matches.
- Θ(1).

Worst case:

- No pair matches.
- The algorithm checks every possible pair.
- Number of pairs:

(n *(n-1))/2

Θ(n²).

Average case:

- Under typical assumptions where a matching pair is not guaranteed to appear early, the algorithm examines a number of pairs proportional to n².
- Θ(n²).

Auxiliary space: O(1).

## **Practice questions**

Try calculating the best-case and worst-case time complexity for each snippet.

**Question A**

function find(arr, target) {\
&#x20;   for (let i = 0; i < arr.length; i++) {\
&#x20;       if (arr[i] === target) return true;\
&#x20;   }\
&#x20;   return false;\
}

When does the function return immediately? When does it inspect every element?

**Question B**

function check(arr) {\
&#x20;   for (let i = 0; i < arr.length; i++) {\
&#x20;       if (arr[i] < 0) return true;\
&#x20;   }\
&#x20;   return false;\
}

Compare an array whose first element is negative with one containing no negative elements.

**Question C**

function hasZero(arr) {\
&#x20;   for (let i = 0; i < arr.length; i++) {\
&#x20;       for (let j = 0; j < arr.length; j++) {\
&#x20;           if (arr[i] + arr[j] === 0) return true;\
&#x20;       }\
&#x20;   }\
&#x20;   return false;\
}

## **Practice questions answers**

## **Question A: Linear search**

```
function find(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return true;
    }
    return false;
}
```

Best case: Θ(1)

- The target is at the first position.
- Only one comparison is required.

Worst case: Θ(n)

- The target is at the last position or is absent.
- The algorithm checks all `n` elements.

Average case: Θ(n), assuming the target is equally likely to be at any position.

Auxiliary space: O(1).

## **Question B: Finding a negative number**

```
function check(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) return true;
    }
    return false;
}
```

Best case: Θ(1)

Example:

```
arr = [-5, 10, 20, 30];
```

The first element is negative. The function returns immediately.

Worst case: Θ(n)

Example:

```
arr = [5, 10, 20, 30];
```

There are no negative numbers. The function checks every element.

Average case: Θ(n), under the assumption that negative values are distributed across positions with a fixed, nonzero probability of appearing.

Auxiliary space: O(1).

## **Question C: Finding a pair whose sum is zero**

```
function hasZero(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] + arr[j] === 0) return true;
        }
    }
    return false;
}
```

Best case: Θ(1)

Example:

```
arr = [0, 5, 10];
```

The first pair is `0 + 0`, so the function returns immediately.

Worst case: Θ(n²)

Example:

```
arr = [2, 4, 6, 8];
```

No pair sums to zero.

- Outer loop: `n` iterations.
- Inner loop: `n` iterations.
- Total comparisons: `n × n = n²`.

Average case: Θ(n²) under typical assumptions where a matching pair is absent or not found early.

Auxiliary space: O(1).

## **Summary**

| Question           | Best case | Average case | Worst case | Auxiliary space |
| ------------------ | --------- | ------------ | ---------- | --------------- |
| A. Linear search   | Θ(1)      | Θ(n)         | Θ(n)       | O(1)            |
| B. Negative search | Θ(1)      | Θ(n)\*       | Θ(n)       | O(1)            |
| C. Zero-sum pair   | Θ(1)      | Θ(n²)\*      | Θ(n²)      | O(1)            |

Average-case results depend on the input distribution and assumptions stated above.

## **Important interview distinction**

Remember these three terms:

- Best case: Minimum operations for an input of size `n`.
- Average case: Expected operations under a specified input distribution.
- Worst case: Maximum operations for an input of size `n`.

# **Complexity with conditions and early exits**

## **Conditional statements**

Consider:

```
function example(n) {
    if (n > 0) {
        for (let i = 0; i < n; i++) {
            console.log(i);
        }
    } else {
        console.log("Invalid");
    }
}
```

How do we calculate the time complexity?

There are two paths.

Path 1: `n > 0`

- The loop executes `n` times.
- Time: Θ(n).

Path 2: `n <= 0`

- Only one print statement executes.
- Time: Θ(1).

Overall worst-case time complexity: O(n).

Best-case time complexity: Θ(1), if the input permits the second branch.

Important rule:

When an algorithm has alternative branches, calculate each branch separately. For worst-case complexity, consider the branch that takes the most time.

## **Sequential loops versus alternative branches**

Example A:

```
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n; j++) {
        console.log(j);
    }
}
```

These loops execute one after another.

n+n=2n

Time complexity: Θ(n).

Example B:

```
function example(n) {
    if (n > 10) {
        for (let i = 0; i < n; i++) {
            console.log(i);
        }
    } else {
        for (let j = 0; j < n * n; j++) {
            console.log(j);
        }
    }
}
```

Only one branch executes.

- First branch: Θ(n).
- Second branch: Θ(n²).
- Worst-case: Θ(n²).

Do not add the branches. They are alternatives.

## **Early termination inside a loop**

```
function findNumber(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return true;
        }
    }

    return false;
}
```

The loop might stop before visiting every element.

| Situation              | Iterations | Time |
| ---------------------- | ---------- | ---- |
| First element matches  | 1          | Θ(1) |
| Middle element matches | About n/2  | Θ(n) |
| Last element matches   | n          | Θ(n) |
| Target absent          | n          | Θ(n) |

The middle position still gives Θ(n), because asymptotic analysis ignores constant factors.

## **Early exit with a nested loop**

```
function findPair(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j] && i !== j) {
                return true;
            }
        }
    }

    return false;
}
```

Best case:

- A matching pair is found almost immediately.
- Θ(1).

Worst case:

- No matching pair exists.
- Both loops complete.
- Θ(n²).

Auxiliary space: O(1).

## **Different branches with different complexities**

```
function process(n) {
    if (n % 2 === 0) {
        for (let i = 0; i < n; i++) {
            console.log(i);
        }
    } else {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                console.log(i, j);
            }
        }
    }
}
```

There are two possibilities.

Even `n`:

- One loop.
- Θ(n).

Odd `n`:

- Two nested loops.
- Θ(n²).

Worst-case complexity: Θ(n²).

Best-case complexity: Θ(n).

The key is to inspect which inputs trigger each branch.

## **A useful interview method**

When you see code, follow this sequence:

1. Identify all loops.
2. Check whether they run sequentially or are nested.
3. Identify every conditional branch.
4. Check whether a return or break stops execution early.
5. Calculate the complexity of each possible path.
6. Report best-case and worst-case complexity when requested.
7. Calculate auxiliary space separately.

# **Practice questions**

For each snippet, calculate best-case time, worst-case time and auxiliary space.

**Question 1**

function test(n) {\
&#x20;   if (n > 100) {\
&#x20;       for (let i = 0; i < n; i++) console.log(i);\
&#x20;   } else {\
&#x20;       console.log(n);\
&#x20;   }\
}

Compare the two branches.

**Question 2**

function test(arr, target) {\
&#x20;   for (let i = 0; i < arr.length; i++) {\
&#x20;       if (arr[i] === target) break;\
&#x20;   }\
}

Consider a match at the first position and no match at all.

**Question 3**

function test(n) {\
&#x20;   for (let i = 0; i < n; i++) {\
&#x20;       if (i === 5) break;\
&#x20;       console.log(i);\
&#x20;   }\
}

Does the loop always run n times? What happens when n is smaller or larger than 5?

**Question 4**

function test(n) {\
&#x20;   if (n % 2 === 0) {\
&#x20;       return n;\
&#x20;   }\
&#x20;   for (let i = 0; i < n; i++) {\
&#x20;       console.log(i);\
&#x20;   }\
}

One branch returns immediately. The other executes a loop.

**Question 5**

function test(n) {\
&#x20;   let arr = [];\
&#x20;   for (let i = 0; i < n; i++) {\
&#x20;       if (i % 2 === 0) arr.push(i);\
&#x20;   }\
&#x20;   return arr;\
}

# **Practice questions answers**

# **Question 1: Conditional branches**

```
function test(n) {
    if (n > 100) {
        for (let i = 0; i < n; i++) console.log(i);
    } else {
        console.log(n);
    }
}
```

Best-case time: Θ(1)

- When `n <= 100`, only one print statement executes.

Worst-case time: Θ(n)

- When `n > 100`, the loop executes `n` times.

Auxiliary space: O(1)

- Only the loop variable is used.

# **Question 2: Break inside a loop**

```
function test(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) break;
    }
}
```

Best-case time: Θ(1)

- The target is at the first position.
- The loop stops after one iteration.

Worst-case time: Θ(n)

- The target is absent or at the last position.
- The loop checks all elements.

Auxiliary space: O(1)

- Only the loop variable is used.

# **Question 3: Fixed early termination**

```
function test(n) {
    for (let i = 0; i < n; i++) {
        if (i === 5) break;
        console.log(i);
    }
}
```

Best-case time: Θ(1)

Worst-case time: Θ(1)

Reason:

Consider different values of `n`.

| n    | Iterations |
| ---- | ---------- |
| 2    | 2          |
| 4    | 4          |
| 5    | 5          |
| 10   | 6          |
| 100  | 6          |
| 1000 | 6          |

The loop never executes more than six iterations.

Therefore:

- Best case: Θ(1).
- Worst case: Θ(1).
- Auxiliary space: O(1).

Important: A loop might look like O(n), but a fixed `break` condition can limit its iterations to a constant.

# **Question 4: Immediate return in one branch**

```
function test(n) {
    if (n % 2 === 0) {
        return n;
    }

    for (let i = 0; i < n; i++) {
        console.log(i);
    }
}
```

Best-case time: Θ(1)

- When `n` is even, the function returns immediately.

Worst-case time: Θ(n)

- When `n` is odd, the loop executes `n` times.

Auxiliary space: O(1)

- Only one loop variable is used.

# **Question 5: Conditional array insertion**

```
function test(n) {
    let arr = [];

    for (let i = 0; i < n; i++) {
        if (i % 2 === 0) arr.push(i);
    }

    return arr;
}
```

Best-case time: Θ(n)

Worst-case time: Θ(n)

Reason:

- The loop always executes `n` times.
- Only the even numbers are inserted.
- Approximately half the elements are stored.
- Each insertion takes amortized O(1) time.

Total time:

n * O(1) = O(n)

Auxiliary space: O(n)

Reason:

For `n = 10`, the array stores:

`[0, 2, 4, 6, 8]`

For larger inputs, the array grows proportionally to `n`.

Even though only half the elements are stored:

n/2 =>  O(n)

A constant factor does not change the asymptotic complexity.

## **Final answer table**

| Question | Best-case time | Worst-case time | Auxiliary space |
| -------- | -------------- | --------------- | --------------- |
| 1        | Θ(1)           | Θ(n)            | O(1)            |
| 2        | Θ(1)           | Θ(n)            | O(1)            |
| 3        | Θ(1)           | Θ(1)            | O(1)            |
| 4        | Θ(1)           | Θ(n)            | O(1)            |
| 5        | Θ(n)           | Θ(n)            | O(n)            |

## **Five interview tricks from these questions**

1. Alternative branches: Calculate each branch separately. Use the slowest branch for worst-case complexity.
2. Early return: Check how many iterations happen before the return.
3. Fixed break condition: A fixed iteration limit gives O(1), even if the loop condition contains `n`.
4. Conditional insertion: Storing half the input still gives O(n) space.
5. Separate calculations: Always calculate time and auxiliary space independently.

# **JavaScript operation complexity**

## **Array operations**

Assume an array contains `n` elements.

| Operation             | Typical time complexity | Explanation                         |
| --------------------- | ----------------------- | ----------------------------------- |
| `arr[i]`              | O(1)                    | Direct index access                 |
| `arr[i] = value`      | O(1)                    | Direct index update                 |
| `arr.push(value)`     | O(1) amortized          | Usually adds at the end             |
| `arr.pop()`           | O(1)                    | Removes the last element            |
| `arr.unshift(value)`  | O(n)                    | Shifts existing elements            |
| `arr.shift()`         | O(n)                    | Shifts remaining elements           |
| `arr.includes(value)` | O(n)                    | May scan every element              |
| `arr.indexOf(value)`  | O(n)                    | Linear search                       |
| `arr.slice()`         | O(n)                    | Copies elements                     |
| `arr.map()`           | O(n)                    | Visits every element                |
| `arr.filter()`        | O(n)                    | Checks every element                |
| `arr.reduce()`        | O(n)                    | Processes every element             |
| `arr.sort()`          | Typically O(n log n)    | Depends on implementation and input |

Note: `push` is amortized O(1), not guaranteed O(1) for every individual call. Occasionally, JavaScript must resize the underlying storage.

## **Why are&#x20;**`push`**&#x20;and&#x20;**`unshift`**&#x20;different?**

Consider:

```
let arr = [10, 20, 30, 40];
arr.push(50);
```

push()

**10**

**20**

**30**

**40**

**50**

Adds one element at the end

# **O(1) amortized**

Now consider:

```
let arr = [10, 20, 30, 40];
arr.unshift(5);
```

unshift()

**5**

**10**

**20**

**30**

**40**

Existing elements shift to make room

# **O(n)**

The same shifting issue occurs with `shift()`.

## **Object operations**

JavaScript objects store key-value pairs.

```
const user = {
    name: "Rahul",
    age: 25,
    city: "Hyderabad"
};
```

| Operation              | Typical average time |
| ---------------------- | -------------------- |
| `user.name`            | O(1)                 |
| `user.age = 26`        | O(1)                 |
| `delete user.city`     | O(1) average         |
| `"name" in user`       | O(1) average         |
| `Object.keys(user)`    | O(n)                 |
| `Object.values(user)`  | O(n)                 |
| `Object.entries(user)` | O(n)                 |

These are typical average-case expectations for object property access. They are not strict guarantees for every JavaScript engine or pathological case.

## **Map and Set operations**

A Map stores key-value pairs. A Set stores unique values.

```
const map = new Map();

map.set("name", "Rahul");
map.set("age", 25);

console.log(map.get("name"));
```

```
const set = new Set();

set.add(10);
set.add(20);
set.add(10);

console.log(set.has(20));
```

| Operation      | Typical average time |
| -------------- | -------------------- |
| `map.set()`    | O(1)                 |
| `map.get()`    | O(1)                 |
| `map.has()`    | O(1)                 |
| `map.delete()` | O(1)                 |
| `set.add()`    | O(1)                 |
| `set.has()`    | O(1)                 |
| `set.delete()` | O(1)                 |

These average-case operations make Maps and Sets useful for fast lookups.

## **String operations**

Strings are immutable in JavaScript. This means string operations create new strings rather than modifying the original string.

| Operation             | Typical time complexity                       |
| --------------------- | --------------------------------------------- |
| `str[i]`              | O(1)                                          |
| `str.length`          | O(1)                                          |
| `str.includes("abc")` | O(n)                                          |
| `str.indexOf("a")`    | O(n)                                          |
| `str.slice()`         | O(n)                                          |
| `str.split("")`       | O(n)                                          |
| `str.toUpperCase()`   | O(n)                                          |
| `str1 + str2`         | Depends on string lengths, typically O(n + m) |

Here, `n` and `m` represent the lengths of the strings.

Example:

```
let name = "Google";
let result = name.toUpperCase();
```

- Original string: `"Google"`
- New string: `"GOOGLE"`
- Time: O(n)
- Additional space: O(n) for the resulting string.

## **Important array methods in coding interviews**

Understand the difference between these methods.

```
const numbers = [1, 2, 3, 4, 5];

const a = numbers.slice(1, 3);
const b = numbers.filter(num => num > 2);
const c = numbers.map(num => num * 2);
```

| Method     | Result             | Time | Additional space |
| ---------- | ------------------ | ---- | ---------------- |
| `slice()`  | `[2, 3]`           | O(n) | O(n)             |
| `filter()` | `[3, 4, 5]`        | O(n) | O(n)             |
| `map()`    | `[2, 4, 6, 8, 10]` | O(n) | O(n)             |

These methods create new arrays.

Compare with:

```
numbers.forEach(num => console.log(num));
```

- Time: O(n).
- Auxiliary space: O(1), excluding anything stored or allocated by the callback.

## **Interview example: Find duplicates**

Suppose you receive an array and need to identify duplicate numbers.

Approach 1: Nested loops.

```
function hasDuplicate(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                return true;
            }
        }
    }

    return false;
}
```

- Best-case time: O(1).
- Worst-case time: O(n²).
- Auxiliary space: O(1).

Approach 2: Use a Set.

```
function hasDuplicate(arr) {
    const seen = new Set();

    for (let num of arr) {
        if (seen.has(num)) {
            return true;
        }

        seen.add(num);
    }

    return false;
}
```

- Best-case time: O(1), if the first two elements are duplicates.
- Worst-case time: O(n), assuming average O(1) Set operations.
- Auxiliary space: O(n).

Interview insight

The Set approach improves worst-case time from O(n²) to O(n), at the cost of additional memory.

This is a common interview trade-off: time versus space.

# **Practice questions**

Calculate time and auxiliary space for each problem.

**Question 1**

function test(arr) {\
&#x20;   return arr.includes(100);\
}

Consider the worst case when the value is absent.

**Question 2**

function test(arr) {\
&#x20;   arr.unshift(10);\
&#x20;   return arr;\
}

Consider what happens to the existing elements.

**Question 3**

function test(arr) {\
&#x20;   return arr.map(x => x \* 2);\
}

The method visits all elements and creates a result array.

**Question 4**

function test(arr) {\
&#x20;   const seen = new Set();\
&#x20;   for (const x of arr) {\
&#x20;       seen.add(x);\
&#x20;   }\
&#x20;   return seen;\
}

How many elements can the Set store?

**Question 5**

function test(arr) {\
&#x20;   for (let i = 0; i < arr.length; i++) {\
&#x20;       for (let j = i + 1; j < arr.length; j++) {\
&#x20;           if (arr[i] === arr[j]) return true;\
&#x20;       }\
&#x20;   }\
&#x20;   return false;\
}

Consider the case where all elements are distinct.

## **What you should remember**

- Array access by index: O(1).
- Array search: O(n).
- Adding at the end: O(1) amortized.
- Adding at the beginning: O(n).
- Creating a new array of `n` elements: O(n) space.
- Object and Map lookups: typically O(1) average.
- Set lookup: typically O(1) average.
- Mapping or filtering an array: O(n) time and O(n) result space.

# **Practice questions answers**

## **Question 1: includes()**

```
function test(arr) {
    return arr.includes(100);
}
```

Time complexity:

- Best case: O(1), if the first element matches.
- Worst case: O(n), if the value is last or absent.

Auxiliary space: O(1).

Reason: It searches the existing array without creating another array.

## **Question 2: unshift()**

```
function test(arr) {
    arr.unshift(10);
    return arr;
}
```

Time complexity: O(n).

Reason:

- A new element is inserted at the beginning.
- Existing elements shift to the right.

Auxiliary space: O(1) for the algorithm's explicit extra storage. The array's internal resizing and storage management are implementation-dependent.

## **Question 3: map()**

```
function test(arr) {
    return arr.map(x => x * 2);
}
```

Time complexity: O(n).

Reason:

- Every element is visited once.

Auxiliary/result space: O(n).

Reason:

- A new array is created with `n` elements.

## **Question 4: Set**

```
function test(arr) {
    const seen = new Set();

    for (const x of arr) {
        seen.add(x);
    }

    return seen;
}
```

Time complexity: O(n) expected.

Reason:

- The loop executes `n` times.
- Each Set insertion takes O(1) expected time.

Auxiliary space: O(n).

Reason:

- In the worst case, all `n` values are unique.
- The Set stores all of them.

## **Question 5: Nested loops and duplicate search**

```
function test(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) return true;
        }
    }

    return false;
}
```

Time complexity:

Best case: O(1).

- The first two elements match.
- The function returns immediately.

Worst case: O(n²).

- All elements are distinct.
- Every possible pair is checked.

Total comparisons in the worst case:

(n(n-1))/2

Therefore:

Theta(n^2)

Auxiliary space: O(1).

Reason:

- Only two loop variables are used.
- No additional data structure is created.

# **Final answer table**

| Question            | Time complexity     | Auxiliary space |
| ------------------- | ------------------- | --------------- |
| 1. includes()       | O(n) worst case     | O(1)            |
| 2. unshift()        | O(n)                | O(1)            |
| 3. map()            | O(n)                | O(n)            |
| 4. Set insertion    | O(n) expected total | O(n)            |
| 5. Duplicate search | O(n²) worst case    | O(1)            |

# **One important distinction**

Keep these three space terms separate:

| Term            | Meaning                                    |
| --------------- | ------------------------------------------ |
| Input space     | Memory occupied by the input               |
| Auxiliary space | Extra working memory used by the algorithm |
| Output space    | Memory occupied by the returned result     |

For example:

```
function double(arr) {
    return arr.map(x => x * 2);
}
```

- Input space: O(n).
- Output space: O(n).
- Auxiliary working space, excluding output: O(1).
- Total additional memory including output: O(n).

# **Understand JavaScript operation complexity**

## **A. Array operations**

Imagine an array with 1,000 elements.

```
let arr = [10, 20, 30, 40, 50];
```

| Operation          | What happens?                                | Time           |
| ------------------ | -------------------------------------------- | -------------- |
| `arr[2]`           | Directly accesses index 2                    | O(1)           |
| `arr.push(60)`     | Adds at the end                              | O(1) amortized |
| `arr.pop()`        | Removes from the end                         | O(1)           |
| `arr.unshift(5)`   | Adds at the beginning, shifting elements     | O(n)           |
| `arr.shift()`      | Removes the first element, shifting elements | O(n)           |
| `arr.includes(30)` | Searches for a value                         | O(n)           |

Remember:

- Access by index is fast.
- Adding or removing at the end is usually fast.
- Adding or removing at the beginning requires shifting elements.
- Searching requires checking elements.

## **B. What does amortized O(1) mean?**

This is important for `push()`.

Suppose you keep adding elements:

```
let arr = [];

arr.push(10);
arr.push(20);
arr.push(30);
arr.push(40);
```

Usually, JavaScript adds an element to the available storage.

But sometimes the internal storage is full. The engine needs to allocate larger storage and move existing elements.

So:

- Most individual `push()` operations take O(1).
- Occasionally, one operation takes O(n).
- Across many insertions, the average cost per insertion remains O(1).

This is called amortized O(1).

For interviews, remember:

`push()` = O(1) amortized.

## **C. Why do map, filter and slice use O(n) space?**

Consider:

```
let arr = [1, 2, 3, 4, 5];

let result = arr.map(x => x * 2);
```

The result is a new array:

```
[2, 4, 6, 8, 10]
```

Original array:

- 5 elements.

New array:

- 5 elements.

If the original array contains `n` elements, the new array contains `n` elements.

Therefore:

- Time: O(n).
- Additional result space: O(n).

Compare this with:

```
arr.forEach(x => console.log(x));
```

This visits all elements but doesn't create a new result array.

- Time: O(n).
- Auxiliary space: O(1), assuming the callback doesn't allocate growing storage.

## **D. Object vs Map vs Set**

Understand their purposes.

**Object: Stores key-value pairs**

```
const user = {
    name: "Rahul",
    age: 25
};
```

Access: `user.name`

**Map: Stores key-value pairs**

```
const scores = new Map();
scores.set("Rahul", 90);
scores.set("Amit", 85);
```

Access: `scores.get("Rahul")`

**Set: Stores unique values**

```
const numbers = new Set();
numbers.add(10);
numbers.add(20);
numbers.add(10);
```

Result: `{10, 20}`

Typical average lookup time for all three is O(1), subject to the operation and JavaScript implementation.

The difference is their purpose:

- Object: General-purpose properties.
- Map: Key-value collections.
- Set: Unique values and membership checking.

# **Mixed time and space complexity**

You will analyse code containing multiple operations together.

For every question, calculate:

1. Best-case time complexity.
2. Worst-case time complexity.
3. Auxiliary space complexity.

## **Question 1: Array search and insertion**

```
function process(arr, target) {
    if (arr.includes(target)) {
        arr.push(target);
    }

    return arr;
}
```

Think about:

- How long does `includes()` take?
- What happens if the target is absent?
- Does `push()` change the overall complexity?

## **Question 2: Map and nested loops**

```
function process(arr) {
    const map = new Map();

    for (let i = 0; i < arr.length; i++) {
        map.set(arr[i], i);
    }

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(map.get(arr[i]), arr[j]);
        }
    }
}
```

Think about:

- How much time does building the Map take?
- How much time do the nested loops take?
- How much memory does the Map store?

## **Question 3: Filtering and searching**

```
function process(arr) {
    const result = arr.filter(x => x > 10);

    return result.includes(50);
}
```

Think about:

- Does `filter()` visit every element?
- How large can `result` become?
- What is the worst-case cost of `includes()`?

## **Question 4: Recursion and array creation**

```
function process(n) {
    if (n <= 0) {
        return [];
    }

    const result = process(n - 1);
    result.push(n);

    return result;
}
```

Think about:

- How many recursive calls happen?
- How many elements are stored in the returned array?
- How many recursive calls remain active at once?

## **Question 5: Set with early return**

```
function process(arr) {
    const seen = new Set();

    for (let num of arr) {
        if (seen.has(num)) {
            return true;
        }

        seen.add(num);
    }

    return false;
}
```

Think about:

- When does the function return immediately?
- What happens if all elements are unique?
- How large does the Set become?

# **Mixed time and space complexity answers**

# **Question 1: Array search and insertion**

```
function process(arr, target) {
    if (arr.includes(target)) {
        arr.push(target);
    }

    return arr;
}
```

Assume the array contains `n` elements.

Best-case time: Θ(1)

- The target is found at the first position.
- `includes()` stops immediately.
- `push()` takes amortized O(1).

Worst-case time: Θ(n)

- The target is at the last position or absent.
- `includes()` might inspect all `n` elements.
- `push()` adds at most one element and takes amortized O(1).

Total:

O(n)+O(1)=O(n)

Auxiliary space: O(1).

Reason: The existing array is modified. No separate array or growing data structure is created.

# **Question 2: Map and nested loops**

```
function process(arr) {
    const map = new Map();

    for (let i = 0; i < arr.length; i++) {
        map.set(arr[i], i);
    }

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(map.get(arr[i]), arr[j]);
        }
    }
}
```

Assume `n` elements.

Step 1: Build the Map.

```
for (let i = 0; i < arr.length; i++) {
    map.set(arr[i], i);
}
```

- Executes `n` times.
- Each Map insertion takes O(1) expected time.
- Total: O(n) expected.

Step 2: Nested loops.

```
for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
        console.log(map.get(arr[i]), arr[j]);
    }
}
```

- Outer loop: `n` times.
- Inner loop: `n` times.
- Total: n × n = n².
- Map lookup takes O(1) expected time.

Step 3: Combine both parts.

O(n)+O(n^2)=O(n^2)

Answer

- Best-case time: Θ(n²).
- Worst-case time: Θ(n²).
- Auxiliary space: O(n).

Why is best-case also Θ(n²)?

There is no early return or conditional exit. Both nested loops always complete.

Why O(n) space?

The Map stores up to `n` key-value entries.

# **Question 3: Filtering and searching**

```
function process(arr) {
    const result = arr.filter(x => x > 10);

    return result.includes(50);
}
```

Assume `n` elements.

Step 1: Filter.

```
const result = arr.filter(x => x > 10);
```

- Visits all `n` elements.
- Creates a new array.
- Worst-case result size: `n`.
- Time: Θ(n).
- Additional space: O(n).

Step 2: Search.

```
result.includes(50);
```

- Best case: Θ(1).
- Worst case: O(n), if 50 is absent or at the end.

Step 3: Combine.

Best-case time: Θ(n).

Even if `includes()` finds 50 immediately, `filter()` must first inspect every input element.

Worst-case time: Θ(n).

O(n)+O(n)=O(2n)=O(n)

Auxiliary space: O(n).

Reason: The filtered result array can contain all `n` elements.

Important lesson: An operation that takes O(n) before an early-return operation still makes the overall best-case time O(n).

# **Question 4: Recursion and array creation**

```
function process(n) {
    if (n <= 0) {
        return [];
    }

    const result = process(n - 1);
    result.push(n);

    return result;
}
```

Suppose `n = 4`.

Execution:

**Recursive calls**

1. `process(4)` calls `process(3)`
2. `process(3)` calls `process(2)`
3. `process(2)` calls `process(1)`
4. `process(1)` calls `process(0)`
5. `process(0)` returns `[]`

**Returning from recursion**

- process(1) returns `[1]`
- process(2) returns `[1, 2]`
- process(3) returns `[1, 2, 3]`
- process(4) returns `[1, 2, 3, 4]`

Time complexity:

- There are `n` recursive calls.
- Each call performs one `push()`.
- Each push is amortized O(1).

Therefore:

Theta(n)

Auxiliary space: O(n).

Reason:

- The recursion stack reaches depth `n`.
- The returned array stores `n` elements.

Important distinction:

- Recursion stack: O(n).
- Returned output array: O(n).
- Total additional memory, including output: O(n).

The array is built by modifying the same returned array. It does not create a separate array at every recursive level.

# **Question 5: Set with early return**

```
function process(arr) {
    const seen = new Set();

    for (let num of arr) {
        if (seen.has(num)) {
            return true;
        }

        seen.add(num);
    }

    return false;
}
```

Best-case time: Θ(1).

Example:

```
arr = [10, 10, 20, 30];
```

Execution:

- First 10 is added to Set.
- Second 10 is already present.
- Function returns immediately.

Worst-case time: Θ(n).

Example:

```
arr = [10, 20, 30, 40, 50];
```

Execution:

- Every element is unique.
- Every element is checked.
- All elements are inserted into the Set.

Total operations grow proportionally to `n`.

Auxiliary space:

- Best case: O(1).
- Worst case: O(n).

Reason: The Set stores elements until a duplicate is found. If all elements are unique, it stores all `n` elements.

Average-case time depends on the distribution and placement of duplicates. Under common assumptions, it is O(n).

# **Final answer sheet**

| Question              | Best-case time | Worst-case time | Auxiliary space |
| --------------------- | -------------- | --------------- | --------------- |
| 1. includes + push    | Θ(1)           | Θ(n)            | O(1)            |
| 2. Map + nested loops | Θ(n²)          | Θ(n²)           | O(n)            |
| 3. filter + includes  | Θ(n)           | Θ(n)            | O(n)            |
| 4. Recursion + array  | Θ(n)           | Θ(n)            | O(n)            |
| 5. Set + early return | Θ(1)           | Θ(n)            | O(n) worst case |

# **5 important lessons**

1. Sequential operations: Add their time complexities.
2. Nested loops: Multiply iteration counts.
3. Early return: Check how much work happens before returning.
4. Data structures: Count how many elements they store.
5. Recursion: Count both recursive stack depth and any additional data structures.

# **Sorting and searching complexity**

Let's start with searching algorithms.

## **1. Linear search**

Linear search checks elements one by one until it finds the target.

Example:

```
const arr = [10, 25, 30, 45, 50];
const target = 45;

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}

console.log(linearSearch(arr, target));
```

Output:

```
3
```

Why 3? JavaScript arrays use zero-based indexing.

**How linear search works**

## **10**

Index 0

## **25**

Index 1

## **30**

Index 2

## **45**

Index 3

## **50**

Index 4

Found

45 at index 3, after checking four elements.

### **Time complexity**

Best case: Θ(1)

The target is the first element.

Worst case: Θ(n)

The target is the last element or is absent.

Average case: Θ(n)

Assuming the target is equally likely to appear at any position, the algorithm checks approximately `(n + 1) / 2` elements when the target exists.

We ignore constants in asymptotic analysis.

### **Space complexity**

O(1).

The algorithm uses only the loop variable and other fixed-size variables. It does not create another array.

## **2. Binary search**

Binary search repeatedly divides the search area in half.

Important condition: The array must be sorted.

Example:

```
const arr = [10, 20, 30, 40, 50, 60, 70];
const target = 50;

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

console.log(binarySearch(arr, target));
```

Output:

```
4
```

### **Step-by-step execution**

Our array:

`[10, 20, 30, 40, 50, 60, 70]`

Target: `50`

**Step 1**

### **10**

### **20**

### **30**

### **40**

### **50**

### **60**

### **70**

Middle index = 3, value = 40.

40 is smaller than 50. Ignore the left half, including 40.

**Step 2**

### **50**

### **60**

### **70**

Middle index = 5, value = 60.

60 is greater than 50. Ignore the right half, including 60.

**Step 3**

### **50**

Found

Target found at original index 4.

### **Time complexity**

Best case: Θ(1)

The target is the middle element in the first check.

Worst case: Θ(log n)

Every iteration reduces the remaining search area approximately by half.

Let's understand why.

Suppose the array contains 16 elements.

| Iteration | Remaining elements |
| --------- | ------------------ |
| Start     | 16                 |
| 1         | 8                  |
| 2         | 4                  |
| 3         | 2                  |
| 4         | 1                  |

It takes approximately 4 divisions to reach one element.

16 => 8 => 4 => 2 => 1

Since 2^4=16, the number of divisions is log_2 16=4.

Therefore, binary search has O(log n) worst-case time.

Average case: Θ(log n), assuming the target is equally likely to occupy any position in a large sorted array.

### **Space complexity**

O(1).

This implementation uses an iterative loop. It does not create another array or use recursion.

Note: Recursive binary search uses O(log n) stack space.

## **3. Compare linear search and binary search**

| Feature                | Linear search | Binary search |
| ---------------------- | ------------- | ------------- |
| Sorted array required? | No            | Yes           |
| Best time              | O(1)          | O(1)          |
| Worst time             | O(n)          | O(log n)      |
| Auxiliary space        | O(1)          | O(1)          |

Binary search is faster for large sorted arrays.

But remember: If an array is unsorted, you must account for the cost of sorting it before binary search. Sorting once costs time, so binary search is not automatically the better choice for every search.

## **Check your understanding**

**Question 1. An array contains 1,024 elements. What is the maximum number of divisions binary search needs to reduce the search area to one element?**

10

32

512

1,024

**Question 2. What is the worst-case time complexity of linear search when the target is absent?**

O(1)

O(log n)

O(n)

O(n²)

**Question 3. What is the auxiliary space complexity of the iterative binary search implementation above?**

O(1)

O(log n)

O(n)

O(n²)

## **Answers: Linear search and binary search**

1. 1,024 elements: **10 divisions**

   Because 2^10=1024.
2. Linear search, target absent: **O(n)**

   It checks every element before returning `-1`.
3. Iterative binary search auxiliary space: **O(1)**

   It uses a fixed number of variables: `left`, `right`, and `mid`.

Now let's continue.

# **3. Bubble Sort**

Bubble Sort compares adjacent elements and swaps them when they are in the wrong order.

It repeatedly moves the largest unsorted element towards the end of the array.

Example:

```
const arr = [5, 3, 8, 2, 1];
```

Our goal is ascending order:

```
[1, 2, 3, 5, 8]
```

## **Step-by-step execution**

**Initial array**

## **5**

## **3**

## **8**

## **2**

## **1**

**Pass 1**

- Compare 5 and 3. Swap.
- Compare 5 and 8. No swap.
- Compare 8 and 2. Swap.
- Compare 8 and 1. Swap.

## **3**

## **5**

## **2**

## **1**

## **8**

8 reaches its correct position.

**Pass 2**

- Compare 3 and 5. No swap.
- Compare 5 and 2. Swap.
- Compare 5 and 1. Swap.

## **3**

## **2**

## **1**

## **5**

## **8**

5 and 8 are in their correct positions.

**Pass 3**

- Compare 3 and 2. Swap.
- Compare 3 and 1. Swap.

## **2**

## **1**

## **3**

## **5**

## **8**

**Pass 4**

- Compare 2 and 1. Swap.

## **1**

## **2**

## **3**

## **5**

## **8**

Sorted

## **JavaScript implementation**

```
function bubbleSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {

            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

console.log(bubbleSort([5, 3, 8, 2, 1]));
```

Output:

```
[1, 2, 3, 5, 8]
```

### **Understand the two loops**

Outer loop:

```
for (let i = 0; i < n - 1; i++)
```

Controls the number of passes.

Inner loop:

```
for (let j = 0; j < n - i - 1; j++)
```

Compares adjacent elements in the unsorted portion.

Why subtract `i`?

After each pass, one more largest element reaches its correct position at the end. There is no need to compare it again.

Why subtract `1`?

Because we compare `arr[j]` with `arr[j + 1]`. The last valid comparison must not go beyond the array boundary.

## **Time complexity**

Let's calculate the comparisons.

For an array of size 5:

| Pass  | Comparisons |
| ----- | ----------- |
| 1     | 4           |
| 2     | 3           |
| 3     | 2           |
| 4     | 1           |
| Total | 10          |

For `n` elements:

(n-1)+(n-2)+...+1

Using the sum formula:

(n(n-1))/2

Expanding:

(n^2-n)

Ignoring constants and lower-order terms:

Theta(n^2)

Worst-case time: Θ(n²).

Best-case time in this implementation: Θ(n²).

Why? Even if the array is already sorted, the implementation still performs all comparisons because it has no early-stop condition.

### **Optimized Bubble Sort**

We can improve the best case by checking whether any swaps happened during a pass.

```
function bubbleSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return arr;
}
```

Now consider an already sorted array:

```
[1, 2, 3, 4, 5]
```

- First pass compares adjacent elements.
- No swaps happen.
- `swapped` remains `false`.
- The algorithm stops.

Optimized Bubble Sort complexity:

| Case    | Time complexity |
| ------- | --------------- |
| Best    | Θ(n)            |
| Average | Θ(n²)           |
| Worst   | Θ(n²)           |

Space complexity: O(1).

Reason: It sorts the original array using a fixed number of variables. It does not create another array.

# **4. Selection Sort**

Selection Sort repeatedly finds the smallest element from the unsorted portion and places it at the beginning.

Example:

```
[5, 3, 8, 2, 1]
```

## **Step-by-step execution**

**Initial array**

**5**

**3**

**8**

**2**

**1**

**Pass 1:** Smallest element is 1. Swap it with 5.

**1**

**3**

**8**

**2**

**5**

**Pass 2:** Smallest in the remaining portion is 2. Swap it with 3.

**1**

**2**

**8**

**3**

**5**

**Pass 3:** Smallest in the remaining portion is 3. Swap it with 8.

**1**

**2**

**3**

**8**

**5**

**Pass 4:** Smallest in the remaining portion is 5. Swap it with 8.

**1**

**2**

**3**

**5**

**8**

Sorted

## **JavaScript implementation**

```
function selectionSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        let temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }

    return arr;
}

console.log(selectionSort([5, 3, 8, 2, 1]));
```

Output:

```
[1, 2, 3, 5, 8]
```

### **Time complexity**

The algorithm searches the entire unsorted portion to find the minimum element.

Number of comparisons:

(n-1)+(n-2)+...+1

Theta(n^2)

| Case    | Time complexity |
| ------- | --------------- |
| Best    | Θ(n²)           |
| Average | Θ(n²)           |
| Worst   | Θ(n²)           |

Even if the array is already sorted, Selection Sort still searches the remaining elements for the minimum.

Space complexity: O(1).

It sorts the original array and uses only a few variables.

## **5. Bubble Sort vs Selection Sort**

| Feature         | Bubble Sort    | Selection Sort |
| --------------- | -------------- | -------------- |
| Main operation  | Adjacent swaps | Find minimum   |
| Best time       | O(n) optimized | O(n²)          |
| Average time    | O(n²)          | O(n²)          |
| Worst time      | O(n²)          | O(n²)          |
| Auxiliary space | O(1)           | O(1)           |

Both are simple sorting algorithms, but neither is efficient for large datasets.

## **Check your understanding**

**1. An already sorted array has 100 elements. What is the best-case time complexity of optimized Bubble Sort?**

O(1)

O(log n)

O(n)

O(n²)

**2. Why does Selection Sort take O(n²) time even when the array is already sorted?**

It creates another array

It still searches the entire unsorted portion for the minimum

It uses recursion

It swaps every element

**3. What is the auxiliary space complexity of both sorting algorithms?**

O(1)

O(n)

O(log n)

O(n²)

## **Answers: Bubble Sort and Selection Sort**

1. Optimized Bubble Sort on an already sorted array: O(n).

- It makes one pass.
- No swaps occur.
- It stops early.

2. Selection Sort on an already sorted array: O(n²).

- It still searches the remaining unsorted portion for the minimum.
- It does not detect that the array is already sorted.

3. Auxiliary space for both: O(1).

- Both modify the original array.
- Neither creates another array.

Now let's continue.

# **5. Insertion Sort**

Insertion Sort builds a sorted portion of the array one element at a time.

Think of arranging playing cards in your hand.

- Pick one card.
- Compare it with the cards already arranged.
- Move larger cards to the right.
- Insert the selected card into its correct position.

## **Step-by-step example**

Initial array:

```
[5, 3, 8, 2, 1]
```

We treat the first element as already sorted.

**Initial array**

**5**

**3**

**8**

**2**

**1**

**Pass 1: Insert 3**

- Compare 3 with 5.
- 5 is greater than 3, so move 5 right.
- Insert 3 at the beginning.

**3**

**5**

**8**

**2**

**1**

**Pass 2: Insert 8**

- Compare 8 with 5.
- 5 is smaller, so 8 stays in its position.

**3**

**5**

**8**

**2**

**1**

**Pass 3: Insert 2**

- Compare 2 with 8, 5 and 3.
- Move all three elements right.
- Insert 2 at the beginning.

**2**

**3**

**5**

**8**

**1**

**Pass 4: Insert 1**

- Move 8, 5, 3 and 2 right.
- Insert 1 at the beginning.

**1**

**2**

**3**

**5**

**8**

Sorted array

## **JavaScript implementation**

```
function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }

    return arr;
}

console.log(insertionSort([5, 3, 8, 2, 1]));
```

Output:

```
[1, 2, 3, 5, 8]
```

### **Understand the code**

`i = 1`

```
for (let i = 1; i < arr.length; i++)
```

We start from index 1 because we treat the first element as the initial sorted portion.

`key = arr[i]`

```
let key = arr[i];
```

Stores the element we want to insert into the correct position.

`j = i - 1`

```
let j = i - 1;
```

Starts comparing from the element immediately before the key.

The while loop:

```
while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
}
```

- Check whether the previous element is greater than the key.
- If yes, move that element one position right.
- Continue moving left.

Finally:

```
arr[j + 1] = key;
```

Insert the key into the empty position.

## **Time complexity**

Best case: Θ(n).

This happens when the array is already sorted.

Example:

```
[1, 2, 3, 4, 5]
```

The while loop does not shift any elements. The outer loop still visits the remaining `n - 1` elements.

Worst case: Θ(n²).

Example:

```
[5, 4, 3, 2, 1]
```

Each new element must move past all previously sorted elements.

Number of comparisons and shifts grows approximately as:

1+2+3+...+(n-1)

(n * (n-1)) /2 =Theta(n^2)

Average case: Θ(n²).

Space complexity: O(1).

It sorts the original array using a fixed number of extra variables.

# **Merge Sort**

Merge Sort uses a technique called Divide and Conquer.

It works in two major stages:

1. Divide the array into smaller halves until each part contains one element.
2. Merge those smaller parts in sorted order.

A single-element array is already sorted.

## **Step-by-step example**

Initial array:

```
[8, 3, 5, 4, 7, 6, 1, 2]
```

### **Stage 1: Divide**

```
             [8, 3, 5, 4, 7, 6, 1, 2]
                    /       \
             [8, 3, 5, 4]  [7, 6, 1, 2]
               /    \        /    \
           [8, 3] [5, 4]  [7, 6] [1, 2]
            / \    / \     / \    / \
          [8][3] [5][4]  [7][6] [1][2]
```

Continue dividing until each subarray contains one element.

### **Stage 2: Merge**

Now merge the elements in sorted order.

```
[8] + [3]  → [3, 8]
[5] + [4]  → [4, 5]
[7] + [6]  → [6, 7]
[1] + [2]  → [1, 2]
```

Merge again:

```
[3, 8] + [4, 5] → [3, 4, 5, 8]

[6, 7] + [1, 2] → [1, 2, 6, 7]
```

Final merge:

```
[3, 4, 5, 8] + [1, 2, 6, 7]

→ [1, 2, 3, 4, 5, 6, 7, 8]
```

Sorted

## **JavaScript implementation**

```
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    let mid = Math.floor(arr.length / 2);

    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    while (i < left.length) {
        result.push(left[i]);
        i++;
    }

    while (j < right.length) {
        result.push(right[j]);
        j++;
    }

    return result;
}

console.log(mergeSort([8, 3, 5, 4, 7, 6, 1, 2]));
```

Output:

```
[1, 2, 3, 4, 5, 6, 7, 8]
```

### **Understand the code**

First, the base condition:

```
if (arr.length <= 1) {
    return arr;
}
```

Stops recursion when the array contains zero or one element.

Next, divide:

```
let mid = Math.floor(arr.length / 2);

let left = mergeSort(arr.slice(0, mid));
let right = mergeSort(arr.slice(mid));
```

- `slice(0, mid)` creates the left half.
- `slice(mid)` creates the right half.
- Both halves are recursively sorted.

Finally:

```
return merge(left, right);
```

Combines the two sorted arrays.

### **How the merge function works**

Suppose:

```
left = [3, 8];
right = [4, 5];
```

Initially:

```
i = 0
j = 0
result = []
```

| Comparison           | Action | Result       |
| -------------------- | ------ | ------------ |
| 3 vs 4               | Take 3 | [3]          |
| 8 vs 4               | Take 4 | [3, 4]       |
| 8 vs 5               | Take 5 | [3, 4, 5]    |
| Left has 8 remaining | Take 8 | [3, 4, 5, 8] |

The merge function takes the smaller available element each time.

## **Time complexity**

Merge Sort has three important characteristics:

- Each division splits the array approximately in half.
- The number of division levels is O(log n).
- Each level processes all `n` elements during merging.

Therefore:

T(n)=2T(n/2)+O(n)

Solving this recurrence gives:

Theta(n log n)

| Case    | Time complexity |
| ------- | --------------- |
| Best    | Θ(n log n)      |
| Average | Θ(n log n)      |
| Worst   | Θ(n log n)      |

Unlike Bubble Sort and Insertion Sort, Merge Sort maintains O(n log n) time even when the input is already sorted.

### **Space complexity**

O(n) auxiliary space for this implementation.

Why?

- `slice()` creates new arrays.
- The merge function creates a new result array.
- The temporary arrays together require memory proportional to `n`.

The recursion stack itself uses O(log n) space, but the array allocations dominate.

# **7. Sorting algorithms comparison**

This table is important for interviews.

| Algorithm              | Best time  | Average time | Worst time | Auxiliary space |
| ---------------------- | ---------- | ------------ | ---------- | --------------- |
| Bubble Sort, optimized | O(n)       | O(n²)        | O(n²)      | O(1)            |
| Selection Sort         | O(n²)      | O(n²)        | O(n²)      | O(1)            |
| Insertion Sort         | O(n)       | O(n²)        | O(n²)      | O(1)            |
| Merge Sort             | O(n log n) | O(n log n)   | O(n log n) | O(n)            |

Remember these key points:

- Bubble Sort swaps adjacent elements.
- Selection Sort finds the minimum element.
- Insertion Sort inserts an element into the sorted portion.
- Merge Sort divides and merges.
- Merge Sort uses additional memory.
- Insertion Sort performs well on small or nearly sorted arrays.

# **Practice questions**

**Question 1. An array contains 1,000 elements in descending order. Which algorithm has Θ(n log n) worst-case time?**

Bubble Sort

Selection Sort

Insertion Sort

Merge Sort

**Question 2. What is the best-case time complexity of Insertion Sort on an already sorted array?**

O(1)

O(log n)

O(n)

O(n²)

**Question 3. Why does Merge Sort require O(n) auxiliary space in this implementation?**

It uses two nested loops

It creates temporary arrays while dividing and merging

It uses an O(n) recursion stack

It modifies every element twice

**Question 4. Which algorithm performs the same number of comparisons regardless of whether the array is sorted or reversed?**

Optimized Bubble Sort

Insertion Sort

Selection Sort

Linear Search

## **Answers: Sorting algorithms**

1. Merge Sort

   Its worst-case time complexity is Θ(n log n). It maintains this complexity regardless of the input order.
2. Insertion Sort: O(n)

   For an already sorted array, the outer loop runs `n - 1` times. The inner `while` loop stops immediately because no shifting is needed.
3. Merge Sort uses O(n) auxiliary space.

   It creates temporary arrays through `slice()` and `merge()`. Its recursion stack uses O(log n), but the temporary arrays dominate.
4. Selection Sort

   It performs the same number of comparisons regardless of the initial array order. Its best, average and worst-case time complexities are all Θ(n²).

Next, let's study JavaScript's built-in `sort()` method.

# **JavaScript built-in sort()**

JavaScript provides a built-in sorting method:

```
arr.sort();
```

However, there is an important detail.

By default, JavaScript sorts array elements as strings, not as numbers.

## **Example 1: Default sorting**

```
const numbers = [5, 20, 100, 3, 40];

numbers.sort();

console.log(numbers);
```

Output:

```
[100, 20, 3, 40, 5]
```

Why?

JavaScript converts the values to strings and compares them lexicographically.

For example:

```
"100"
"20"
"3"
"40"
"5"
```

Their string order produces the unexpected result.

## **Example 2: Correct numerical ascending order**

Use a comparator function.

```
const numbers = [5, 20, 100, 3, 40];

numbers.sort((a, b) => a - b);

console.log(numbers);
```

Output:

```
[3, 5, 20, 40, 100]
```

Understand the comparator:

```
(a, b) => a - b
```

The sorting algorithm uses the returned value to decide the order.

| Result   | Meaning                          |
| -------- | -------------------------------- |
| Negative | Place `a` before `b`             |
| Positive | Place `b` before `a`             |
| Zero     | Treat them as equal for ordering |

For example:

```
a = 5;
b = 20;

a - b = -15;
```

The result is negative, so 5 comes before 20.

## **Example 3: Descending order**

```
const numbers = [5, 20, 100, 3, 40];

numbers.sort((a, b) => b - a);

console.log(numbers);
```

Output:

```
[100, 40, 20, 5, 3]
```

We reverse the subtraction:

- Ascending: `a - b`
- Descending: `b - a`

## **Example 4: Sorting strings**

```
const names = ["Ravi", "Anu", "Kiran", "Bala"];

names.sort();

console.log(names);
```

Output:

```
["Anu", "Bala", "Kiran", "Ravi"]
```

For more control over language-sensitive string ordering, JavaScript also provides `localeCompare()`.

```
names.sort((a, b) => a.localeCompare(b));
```

## **Example 5: Sorting objects**

This is especially useful in real workplace applications.

Suppose you have employee records.

```
const employees = [
    { name: "Ravi", salary: 40000 },
    { name: "Anu", salary: 60000 },
    { name: "Kiran", salary: 30000 }
];
```

Sort employees by salary in ascending order:

```
employees.sort((a, b) => a.salary - b.salary);

console.log(employees);
```

Result:

```
[
    { name: "Kiran", salary: 30000 },
    { name: "Ravi", salary: 40000 },
    { name: "Anu", salary: 60000 }
]
```

You will use this type of sorting in employee management tables, product lists, dashboards and other frontend applications.

# **Important properties of JavaScript sort()**

### **Does sort() modify the original array?**

Yes.

```
const arr = [5, 2, 4, 1];

arr.sort((a, b) => a - b);

console.log(arr);
```

Output:

```
[1, 2, 4, 5]
```

The original array changes.

If you want to preserve the original array:

```
const arr = [5, 2, 4, 1];

const sorted = [...arr].sort((a, b) => a - b);

console.log(arr);     // [5, 2, 4, 1]
console.log(sorted);  // [1, 2, 4, 5]
```

Here, the spread operator creates a shallow copy.

Space complexity includes O(n) for the copied array.

### **What is the time complexity of sort()?**

Modern JavaScript engines use implementation-dependent sorting algorithms.

For example, V8 uses a stable adaptive sorting algorithm called Timsort.

For V8's implementation:

| Case    | Time complexity |
| ------- | --------------- |
| Best    | O(n)            |
| Average | O(n log n)      |
| Worst   | O(n log n)      |

Do not assume every JavaScript engine uses the same algorithm.

For interviews, a common general answer is O(n log n) time, while acknowledging implementation dependence.

### **What is stable sorting?**

A sorting algorithm is stable when elements with equal sorting keys preserve their original relative order.

Example:

```
const employees = [
    { name: "Ravi", department: "IT" },
    { name: "Anu", department: "HR" },
    { name: "Kiran", department: "IT" }
];

employees.sort((a, b) =>
    a.department.localeCompare(b.department)
);
```

Result:

```
[
    { name: "Anu", department: "HR" },
    { name: "Ravi", department: "IT" },
    { name: "Kiran", department: "IT" }
]
```

Ravi and Kiran both belong to IT.

Ravi appeared before Kiran originally. He remains before Kiran after sorting.

That is stability.

JavaScript's `Array.prototype.sort()` is stable in modern ECMAScript implementations.

# **10. Summary: What you should remember**

| Concept                      | Key point                                  |
| ---------------------------- | ------------------------------------------ |
| `sort()`                     | Modifies the original array                |
| Default sorting              | Lexicographical, not numerical             |
| Ascending numbers            | `(a, b) => a - b`                          |
| Descending numbers           | `(a, b) => b - a`                          |
| Object sorting               | Compare object properties                  |
| Stable sorting               | Preserves relative order of equal elements |
| Typical interview complexity | O(n log n)                                 |
| Copy before sorting          | `[...arr].sort(...)`                       |

## **Practice questions**

**Question 1. What is the output?**
`[5, 20, 3].sort()`

[3, 5, 20]

[20, 3, 5]

[3, 20, 5]

**Question 2. Which comparator sorts numbers in descending order?**

(a, b) => a - b

(a, b) => b - a

(a, b) => a + b

**Question 3. Does arr.sort() modify the original array?**

Yes

No

Only for numbers

**Question 4. What does stable sorting preserve?**

The array's original length

The relative order of elements with equal sorting keys

The original array without modification

## **Answers: JavaScript&#x20;**`sort()`

1. `[5, 20, 3].sort()` produces `[20, 3, 5]`.
   - Default sorting compares strings.
   - `"20"` comes before `"3"`, which comes before `"5"`.
2. Descending numerical order: `(a, b) => b - a`.
3. Yes. `arr.sort()` modifies the original array.
4. Stable sorting preserves the relative order of elements with equal sorting keys.

# **Recurrence relations**

This is an important topic for understanding the time complexity of recursive algorithms.

First, understand what a recurrence relation means.

A recurrence relation describes the running time of a recursive function using the running time of its smaller recursive calls.

For example:

```
function countDown(n) {
    if (n <= 0) {
        return;
    }

    console.log(n);
    countDown(n - 1);
}
```

How many times does this function execute?

For `n = 5`:

```
countDown(5)
countDown(4)
countDown(3)
countDown(2)
countDown(1)
countDown(0)
```

There are 6 function calls, including the base case.

The recurrence is:

T(n)=T(n-1)+O(1)

Why?

- `T(n-1)` represents the recursive call.
- `O(1)` represents the constant work in the current call.

This gives:

T(n)=O(n)

The recursion stack also uses O(n) space.

## **Recursion with n reducing by 1**

Consider:

```
function example(n) {
    if (n <= 1) {
        return;
    }

    example(n - 1);
}
```

Let's expand it.

T(n)=T(n-1)+1

Substitute repeatedly:

T(n)=T(n-2)+1+1

T(n)=T(n-3)+1+1+1

After `n` steps:

T(n)=T(1)+n-1

Therefore:

Θ(n)

This is linear time.

## **Recursion with n divided by 2**

Consider:

```
function example(n) {
    if (n <= 1) {
        return;
    }

    example(Math.floor(n / 2));
}
```

Suppose `n = 16`.

```
16 → 8 → 4 → 2 → 1
```

The input is divided by 2 at every call.

The recurrence:

T(n)=T(n/2)+O(1)

How many times can we divide `n` by 2 before reaching 1?

n/(2^k)=1

Therefore:

n=2^k

k=log_2 n

Θ(log n)

The recursion stack also uses O(log n) space.

## **Two recursive calls on half the input**

Now consider:

```
function example(n) {
    if (n <= 1) {
        return;
    }

    example(Math.floor(n / 2));
    example(Math.floor(n / 2));
}
```

Each function call creates two smaller recursive calls.

The recurrence is:

T(n)=2T(n/2)+O(1)

Let's understand the recursion tree.

**Recursion tree for n = 8**

                                           8
                            4                            4
                       2          2                  2        2
                    1     1    1      1           1     1   1     1
                    
**Number of calls at each level**

| Level | Calls |
| ----- | ----- |
| 0     | 1     |
| 1     | 2     |
| 2     | 4     |
| 3     | 8     |

Total calls = 1 + 2 + 4 + 8 = 15.

For `n = 8`, there are 8 leaves.

In general, the total number of calls grows proportionally to:

1+2+4+...+n

This is a geometric series.

Its total is proportional to `n`.

Therefore:

Theta(n)

This is an important distinction:

- One recursive call on half the input: Θ(log n).
- Two recursive calls on half the input, with constant work per call: Θ(n).

## **Two recursive calls on half the input with linear work**

Consider:

```
function example(n) {
    if (n <= 1) {
        return;
    }

    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    example(Math.floor(n / 2));
    example(Math.floor(n / 2));
}
```

The recurrence:

T(n)=2T(n/2)+O(n)

At each level, the total work is:

| Level | Number of calls | Work per call | Total work |
| ----- | --------------- | ------------- | ---------- |
| 0     | 1               | n             | n          |
| 1     | 2               | n/2           | n          |
| 2     | 4               | n/4           | n          |
| 3     | 8               | n/8           | n          |

Each level performs approximately `n` work.

There are O(log n) levels.

Therefore:

Theta(n log n)

This is the same recurrence used by Merge Sort.

# **Four important recurrence patterns**

| Recurrence              | Time complexity |
| ----------------------- | --------------- |
| (T(n)=T(n-1)+O(1)\\)    | Θ(n)            |
| (T(n)=T(n/2)+O(1)\\)    | Θ(log n)        |
| (T(n)=2T(n/2)+O(1)\\)   | Θ(n)            |
| (T(n)=2T(n/2)+O(n)\\)   | Θ(n log n)      |

## **One more important pattern: T(n) = T(n - 1) + O(n)**

Consider:

```
function example(n) {
    if (n <= 1) {
        return;
    }

    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    example(n - 1);
}
```

The recurrence:

T(n)=T(n-1)+O(n)

Expand:

n+(n-1)+(n-2)+...+1

Using the sum formula:

(n(n+1))/2

Therefore:

Theta(n^2)

# **Practice problems with recurrence relations**

**Question 1. What is the time complexity?**

function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; f(n - 1);\
}

O(1)

O(log n)

O(n)

O(n²)

**Question 2. What is the time complexity?**

function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; f(Math.floor(n / 2));\
}

O(1)

O(log n)

O(n)

O(n log n)

**Question 3. What is the time complexity?**

function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; f(n / 2);\
&#x20; f(n / 2);\
}

O(log n)

O(n)

O(n log n)

O(n²)

**Question 4. What is the time complexity?**

function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; for (let i = 0; i < n; i++) console.log(i);\
&#x20; f(n / 2);\
&#x20; f(n / 2);\
}

O(n)

O(n log n)

O(n²)

O(log n)

**Question 5. What is the time complexity?**

function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; for (let i = 0; i < n; i++) console.log(i);\
&#x20; f(n - 1);\
}

O(n)

O(log n)

O(n²)

O(n log n)

## **Answers: Recurrence relations**

1\. Question 1: O(n)

`n` decreases by 1 in every recursive call.

T(n)=T(n-1)+O(1)

2\. Question 2: O(log n)

`n` is divided by 2 in every recursive call.

T(n)=T(n/2)+O(1)

3\. Question 3: O(n)

&#x20;  Two recursive calls operate on half the input.

T(n)=2T(n/2)+O(1)

4\. Question 4: O(n log n)

&#x20;  Each recursion level performs O(n) total work. There are O(log n) levels.

T(n)=2T(n/2)+O(n)

5\. Question 5: O(n²)

&#x20;  The function performs decreasing amounts of work:

n+(n-1)+(n-2)+...+1

&#x20;  Therefore, the complexity is Θ(n²).

# **Master Theorem**

The Master Theorem helps calculate the time complexity of many divide-and-conquer algorithms without expanding every recursive call.

It applies to recurrences of this form:

T(n)=aT(n/b)+f(n)

Understand the three variables:

| Variable | Meaning                                |
| -------- | -------------------------------------- |
| a        | Number of recursive calls              |
| b        | Factor by which input size decreases   |
| f(n)     | Work performed outside recursive calls |

Example:

T(n)=2T(n/2)+O(n)

- a = 2
- b = 2
- f(n) = n

Now calculate:

n^(log_b a)

n^(log_2 2)=n

Compare `f(n)` with n^(log_b a).

There are three main cases.

## **Case 1: Recursive work dominates**

If:

f(n)=O(n^(log_b a-epsilon))

for some constant epsilon>0, then:

T(n)=Theta(n^(log_b a))

Example:

T(n)=2T(n/2)+O(1)

Here:

- a = 2
- b = 2
- f(n) = 1

Calculate:

n^(log_2 2)=n

Constant work is smaller than `n`.

Answer:

Theta(n)

## **Case 2: Both contribute equally**

If:

f(n)=Theta(n^(log_b a))

then:

T(n)=Theta(n^(log_b a) log n)

Example:

T(n)=2T(n/2)+O(n)

Calculate:

n^(log_2 2)=n

Here `f(n)` is also `n`.

Answer:

Theta(n log n)

This is the Merge Sort recurrence.

## **Case 3: Work outside recursion dominates**

If:

f(n)=Omega(n^(log_b a + epsilon))

and the regularity condition holds, then:

(n)=Theta(f(n))

Example:

T(n)=2T(n/2)+O(n^2)

Calculate:

n^(log_2 2)=n

But outside work is n^2, which grows faster.

Answer:

Theta(n^2))

The regularity condition matters in this case. It requires the recursive contribution to remain sufficiently smaller than the outside work. It holds for this example.

## **Master Theorem summary**

| Case | Comparison        | Result                             |
| ---- | ----------------- | ---------------------------------- |
| 1    | f(n) grows slower | Θ(n^log_b(a))                      |
| 2    | Same growth       | Θ(n^log_b(a) log n)                |
| 3    | f(n) grows faster | Θ(f(n)), with regularity condition |

**A practical way to solve these questions**

1. Identify `a`, `b` and `f(n)`.
2. Calculate (n^(log_b a)).
3. Compare it with `f(n)`.
4. Select the matching case.

Important: Master Theorem does not directly solve every recurrence. For example, (T(n)=T(n-1)+n) does not have the required `n/b` form.

# **Master Theorem practice**

Let's work through five examples with answers.

| Recurrence             | Result     | Reason |
| ---------------------- | ---------- | ------ |
| (T(n)=2T(n/2)+1)       | Θ(n)       | Case 1 |
| (T(n)=2T(n/2)+n)       | Θ(n log n) | Case 2 |
| (T(n)=2T(n/2)+n^2)     | Θ(n²)      | Case 3 |
| (T(n)=4T(n/2)+n)       | Θ(n²)      | Case 1 |
| (T(n)=3T(n/2)+n)       | Θ(n^log₂3) | Case 1 |

Let's understand the last two.

### **Example 4**

T(n)=4T(n/2)+n

Here:

- a = 4
- b = 2
- f(n) = n

Calculate:

n^(log_2 4) = n^2

Since `n` grows slower than `n²`, Case 1 applies.

Answer:

Theta(n^2)

### **Example 5**

T(n)=3T(n/2)+n

Calculate:

n^{log_2 3} ~= n^(1.585)

Since `n` grows slower than \\(n^{1.585}\\), Case 1 applies.

Answer:

Theta(n^1.585)

You do not need to memorize every decimal. Understand how to identify the dominant term.

# **Time and space complexity of recursion**

Time and space complexity are different.

Consider:

```
function sum(n) {
    if (n <= 0) {
        return 0;
    }

    return n + sum(n - 1);
}
```

Time complexity:

- There are `n` recursive calls.
- Each call performs constant work.

Theta(n)

Auxiliary space:

- The maximum recursion depth is `n`.
- Each call remains on the call stack until the next call returns.

Theta(n)

Now consider:

```
function sum(n) {
    let total = 0;

    for (let i = 1; i <= n; i++) {
        total += i;
    }

    return total;
}
```

Time complexity:

Theta(n)

Auxiliary space:

O(1)

Both functions take linear time. But their space complexities differ.

| Implementation | Time | Auxiliary space |
| -------------- | ---- | --------------- |
| Recursive sum  | Θ(n) | Θ(n)            |
| Iterative sum  | Θ(n) | O(1)            |

This is an important interview distinction.

# **Mixed complexity problems**

### **Problem 1: Two independent loops**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n; j++) {
        console.log(j);
    }
}
```

First loop: O(n).

Second loop: O(n).

Total:

O(n)+O(n)=O(2n)=O(n)

Space: O(1).

### **Problem 2: Nested loops with different sizes**

```
function example(n, k) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < k; j++) {
            console.log(i, j);
        }
    }
}
```

Outer loop: `n`.

Inner loop: `k`.

Total:

{O(nk)

Space: O(1).

Do not simplify this to O(n²) unless you know `k` grows proportionally to `n`.

### **Problem 3: Nested loops with multiplication**

```
function example(n) {
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= n; j *= 2) {
            console.log(i, j);
        }
    }
}
```

Outer loop: O(n).

Inner loop: O(log n), because `j` doubles.

Total:

O(n log n)

Space: O(1).

### **Problem 4: Recursion with a loop**

```
function example(n) {
    if (n <= 1) return;

    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    example(n / 2);
}
```

Recurrence:

T(n)=T(n/2)+O(n)

Expansion:

n + n/2 + n/4 + n/8 +...

This geometric series is bounded by approximately `2n`.

Answer:

Theta(n)

Auxiliary space: O(log n), because the recursion depth is logarithmic.

# **Practice questions**

**Question 1. T(n) = 4T(n/2) + n. What is the complexity?**\


Θ(n)

Θ(n log n)

Θ(n²)

Θ(n³)

**Question 2. T(n) = 2T(n/2) + n². What is the complexity?**\


Θ(n)

Θ(n log n)

Θ(n²)

Θ(n³)

**Question 3. What is the time complexity?**\
for (let i = 1; i <= n; i \*= 2) {\
&#x20; for (let j = 0; j < n; j++) {\
&#x20;   console.log(i, j);\
&#x20; }\
}

Θ(n)

Θ(log n)

Θ(n log n)

Θ(n²)

**Question 4. What is the auxiliary space complexity?**\
function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; f(Math.floor(n / 2));\
}

O(1)

O(log n)

O(n)

O(n²)

**Question 5. What is the time complexity?**\
function f(n) {\
&#x20; if (n <= 1) return;\
&#x20; for (let i = 0; i < n; i++) console.log(i);\
&#x20; f(n / 2);\
}

Θ(log n)

Θ(n)

Θ(n log n)

Θ(n²)

## **Answers to the 5 practice questions**

### 1.&#x20;T(n)=4T(n/2)+n

Answer: Θ(n²)

Using Master Theorem:

- a=4
- b=2
- f(n)=n

Calculate:

n^(log_b a)=n^(log_2 4)=n^2

Compare (f(n)=n) with (n^2).

Since n grows slower than (n^2), Case 1 applies.

T(n)=Theta(n^2)

### 2.&#x20;T(n)=2T(n/2)+n^2

Answer: Θ(n²)

- a=2
- b=2
- f(n)=n^2

Calculate:

n^(log_2 2) =n

Here, (f(n)=n^2) grows faster than n.

Case 3 applies.

T(n)=Theta(n^2)

### **3. Nested loops**

```
for (let i = 1; i <= n; i *= 2) {
  for (let j = 0; j < n; j++) {
    console.log(i, j);
  }
}
```

Answer: Θ(n log n)

Outer loop:

- `i` doubles each time.
- Values: 1, 2, 4, 8, 16...
- Number of iterations: log_2 n.

Inner loop:

- Runs `n` times for every outer iteration.

Total:

n * log n = Theta(n log n)

### **4. Recursive function**

```
function f(n) {
  if (n <= 1) return;
  f(Math.floor(n / 2));
}
```

Answer: O(log n) auxiliary space

Each recursive call halves `n`.

For example, if `n = 16`:

```
f(16)
  f(8)
    f(4)
      f(2)
        f(1)
```

There are approximately log_2 n recursive calls.

Each call occupies stack memory.

Therefore:

- Time complexity: Θ(log n).
- Auxiliary space: Θ(log n).

### **5. Recursive function with a loop**

```
function f(n) {
  if (n <= 1) return;

  for (let i = 0; i < n; i++) {
    console.log(i);
  }

  f(n / 2);
}
```

Answer: Θ(n) time

Let's calculate the work at each recursive level.

| Recursive call | Loop iterations |
| -------------- | --------------- |
| f(n)           | n               |
| f(n/2)         | n/2             |
| f(n/4)         | n/4             |
| f(n/8)         | n/8             |

Total:

T(n)=n+ n/2 + n/4+ n/8+...

This is a geometric series.

Its total is less than 2n.

Therefore:

T(n)=Theta(n)

The recursion depth is logarithmic, so auxiliary stack space is Θ(log n).

## **Next lesson: Applying O, Ω and Θ correctly**

You have learned their definitions. Now you need to identify them from actual code and input situations.

Consider this linear search:

```
function search(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}
```

Suppose the array contains 100 elements.

- Best case: target is at index 0. One comparison.
- Worst case: target is at index 99 or absent. 100 comparisons.
- Average case: assuming the target is equally likely to appear at any position, roughly 50 comparisons when present.

Now express these using asymptotic notation.

| Case    | Tight bound | Upper bound | Lower bound |
| ------- | ----------- | ----------- | ----------- |
| Best    | Θ(1)        | O(1)        | Ω(1)        |
| Worst   | Θ(n)        | O(n)        | Ω(n)        |
| Average | Θ(n)        | O(n)        | Ω(n)        |

Remember:

- O describes an upper bound.
- Ω describes a lower bound.
- Θ describes a tight bound.

These notations describe growth rates. Best, worst and average describe input situations.

### **Practice: Identify all three bounds**

Consider:

```
function count(n) {
  let total = 0;

  for (let i = 0; i < n; i++) {
    total++;
  }

  return total;
}
```

1. What is the best-case time complexity?
2. What is the worst-case time complexity?
3. What is the tight bound?
4. Is O(n^2) a valid upper bound?
5. Is Omega(1) a valid lower bound?

**Answers:**

1. Θ(n). The loop always runs `n` times.
2. Θ(n). There is no early exit.
3. Θ(n).
4. Yes. O(n^2) is a valid but loose upper bound.
5. Yes. Ω(1) is a valid but loose lower bound.

The important point: a function with tight bound Θ(n) also satisfies O(n²) and Ω(1). But those are not its tight bounds.

## **Mixed complexity analysis**

### **Problem 1. Nested loops with different limits**

```
function example(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      console.log(i, j);
    }
  }
}
```

How many times does the inner statement execute?

- When `i = 0`, it runs 0 times.
- When `i = 1`, it runs 1 time.
- When `i = 2`, it runs 2 times.
- When `i = 3`, it runs 3 times.

Total operations:

0+1+2+...+(n-1)

Using the sum formula:

(n * (n-1)) /2

Ignore constants and lower-order terms.

Time: Θ(n²)

Auxiliary space: Θ(1). Only two loop variables are used.

### **Problem 2. Nested loops with independent limits**

```
function example(n, k) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < k; j++) {
      console.log(i, j);
    }
  }
}
```

- Outer loop: `n` iterations.
- Inner loop: `k` iterations per outer iteration.

T(n,k)=n * k 

Time: Θ(nk)

Auxiliary space: Θ(1).

Do not simplify this to O(n²). We do not know whether `n` and `k` are equal.

### **Problem 3. Nested loops with a changing variable**

```
function example(n) {
  for (let i = 1; i < n; i *= 2) {
    for (let j = 0; j < i; j++) {
      console.log(i, j);
    }
  }
}
```

The outer loop takes approximately:

log_2 n

But the inner loop does not run `n` times every time.

Its iteration counts are:

1+2+4+8+...+n

This geometric series totals less than (2n).

Time: Θ(n)

Auxiliary space: Θ(1).

This is an important distinction. Do not automatically multiply the maximum outer and inner iteration counts.

### **Problem 4. Creating and returning an array**

```
function createArray(n) {
  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(i);
  }

  return result;
}
```

- Loop runs `n` times.
- Each `push()` takes amortized O(1).
- The result stores `n` elements.

Time: Θ(n).

Auxiliary space: Θ(1), excluding the returned array.

Output space: Θ(n).

Total space: Θ(n).

### **Problem 5. Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`

```
function commonElements(arr1, arr2) {
  return arr1.filter(item => arr2.includes(item));
}
```

Assume:

- `arr1` contains `n` elements.
- `arr2` contains `k` elements.

Analysis:

- `filter()` visits all `n` elements.
- Each `includes()` takes up to O(k).
- `filter()` creates a result array of up to `n` elements.

Time complexity:

Theta(nk)

Auxiliary space excluding output: Θ(1) for this callback.

Output space: O(n).

Total space: O(n).

A Set-based solution improves the expected time to O(n+k), with O(k) extra space.

## **Your next five interview questions**

Study these carefully. We will solve them step by step.

1. An outer loop runs `n` times. An inner loop runs `n/2` times. What is the time complexity?
2. A loop starts at `n` and repeatedly divides `i` by 3 until `i` becomes 1. What is its time complexity?
3. A function creates two arrays, one of size `n` and another of size `k`. What is the total space complexity?
4. A recursive function makes two recursive calls, each with input size `n/2`, and performs O(1) work outside those calls. Find its time complexity.
5. A function uses `arr.includes()` inside a loop that runs `n` times. The array contains `n` elements. Find the worst-case time complexity.

## **Answers to the 5 interview questions**

### **1. Outer loop runs n times. Inner loop runs n/2 times.**

Total operations:

n * (n/2) = (n^2)/2

Ignore the constant factor.

Answer: Θ(n²)

### **2. Loop repeatedly divides i by 3.**

```
for (let i = n; i > 1; i = Math.floor(i / 3)) {
  console.log(i);
}
```

Values of `i`:

```
81 → 27 → 9 → 3 → 1
```

Each iteration divides the value by 3.

log_3 n

Answer: Θ(log n)

The logarithm's base does not affect Big O or Θ.

### **3. Two arrays of sizes n and k**

```
const arr1 = new Array(n);
const arr2 = new Array(k);
```

Space required:

n+k

Answer: Θ(n+k)

Do not write Θ(n) unless you know `k` is bounded by a constant multiple of `n`.

### **4. Two recursive calls, each with input n/2**

```
function example(n) {
  if (n <= 1) return;

  example(n / 2);
  example(n / 2);
}
```

Recurrence:

T(n)=2T(n/2)+O(1)

Using Master Theorem:

- a=2
- b=2
- f(n)=O(1)

n^(log_2 2)=n

The outside work is smaller than `n`.

Therefore:

Answer: Θ(n)

The recursion tree has approximately `n` leaf calls, and the total number of calls is Θ(n).

Auxiliary stack space: Θ(log n), because each branch has logarithmic depth.

### **5.&#x20;**`includes()`**&#x20;inside a loop**

```
function example(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr.includes(target)) {
      console.log(i);
    }
  }
}
```

Assume the array has `n` elements.

- Outer loop: `n` iterations.
- `includes()`: worst-case O(n) per iteration.

n * n=n^2

Answer: Θ(n²)

Auxiliary space: Θ(1).

## **Data structures and their complexity**

Before moving to DSA problem-solving, you need to understand how JavaScript stores and accesses data.

We'll cover these structures:

1. Arrays
2. Strings
3. Objects
4. Sets
5. Maps
6. Stacks
7. Queues
8. Linked lists

For each one, we'll cover:

- What it is and how it works.
- How to implement it in JavaScript.
- Common operations.
- Time and space complexity.
- When to use it in coding interviews.

Let's start with arrays.

## **Arrays**

An array stores multiple values in an ordered collection.

```
const numbers = [10, 20, 30, 40, 50];
```

Each element has an index starting from zero.

| Index | Value |
| ----- | ----- |
| 0     | 10    |
| 1     | 20    |
| 2     | 30    |
| 3     | 40    |
| 4     | 50    |

### **Common array operations**

| Operation             | JavaScript     | Typical time   |
| --------------------- | -------------- | -------------- |
| Access                | `arr[2]`       | O(1)           |
| Update                | `arr[2] = 100` | O(1)           |
| Add at end            | `push()`       | O(1) amortized |
| Remove from end       | `pop()`        | O(1)           |
| Add at beginning      | `unshift()`    | O(n)           |
| Remove from beginning | `shift()`      | O(n)           |
| Search                | `includes()`   | O(n)           |
| Find index            | `indexOf()`    | O(n)           |

Why does `unshift()` take O(n)?

Consider:

```
const arr = [10, 20, 30];
arr.unshift(5);
```

JavaScript needs to make room at the beginning by shifting existing elements.

```
Before: [10, 20, 30]
After:  [ 5, 10, 20, 30]
```

It shifts multiple elements, so the operation takes O(n) time.

### **Important interview question**

Why does accessing `arr[3]` take O(1), but searching with `arr.includes(40)` takes O(n)?

Answer:

- Index access directly retrieves the element at a known position.
- Searching checks elements until it finds the target or reaches the end.

This difference is fundamental to array-based interview problems.

## **Array manipulation techniques**

Arrays are among the most common topics in coding interviews.

Before solving complex problems, learn these four techniques:

1. Traversal
2. Two pointers
3. Frequency counting
4. Prefix sums

### **Array traversal**

Traversal means visiting each element of an array.

```
const arr = [10, 20, 30, 40];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
```

Output:

```
10
20
30
40
```

Time complexity: O(n).

Auxiliary space: O(1).

You can also use `for...of`:

```
for (const value of arr) {
  console.log(value);
}
```

Use indexed loops when you need the element's position or want to modify elements by index.

### **Two pointers technique**

Two pointers means using two index variables to solve a problem efficiently.

Common approaches:

- One pointer starts at the beginning.
- Another starts at the end.
- Move them towards each other based on a condition.

Example: Reverse an array.

Input:

```
[10, 20, 30, 40, 50]
```

Code:

```
function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }

  return arr;
}

console.log(reverseArray([10, 20, 30, 40, 50]));
```

Output:

```
[50, 40, 30, 20, 10]
```

How it works:

| Step | Left | Right | Action         |
| ---- | ---- | ----- | -------------- |
| 1    | 0    | 4     | Swap 10 and 50 |
| 2    | 1    | 3     | Swap 20 and 40 |
| 3    | 2    | 2     | Stop           |

Time complexity: O(n).

Auxiliary space: O(1).

Compare this with creating a new reversed array. The two-pointer approach modifies the original array without allocating another array.

### **Frequency counting**

Frequency counting means counting how many times each value appears.

Example:

```
const arr = [10, 20, 10, 30, 20, 10];

const frequency = {};

for (const num of arr) {
  frequency[num] = (frequency[num] || 0) + 1;
}

console.log(frequency);
```

Output:

```
{
  "10": 3,
  "20": 2,
  "30": 1
}
```

Explanation:

- First `10`: count becomes 1.
- Second `10`: count becomes 2.
- Third `10`: count becomes 3.

The expression:

```
frequency[num] = (frequency[num] || 0) + 1;
```

means:

- If the value already exists, use its current count.
- Otherwise, start from zero.
- Add one.

Time complexity: O(n) expected.

Space complexity: O(d), where `d` is the number of distinct values.

This technique is useful for:

- Finding duplicate elements.
- Finding the most frequent element.
- Checking whether two strings are anagrams.
- Counting character occurrences.

### **Prefix sums**

A prefix sum stores the cumulative sum of elements.

Consider:

```
const arr = [2, 4, 6, 8, 10];
```

Build the prefix sum:

```
function buildPrefixSum(arr) {
  const prefix = [];
  let sum = 0;

  for (const num of arr) {
    sum += num;
    prefix.push(sum);
  }

  return prefix;
}

console.log(buildPrefixSum(arr));
```

Output:

```
[2, 6, 12, 20, 30]
```

Each position stores the sum of all elements from index 0 to that position.

For example:

- `prefix[0] = 2`
- `prefix[1] = 2 + 4 = 6`
- `prefix[2] = 2 + 4 + 6 = 12`

**Why is this useful?**

Suppose you need the sum from index 1 to index 3.

Original array:

```
[2, 4, 6, 8, 10]
```

The answer is:

4+6+8=18

Using prefix sums:

prefix[3]-prefix[0]=20-2=18

After building the prefix array, each range-sum query takes O(1).

| Operation           | Complexity |
| ------------------- | ---------- |
| Build prefix sums   | O(n)       |
| One range-sum query | O(1)       |
| Space               | O(n)       |

For a range from index `left` to `right`:

```
function rangeSum(prefix, left, right) {
  if (left === 0) {
    return prefix[right];
  }

  return prefix[right] - prefix[left - 1];
}
```

## **Practice questions with answers**

### **Question 1. Find the largest element**

```
function findLargest(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

console.log(findLargest([12, 45, 7, 89, 23]));
```

Answer: `89`

Time: O(n).

Auxiliary space: O(1).

### **Question 2. Count even numbers**

```
function countEven(arr) {
  let count = 0;

  for (const num of arr) {
    if (num % 2 === 0) {
      count++;
    }
  }

  return count;
}

console.log(countEven([1, 2, 3, 4, 5, 6]));
```

Answer: `3`

Time: O(n).

Auxiliary space: O(1).

### **Question 3. Find the second-largest distinct element**

```
function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num !== largest) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 40, 20, 40, 30]));
```

Answer: `30`

Time: O(n).

Auxiliary space: O(1).

The code handles duplicate maximum values and returns `null` if no second distinct value exists.

### **Question 4. Find duplicates using a Set**

```
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const num of arr) {
    if (seen.has(num)) {
      duplicates.add(num);
    } else {
      seen.add(num);
    }
  }

  return [...duplicates];
}

console.log(findDuplicates([1, 2, 3, 2, 4, 1, 5]));
```

Answer:

```
[2, 1]
```

Time: O(n) expected.

Auxiliary space: O(n).

## **What you need to understand before moving on**

- Traversal visits every element.
- Two pointers reduce unnecessary repeated work.
- Frequency counting uses an object or Map to track occurrences.
- Prefix sums make repeated range-sum queries efficient.

## **Strings in JavaScript**

A string is a sequence of characters.

```
const name = "Google";
```

Each character has an index.

| Index | Character |
| ----- | --------- |
| 0     | G         |
| 1     | o         |
| 2     | o         |
| 3     | g         |
| 4     | l         |
| 5     | e         |

### **Important string operations**

| Operation            | Example              | Typical time |
| -------------------- | -------------------- | ------------ |
| Access character     | `str[0]`             | O(1)         |
| Get length           | `str.length`         | O(1)         |
| Convert to lowercase | `str.toLowerCase()`  | O(n)         |
| Search               | `str.includes("oo")` | O(n)         |
| Find position        | `str.indexOf("g")`   | O(n)         |
| Extract substring    | `str.slice(0, 3)`    | O(n)         |
| Split into array     | `str.split("")`      | O(n)         |

JavaScript strings are immutable.

Immutable means you cannot directly change an existing string character.

```
let word = "Hello";

word[0] = "Y";

console.log(word);
```

Output:

```
Hello
```

To create a changed string:

```
word = "Y" + word.slice(1);

console.log(word);
```

Output:

```
Yello
```

### **Reverse a string**

Problem: Reverse `"google"`.

```
function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log(reverseString("google"));
```

Output:

```
elgoog
```

Time complexity: O(n).

Space complexity: O(n) for the resulting string.

Another approach:

```
function reverseString(str) {
  return str.split("").reverse().join("");
}
```

This uses:

- `split("")`: converts the string into an array.
- `reverse()`: reverses the array.
- `join("")`: combines characters into a string.

### **Check whether a string is a palindrome**

A palindrome reads the same forward and backward.

Examples:

- `madam`
- `level`
- `racecar`

Code:

```
function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
```

Output:

```
true
false
```

Time complexity:

- Best case: O(1), if the first comparison fails.
- Worst case: O(n).

Auxiliary space: O(1).

This is a two-pointer technique applied to strings.

### **Character frequency**

Problem: Count how many times each character appears.

Input: `"banana"`

```
function characterFrequency(str) {
  const frequency = {};

  for (const char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  return frequency;
}

console.log(characterFrequency("banana"));
```

Output:

```
{
  b: 1,
  a: 3,
  n: 2
}
```

Time complexity: O(n) expected.

Space complexity: O(d), where `d` is the number of distinct characters.

### **Check whether two strings are anagrams**

Anagrams contain the same characters with the same frequencies, but in a different order.

Examples:

- `listen` and `silent`: anagrams.
- `hello` and `world`: not anagrams.

Solution using frequency counting:

```
function areAnagrams(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const frequency = {};

  for (const char of str1) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  for (const char of str2) {
    if (!frequency[char]) {
      return false;
    }

    frequency[char]--;
  }

  return true;
}

console.log(areAnagrams("listen", "silent"));
console.log(areAnagrams("hello", "world"));
```

Output:

```
true
false
```

Time complexity: O(n) expected.

Auxiliary space: O(d).

This implementation treats uppercase and lowercase as different characters. It also assumes ordinary character indexing is suitable for the input. Unicode characters such as some emoji require more careful handling.

## **Sliding window technique**

Sliding window is an important interview technique for array and string problems.

It helps you avoid repeatedly calculating the same values.

### **Problem: Maximum sum of any 3 consecutive elements**

Input:

```
const arr = [2, 1, 5, 1, 3, 2];
```

We need to find the maximum sum of three consecutive elements.

Possible windows:

| Window  | Sum |
| ------- | --- |
| 2, 1, 5 | 8   |
| 1, 5, 1 | 7   |
| 5, 1, 3 | 9   |
| 1, 3, 2 | 6   |

Answer: `9`.

### **Approach 1. Brute force**

```
function maxSum(arr, k) {
  let maximum = -Infinity;

  for (let i = 0; i <= arr.length - k; i++) {
    let sum = 0;

    for (let j = i; j < i + k; j++) {
      sum += arr[j];
    }

    maximum = Math.max(maximum, sum);
  }

  return maximum;
}

console.log(maxSum([2, 1, 5, 1, 3, 2], 3));
```

Time complexity: O(n × k).

Auxiliary space: O(1).

### **Approach 2. Sliding window**

Instead of calculating each window from scratch:

1. Calculate the first window's sum.
2. Remove the element leaving the window.
3. Add the new element entering the window.
4. Update the maximum.

```
function maxSum(arr, k) {
  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  let maximum = sum;

  for (let i = k; i < arr.length; i++) {
    sum = sum - arr[i - k] + arr[i];

    maximum = Math.max(maximum, sum);
  }

  return maximum;
}

console.log(maxSum([2, 1, 5, 1, 3, 2], 3));
```

Output:

```
9
```

Time: O(n)

Auxiliary space: O(1).

The improvement comes from avoiding repeated addition.

**How the window moves**

Input: [2, 1, 5, 1, 3, 2], window size: 3

### **2**

### **1**

### **5**

1

3

2

First window: 2 + 1 + 5 = 8

2

### **1**

### **5**

### **1**

3

2

Next window: remove 2, add 1. Sum = 7

2

1

### **5**

### **1**

### **3**

2

Next window: remove 1, add 3. Sum = 9

2

1

5

### **1**

### **3**

### **2**

**Maximum sum = 9**

## **Practice questions with answers**

### **Question 1. Count vowels**

Input: `"google"`

```
function countVowels(str) {
  let count = 0;

  for (const char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("google"));
```

Answer: `3`

Time: O(n).

Auxiliary space: O(n) for the lowercase copy in this implementation.

### **Question 2. Find the first non-repeating character**

Input: `"swiss"`

```
function firstNonRepeating(str) {
  const frequency = {};

  for (const char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  for (const char of str) {
    if (frequency[char] === 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeating("swiss"));
```

Answer: `"w"`

Time: O(n) expected.

Space: O(d).

### **Question 3. Maximum sum of two consecutive elements**

Input: `[4, 2, 7, 1, 8, 3]`

```
function maxPairSum(arr) {
  let maximum = -Infinity;

  for (let i = 0; i < arr.length - 1; i++) {
    maximum = Math.max(maximum, arr[i] + arr[i + 1]);
  }

  return maximum;
}

console.log(maxPairSum([4, 2, 7, 1, 8, 3]));
```

Answer: `9`, from `1 + 8`.

Time: O(n).

Auxiliary space: O(1).

## **Objects, Maps and Sets in JavaScript**

These three structures help you store, organize and retrieve data efficiently.

### **Objects**

An object stores data as key-value pairs.

```
const employee = {
  name: "Rahul",
  age: 25,
  role: "Developer"
};
```

Here:

- `name`, `age`, and `role` are keys.
- `"Rahul"`, `25`, and `"Developer"` are values.

**Access values**

```
console.log(employee.name);
console.log(employee["age"]);
```

Output:

```
Rahul
25
```

**Add a property**

```
employee.salary = 50000;
```

**Update a property**

```
employee.age = 26;
```

**Delete a property**

```
delete employee.role;
```

**Check whether a key exists**

```
console.log("name" in employee);
```

Output: `true`

### **Object complexity**

| Operation             | Typical complexity |
| --------------------- | ------------------ |
| Access property       | O(1)               |
| Insert property       | O(1)               |
| Update property       | O(1)               |
| Delete property       | O(1)               |
| Search through values | O(n)               |
| `Object.keys()`       | O(n)               |
| `Object.values()`     | O(n)               |

Property access and updates are typically O(1) on average. These are expected complexities, not guarantees for every JavaScript engine or input.

### **Example: Count element frequency**

```
function countFrequency(arr) {
  const frequency = {};

  for (const num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
  }

  return frequency;
}

console.log(countFrequency([1, 2, 2, 3, 1, 2]));
```

Output:

```
{
  1: 2,
  2: 3,
  3: 1
}
```

Time: O(n) expected.

Space: O(d), where `d` is the number of distinct values.

### **Map**

A Map also stores key-value pairs, but it provides features beyond ordinary objects.

```
const employeeMap = new Map();

employeeMap.set("name", "Rahul");
employeeMap.set("age", 25);
employeeMap.set("role", "Developer");
```

**Read a value**

```
console.log(employeeMap.get("name"));
```

Output: `Rahul`

**Check whether a key exists**

```
console.log(employeeMap.has("age"));
```

Output: `true`

**Delete a key**

```
employeeMap.delete("role");
```

**Get the number of entries**

```
console.log(employeeMap.size);
```

Output: `2`

**Why use Map instead of an object?**

| Feature                          | Object                                               | Map                                        |
| -------------------------------- | ---------------------------------------------------- | ------------------------------------------ |
| Key types                        | Mainly strings and symbols                           | Any value                                  |
| Number of entries                | No direct size property                              | `.size`                                    |
| Iteration                        | Requires methods such as `Object.entries()`          | Direct iteration                           |
| Insertion order                  | Defined for property enumeration with ordering rules | Insertion order                            |
| Frequent additions and deletions | Works                                                | Designed for frequent key-value operations |

Map operations such as `set()`, `get()` and `has()` have average sublinear access requirements under the JavaScript specification. In typical interview analysis, we treat them as expected O(1).

### **Example: Frequency counting with Map**

```
function countFrequency(arr) {
  const frequency = new Map();

  for (const num of arr) {
    frequency.set(
      num,
      (frequency.get(num) || 0) + 1
    );
  }

  return frequency;
}

console.log(countFrequency([1, 2, 2, 3, 1, 2]));
```

Output:

```
Map {
  1 => 2,
  2 => 3,
  3 => 1
}
```

Time: O(n) expected.

Space: O(d).

### **Set**

A Set stores unique values.

It automatically rejects duplicates.

```
const numbers = new Set();

numbers.add(10);
numbers.add(20);
numbers.add(10);
numbers.add(30);

console.log(numbers);
```

Output:

```
Set {10, 20, 30}
```

The second `10` is not added.

**Common Set operations**

```
numbers.add(40);

console.log(numbers.has(20));

numbers.delete(10);

console.log(numbers.size);
```

You can convert an array into a Set:

```
const arr = [1, 2, 2, 3, 3, 4];

const unique = [...new Set(arr)];

console.log(unique);
```

Output:

```
[1, 2, 3, 4]
```

### **Example: Find duplicates**

```
function hasDuplicates(arr) {
  const seen = new Set();

  for (const num of arr) {
    if (seen.has(num)) {
      return true;
    }

    seen.add(num);
  }

  return false;
}

console.log(hasDuplicates([1, 2, 3, 4, 2]));
console.log(hasDuplicates([1, 2, 3, 4]));
```

Output:

```
true
false
```

Time:

- Best case: O(1).
- Worst case: O(n) for this function, because it may inspect every element.
- Expected case: O(n).

Space: O(n) worst case.

## **Stack**

A Stack follows LIFO.

LIFO means Last In, First Out.

Think of a stack of plates. You place a plate on top and remove the top plate first.

**Stack example**

### **30**

### **20**

### **10**

Bottom

Top

30 is removed first.

Then 20, then 10.

### **Stack operations**

| Operation   | Meaning             | Complexity     |
| ----------- | ------------------- | -------------- |
| `push()`    | Add an element      | O(1) amortized |
| `pop()`     | Remove top element  | O(1)           |
| `peek()`    | Read top element    | O(1)           |
| `isEmpty()` | Check whether empty | O(1)           |

### **Implement a stack using an array**

```
class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    if (this.isEmpty()) return null;
    return this.items.pop();
  }

  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.peek()); // 30
console.log(stack.pop());  // 30
console.log(stack.pop());  // 20
```

### **Where are stacks used?**

- Undo and redo operations.
- Browser navigation history.
- Function calls and recursion.
- Parentheses matching.
- Expression evaluation.
- Depth-first search (DFS).

### **Interview problem: Valid parentheses**

Input:

```
"{[()]}"
```

Output: `true`

Each opening bracket must have a matching closing bracket in the correct order.

```
function isValid(str) {
  const stack = [];
  const pairs = {
    ")": "(",
    "}": "{",
    "]": "["
  };

  for (const char of str) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(isValid("{[()]}")); // true
console.log(isValid("{[(])}")); // false
```

Time complexity: O(n).

Space complexity: O(n).

Why do we use a stack? The most recently opened bracket must be closed first.

## **Queue**

A Queue follows FIFO.

FIFO means First In, First Out.

Think of a line at a ticket counter. The first person to join the line gets served first.

**Queue example**

### **10**

First

### **20**

### **30**

Last

Dequeue ←

Enqueue →

10 leaves first. New elements join at the rear.

### **Queue operations**

| Operation | Meaning             | Typical complexity                |
| --------- | ------------------- | --------------------------------- |
| Enqueue   | Add at rear         | O(1)                              |
| Dequeue   | Remove from front   | O(1) with suitable implementation |
| Peek      | Read front          | O(1)                              |
| isEmpty   | Check whether empty | O(1)                              |

Important: Using `array.shift()` for dequeue takes O(n), because the remaining elements need to shift. For efficient queues, use a head index.

### **Implement a queue using an array**

```
class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  enqueue(value) {
    this.items.push(value);
  }

  dequeue() {
    if (this.isEmpty()) return null;

    const value = this.items[this.head];
    this.head++;

    return value;
  }

  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.head];
  }

  isEmpty() {
    return this.head >= this.items.length;
  }
}

const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.dequeue()); // 10
console.log(queue.dequeue()); // 20
console.log(queue.peek());    // 30
```

This implementation avoids shifting elements during dequeue. It does retain removed elements in the underlying array, so a production implementation should periodically compact the array or use a circular buffer.

### **Where are queues used?**

- Task scheduling.
- Printer job management.
- Customer service systems.
- Message processing.
- Breadth-first search (BFS).
- Request handling.

## **8. Stack vs Queue**

| Feature     | Stack | Queue   |
| ----------- | ----- | ------- |
| Principle   | LIFO  | FIFO    |
| Add         | Push  | Enqueue |
| Remove      | Pop   | Dequeue |
| Removal end | Top   | Front   |
| Common use  | DFS   | BFS     |

## **9. Linked List**

A Linked List stores elements in nodes.

Each node contains:

1. A value.
2. A reference to the next node.

Unlike an array, elements do not need to occupy consecutive memory locations.

**Singly linked list**

### **10**

Node 1

### **20**

Node 2

### **30**

Node 3

null

### **Implement a linked list**

First, create a Node class.

```
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
```

Create three nodes:

```
const first = new Node(10);
const second = new Node(20);
const third = new Node(30);

first.next = second;
second.next = third;
```

The connections are:

```
10 → 20 → 30 → null
```

### **Traverse the linked list**

```
function printList(head) {
  let current = head;

  while (current !== null) {
    console.log(current.value);
    current = current.next;
  }
}

printList(first);
```

Output:

```
10
20
30
```

### **Array vs Linked List**

| Operation                 | Array                 | Singly linked list |
| ------------------------- | --------------------- | ------------------ |
| Access by index           | O(1)                  | O(n)               |
| Search                    | O(n)                  | O(n)               |
| Insert at beginning       | O(n)                  | O(1)               |
| Delete at beginning       | O(n)                  | O(1)               |
| Insert after known node   | O(n) to find position | O(1)               |
| Extra storage per element | No next pointer       | Next pointer       |

The linked list's O(1) insertion assumes you already have the reference to the relevant node.

### **Where are linked lists used?**

- Implementing stacks and queues.
- Managing sequences with frequent insertions and deletions.
- LRU cache implementations.
- Some memory-management structures.

## **Quick revision**

| Data structure | Main purpose                          |
| -------------- | ------------------------------------- |
| Array          | Ordered collection, fast index access |
| Object         | Key-value storage                     |
| Map            | Flexible key-value storage            |
| Set            | Unique values                         |
| Stack          | Last In, First Out                    |
| Queue          | First In, First Out                   |
| Linked List    | Nodes connected through references    |

## **Practice assessment**

**Question 1.** Which data structure removes the most recently inserted element first?

Answer: Stack. It follows LIFO.

**Question 2.** Which data structure helps remove duplicate values from an array?

Answer: Set.

**Question 3.** Why is `arr.shift()` generally O(n)?

Answer: Remaining elements need to shift towards the beginning.

**Question 4.** Which data structure is commonly used in BFS?

Answer: Queue.

**Question 5.** Why is linked-list index access O(n)?

Answer: You must traverse nodes from the head until you reach the required position.

**Question 6.** What is the expected time complexity of `map.get(key)`?

Answer: O(1) expected for typical implementations.

**Question 7.** Which data structure is useful for checking balanced parentheses?

Answer: Stack.

**Question 8.** Which data structure stores only unique values?

Answer: Set.

## **Coding interview practice**

# **Level 1: Easy problems**

## **Problem 1. Find the second-largest distinct element**

Input:

```
[12, 35, 1, 10, 34, 35]
```

Expected output:

```
34
```

### **Approach**

Maintain two variables:

- `largest`: Largest element found so far.
- `secondLargest`: Second-largest distinct element.

Whenever you find a new largest value, move the previous largest into second place.

### **Solution**

```
function secondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num !== largest) {
      secondLargest = num;
    }
  }

  return secondLargest === -Infinity ? null : secondLargest;
}

console.log(secondLargest([12, 35, 1, 10, 34, 35]));
```

Output: `34`

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Problem 2. Move all zeros to the end**

Input:

```
[0, 1, 0, 3, 12]
```

Expected output:

```
[1, 3, 12, 0, 0]
```

### **Approach: Two pointers**

Use one pointer to track the position where the next non-zero element belongs.

```
function moveZeros(arr) {
  let position = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[position] = arr[i];
      position++;
    }
  }

  while (position < arr.length) {
    arr[position] = 0;
    position++;
  }

  return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
```

Output:

```
[1, 3, 12, 0, 0]
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

The relative order of non-zero elements stays unchanged.

## **Problem 3. Find the missing number**

An array contains distinct numbers from 0 to n, with one number missing.

Input:

```
[3, 0, 1]
```

Expected output: `2`

### **Approach: Sum formula**

The expected sum of numbers from 0 to n is:

(n * (n+1))/2

Subtract the actual array sum.

```
function missingNumber(arr) {
  const n = arr.length;
  const expectedSum = n * (n + 1) / 2;

  let actualSum = 0;

  for (const num of arr) {
    actualSum += num;
  }

  return expectedSum - actualSum;
}

console.log(missingNumber([3, 0, 1]));
```

Output: `2`

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Assumption: The input contains distinct integers from 0 through n, with exactly one missing.

## **Problem 4. Check whether two strings are anagrams**

Input:

```
"listen"
"silent"
```

Expected output: `true`

### **Approach: Character frequency**

Count characters in the first string. Decrease those counts using the second string.

```
function isAnagram(s1, s2) {
  if (s1.length !== s2.length) {
    return false;
  }

  const frequency = {};

  for (const char of s1) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  for (const char of s2) {
    if (!frequency[char]) {
      return false;
    }

    frequency[char]--;
  }

  return true;
}

console.log(isAnagram("listen", "silent"));
```

Output: `true`

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct characters.

This version is case-sensitive.

## **Problem 5. Find the maximum sum of a subarray of size k**

Input:

```
arr = [2, 1, 5, 1, 3, 2]
k = 3
```

Expected output: `9`

### **Approach: Sliding window**

Calculate the first window's sum. Then subtract the outgoing element and add the incoming element.

```
function maxSubarraySum(arr, k) {
  if (k <= 0 || k > arr.length) {
    return null;
  }

  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  let maximum = sum;

  for (let i = k; i < arr.length; i++) {
    sum = sum - arr[i - k] + arr[i];
    maximum = Math.max(maximum, sum);
  }

  return maximum;
}

console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3));
```

Output: `9`

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

# **Level 2: Medium problems**

## **Problem 6. Two Sum**

Important interview problem

Given an array and a target, return the indices of two elements whose sum equals the target.

Input:

```
arr = [2, 7, 11, 15]
target = 9
```

Expected output:

```
[0, 1]
```

Because:

2+7=9

### **Approach 1: Brute force**

```
function twoSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}
```

Time: O(n²).

Auxiliary space: O(1), excluding the returned pair.

### **Approach 2: Using Map**

Instead of checking every pair, store previously visited values and their indices.

```
function twoSum(arr, target) {
  const seen = new Map();

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(arr[i], i);
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
```

Output:

```
[0, 1]
```

Why does this work?

For the first element:

- Current value = 2.
- Target = 9.
- Required complement = 7.
- 7 is not in the Map.
- Store `2 → 0`.

For the second element:

- Current value = 7.
- Required complement = 2.
- The Map already contains 2 at index 0.
- Return `[0, 1]`.

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

## **Problem 7. Longest substring without repeating characters**

Input:

```
"abcabcbb"
```

Expected output:

```
3
```

The longest substring without repeated characters is `"abc"`.

### **Approach: Sliding window + Set**

```
function longestUniqueSubstring(str) {
  const seen = new Set();

  let left = 0;
  let maximum = 0;

  for (let right = 0; right < str.length; right++) {
    while (seen.has(str[right])) {
      seen.delete(str[left]);
      left++;
    }

    seen.add(str[right]);

    maximum = Math.max(maximum, right - left + 1);
  }

  return maximum;
}

console.log(longestUniqueSubstring("abcabcbb"));
```

Output: `3`

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct characters in the current window.

Why O(n), even though there is a `while` loop inside a `for` loop?

Each character enters the window once and leaves it at most once. Therefore, the total pointer movements are linear.

## **Complexity revision**

| Problem                  | Technique            | Time          | Auxiliary space |
| ------------------------ | -------------------- | ------------- | --------------- |
| Second largest           | Single traversal     | O(n)          | O(1)            |
| Move zeros               | Two pointers         | O(n)          | O(1)            |
| Missing number           | Sum formula          | O(n)          | O(1)            |
| Anagram                  | Frequency counting   | O(n)          | O(d)            |
| Maximum subarray sum     | Sliding window       | O(n)          | O(1)            |
| Two Sum                  | Map                  | O(n) expected | O(n)            |
| Longest unique substring | Sliding window + Set | O(n) expected | O(d)            |

# **Level 3 coding problems**

## **1. Recursion: Reverse a string**

Input: `"hello"`

Expected output: `"olleh"`

### **Solution**

```
function reverseString(str) {
  if (str.length <= 1) {
    return str;
  }

  return reverseString(str.slice(1)) + str[0];
}

console.log(reverseString("hello"));
```

### **How it works**

```
reverseString("hello")
  reverseString("ello") + "h"
    reverseString("llo") + "e"
      reverseString("lo") + "l"
        reverseString("o") + "l"
```

The recursive calls reach `"o"`, then return the characters in reverse order.

Complexity:

- Time: O(n²) in this implementation because `slice()` and string concatenation copy data across recursive calls.
- Auxiliary space: O(n) recursion depth, with additional string allocation.

An iterative two-pointer solution is more space-efficient.

## **2. Recursion: Check palindrome**

Input: `"madam"`

Expected output: `true`

```
function isPalindrome(str, left = 0, right = str.length - 1) {
  if (left >= right) {
    return true;
  }

  if (str[left] !== str[right]) {
    return false;
  }

  return isPalindrome(str, left + 1, right - 1);
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
```

Output:

```
true
false
```

Complexity:

- Best time: O(1), if the first comparison fails.
- Worst time: O(n).
- Auxiliary space: O(n) worst case due to recursion.

## **3. Binary search**

Binary search works on a sorted array.

Input:

```
const arr = [10, 20, 30, 40, 50, 60, 70];
const target = 50;
```

Expected output: `4`.

### **Solution**

```
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

console.log(binarySearch([10, 20, 30, 40, 50, 60, 70], 50));
```

Output: `4`

### **Dry run**

| Step | Left | Right | Mid | Value |
| ---- | ---- | ----- | --- | ----- |
| 1    | 0    | 6     | 3   | 40    |
| 2    | 4    | 6     | 5   | 60    |
| 3    | 4    | 4     | 4   | 50    |

Found at index 4.

Complexity:

- Best time: O(1).
- Worst time: O(log n).
- Auxiliary space: O(1).

## **4. Find the first occurrence using binary search**

Input:

```
[1, 2, 2, 2, 3, 4]
```

Target: `2`

Expected output: `1`.

Ordinary binary search might return any matching index. Here, we need the first occurrence.

```
function firstOccurrence(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let answer = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      answer = mid;
      right = mid - 1;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
}

console.log(firstOccurrence([1, 2, 2, 2, 3, 4], 2));
```

Output: `1`.

Time: O(log n).

Auxiliary space: O(1).

The key idea is to keep searching the left half after finding a match.

## **5. Merge two sorted arrays**

Input:

```
arr1 = [1, 3, 5]
arr2 = [2, 4, 6]
```

Expected output:

```
[1, 2, 3, 4, 5, 6]
```

### **Solution**

```
function mergeSortedArrays(arr1, arr2) {
  let i = 0;
  let j = 0;
  const result = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    result.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    result.push(arr2[j]);
    j++;
  }

  return result;
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
```

Output:

```
[1, 2, 3, 4, 5, 6]
```

Complexity:

- Time: O(n + m).
- Auxiliary space: O(n + m) for the output array.

This is the merging technique used in Merge Sort.

## **6. Sorting variation: Sort an array of 0s, 1s and 2s**

Input:

```
[2, 0, 2, 1, 1, 0]
```

Expected output:

```
[0, 0, 1, 1, 2, 2]
```

This is commonly known as the Dutch National Flag problem.

Use three pointers:

- `low`: boundary for zeros.
- `mid`: current element.
- `high`: boundary for twos.

```
function sortColors(arr) {
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;

  while (mid <= high) {
    if (arr[mid] === 0) {
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      low++;
      mid++;
    } else if (arr[mid] === 1) {
      mid++;
    } else {
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      high--;
    }
  }

  return arr;
}

console.log(sortColors([2, 0, 2, 1, 1, 0]));
```

Output:

```
[0, 0, 1, 1, 2, 2]
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Important: When you swap a 2 with the high element, do not increment `mid` immediately. The incoming element has not yet been checked.

## **Interview revision**

| Problem                    | Technique                | Time complexity |
| -------------------------- | ------------------------ | --------------- |
| Reverse string recursively | Recursion                | O(n²)           |
| Recursive palindrome       | Two pointers + recursion | O(n)            |
| Binary search              | Divide and conquer       | O(log n)        |
| First occurrence           | Modified binary search   | O(log n)        |
| Merge sorted arrays        | Two pointers             | O(n + m)        |
| Sort 0s, 1s and 2s         | Three pointers           | O(n)            |

## **Level 4. Tricky time and space complexity**

### **Nested loops with different conditions**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            console.log(i, j);
        }
    }
}
```

How many times does the inner loop execute?

- When `i = 0`, it executes 0 times.
- When `i = 1`, it executes 1 time.
- When `i = 2`, it executes 2 times.
- When `i = 3`, it executes 3 times.
- It continues until `i = n - 1`.

Total executions:

0+1+2+...+(n-1)

Using the sum formula:

(n*(n-1))/2

Ignore constants and lower-order terms.

Time: Θ(n²)

Auxiliary space: Θ(1). The loops use only two variables.

### **Nested loops where the inner loop doubles**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 1; j < n; j *= 2) {
            console.log(i, j);
        }
    }
}
```

Outer loop: Θ(n).

Inner loop:

- `j = 1`
- `j = 2`
- `j = 4`
- `j = 8`
- `j = 16`

The inner loop doubles `j` each time, so it executes Θ(log n) times.

Total:

Theta(n) * Theta(log n) =Theta(n log n)

Time: Θ(n log n)

Auxiliary space: Θ(1).

### **3. Recursion with two recursive calls**

```
function example(n) {
    if (n <= 1) {
        return;
    }

    example(n / 2);
    example(n / 2);
}
```

Each call creates two more calls with half the input size.

The recurrence is:

T(n)=2T(n/2)+Theta(1)

Let's understand the recursion tree.

## **Recursion tree**

Number of calls at each level

**1 call**

**2 calls**

**4 calls**

**8 calls**

The number of levels is Θ(log n). The total number of calls is Θ(n).

Why?

At each level, the number of calls doubles. The tree has approximately n leaf calls.

Total calls:

1+2+4+8+...+n=Theta(n)

Time: Θ(n)

The maximum recursion depth is Θ(log n).

Auxiliary space: Θ(log n)

Important: Total calls and maximum recursion depth are different. Time counts all calls. Stack space counts the deepest active chain.

### **4. Recursion with work at every level**

```
function example(n) {
    if (n <= 1) {
        return;
    }

    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    example(n / 2);
}
```

At each recursive level:

| Level | Work |
| ----- | ---- |
| 1     | n    |
| 2     | n/2  |
| 3     | n/4  |
| 4     | n/8  |

Total work:

n + n/2 + n/4 + n/8 +...

This geometric series is bounded by approximately \\(2n\\).

Therefore:

- Time: Θ(n)
- Auxiliary space: Θ(log n)

The function makes only one recursive call per level, so the stack depth is logarithmic.

## **Big O, Omega and Theta. Practice**

Remember these definitions:

- Big O: asymptotic upper bound.
- Omega (Ω): asymptotic lower bound.
- Theta (Θ): tight asymptotic bound.

Consider:

f(n)=4n^2+7n+10

Its tight bound is Θ(n²).

But these are also valid:

- O(n²), O(n³), O(n⁴)
- Ω(n²), Ω(n), Ω(1)

These are not valid:

- O(n)
- Ω(n³)
- Θ(n³)

Why? Because the function grows proportionally to n², not n or n³.

### **Practice 1**

```
function search(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}
```

For an array of length n:

- Best case: target is at index 0.
- Worst case: target is at the last index or absent.
- Average case: assume the target is equally likely to appear at any index.

| Case    | Tight bound |
| ------- | ----------- |
| Best    | Θ(1)        |
| Average | Θ(n)        |
| Worst   | Θ(n)        |

### **Practice 2**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n * n; j++) {
        console.log(j);
    }
}
```

First loop: Θ(n).

Second loop: Θ(n²).

Total:

Theta(n+n^2)=Theta(n^2)

So the tight bound is Θ(n²).

Valid bounds include O(n²), O(n³), Ω(n²), and Ω(n).

## **Test your understanding**

**Question 1. What is the time complexity?**

for (let i = 1; i < n; i \*= 3) {\
&#x20; for (let j = 0; j < n; j++) {\
&#x20;   console.log(i, j);\
&#x20; }\
}

Θ(n)

Θ(n log n)

Θ(n²)

Θ(log n)

**Question 2. What is the auxiliary space complexity?**

function count(n) {\
&#x20; if (n <= 0) return;\
&#x20; count(n - 1);\
}

Θ(1)

Θ(log n)

Θ(n)

Θ(n²)

**Question 3. What is the tight time complexity?**

for (let i = 0; i < n; i++) {\
&#x20; for (let j = 1; j < n; j \*= 2) {\
&#x20;   console.log(j);\
&#x20; }\
}

Θ(n)

Θ(log n)

Θ(n log n)

Θ(n²)

**Question 4. Which is a valid lower bound for f(n) = 6n² + 3n + 8?**

Ω(n³)

Ω(n²)

Ω(n⁴)

None of these

**Question 5. What is the tight time complexity?**

function example(n) {\
&#x20; if (n <= 1) return;\
&#x20; example(n / 2);\
&#x20; example(n / 2);\
}

Θ(log n)

Θ(n)

Θ(n log n)

Θ(n²)

## **Answers with explanations**

### **Question 1**

```
for (let i = 1; i < n; i *= 3) {
    for (let j = 0; j < n; j++) {
        console.log(i, j);
    }
}
```

Answer: Θ(n log n)

Explanation:

- Outer loop: `i` multiplies by 3 each iteration. It runs Θ(log₃ n), which is Θ(log n).
- Inner loop: runs n times, so Θ(n).
- Nested loops multiply their execution counts.

Theta(log n)*Theta(n) =Theta(n log n)

### **Question 2**

```
function count(n) {
    if (n <= 0) return;
    count(n - 1);
}
```

Answer: Θ(n) auxiliary space

Explanation:

For `count(4)`, the calls look like this:

```
count(4)
  count(3)
    count(2)
      count(1)
        count(0)
```

- Each call waits for the next call to finish.
- All calls remain on the call stack.
- Maximum stack depth is proportional to n.

Time complexity: Θ(n).

Auxiliary space complexity: Θ(n).

### **Question 3**

```
for (let i = 0; i < n; i++) {
    for (let j = 1; j < n; j *= 2) {
        console.log(j);
    }
}
```

Answer: Θ(n log n)

Explanation:

- Outer loop increments by 1. It runs n times.
- Inner loop doubles `j`. It runs Θ(log n) times.

n*log n=Theta(n log n)

Auxiliary space: Θ(1).

### **Question 4**

Given:

f(n)=6n^2+3n+8

Answer: Ω(n²)

Explanation:

The highest-degree term dominates as n grows.

f(n)=Theta(n^2)

Therefore:

- Ω(n²) is valid.
- Ω(n) is also valid, but less tight.
- Ω(n³) is invalid because the function does not grow as fast as n³.
- Ω(n⁴) is invalid for the same reason.

Remember: Ω gives a lower bound. Θ gives a tight bound.

### **Question 5**

```
function example(n) {
    if (n <= 1) return;

    example(n / 2);
    example(n / 2);
}
```

Answer: Θ(n)

Explanation:

Each call creates two recursive calls, each with half the input size.

The recurrence is:

T(n)=2T(n/2)+Theta(1)

Using the Master Theorem:

- a = 2
- b = 2
- f(n) = Θ(1)

Calculate:

n^(log_b a)=n^(log_2 2)=n

Since f(n) = Θ(1), it is smaller than n.

This is Master Theorem Case 1.

T(n)=Theta(n)

Auxiliary space: Θ(log n), because each recursive branch has logarithmic depth. The two recursive branches execute one after another, not simultaneously.

## **Final score guide**

| Question | Answer | Complexity |
| -------- | ------ | ---------- |
| 1        | B      | Θ(n log n) |
| 2        | C      | Θ(n) space |
| 3        | C      | Θ(n log n) |
| 4        | B      | Ω(n²)      |
| 5        | B      | Θ(n)       |

## **One important interview distinction**

For Question 5:

- Total recursive calls: Θ(n).
- Maximum recursion depth: Θ(log n).
- Time complexity: Θ(n).
- Auxiliary stack space: Θ(log n).

## **JavaScript interview traps**

### **Primitive values vs reference values**

JavaScript values fall into two broad groups.

Primitive values include:

- Number
- String
- Boolean
- Undefined
- Null
- BigInt
- Symbol

Objects include:

- Objects
- Arrays
- Functions

Primitive values are copied by value.

```
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Changing `b` does not affect `a`.

Objects and arrays are assigned through references.

```
let first = [10, 20];
let second = first;

second.push(30);

console.log(first);  // [10, 20, 30]
console.log(second); // [10, 20, 30]
```

Both variables refer to the same array.

**How references work**

**first**     =>       **One array**
                        [10, 20, 30]

            **second**   =>  Same array 

### **Comparing arrays and objects**

```
console.log([1, 2] === [1, 2]);
```

Output:

```
false
```

Why?

Each array literal creates a new array object. JavaScript compares object references, not their contents.

```
const a = [1, 2];
const b = a;
const c = [1, 2];

console.log(a === b); // true
console.log(a === c); // false
```

### **Shallow copy vs deep copy**

A shallow copy creates a new outer object, but nested objects remain shared.

```
const original = {
    name: "Ravi",
    address: {
        city: "Hyderabad"
    }
};

const copy = { ...original };

copy.name = "Kiran";
copy.address.city = "Chennai";

console.log(original.name);          // Ravi
console.log(original.address.city);  // Chennai
```

Why did the city change?

The spread operator copied the outer object, but both objects still reference the same nested `address` object.

**Shallow copy structure**

**original**

`name: Ravi`

`address`

Shared address object

**copy**

`name: Kiran`

`address`

Shared address object

For supported data, `structuredClone()` creates a deep copy:

```
const deepCopy = structuredClone(original);

deepCopy.address.city = "Delhi";

console.log(original.address.city); // Chennai
console.log(deepCopy.address.city); // Delhi
```

Note: `structuredClone()` supports many built-in data types, but not every JavaScript value. For example, it does not clone functions.

### **Closures**

A closure happens when an inner function remembers variables from its outer function, even after the outer function has finished executing.

```
function counter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const increment = counter();

increment(); // 1
increment(); // 2
increment(); // 3
```

What happens?

1. `counter()` creates `count = 0`.
2. It returns the inner function.
3. The outer function finishes.
4. The returned function still accesses `count`.
5. Each call updates the same variable.

This is a closure.

Closures are useful for:

- Maintaining private state.
- Creating counters.
- Event handlers.
- Function factories.
- Debouncing and throttling.

### **The famous&#x20;**`var`**&#x20;and&#x20;**`let`**&#x20;closure problem**

```
for (var i = 1; i <= 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
```

Output after approximately one second:

```
4
4
4
```

Why?

- `var` creates one function-scoped variable.
- All three callbacks refer to the same `i`.
- The loop finishes and `i` becomes 4.
- The callbacks execute afterward and read 4.

Now use `let`:

```
for (let i = 1; i <= 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
```

Output:

```
1
2
3
```

Why?

`let` creates a separate loop binding for each iteration. Each callback remembers its iteration's value.

### **Callbacks and higher-order functions**

A callback is a function passed to another function as an argument.

```
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function finish() {
    console.log("Welcome!");
}

greet("Ravi", finish);
```

Output:

```
Hello Ravi
Welcome!
```

A higher-order function either:

- Accepts another function as an argument, or
- Returns a function.

Examples include `map()`, `filter()`, `reduce()` and `setTimeout()`.

### **&#x20;**`map`**,&#x20;**`filter`**, and&#x20;**`reduce`

Consider:

```
const numbers = [1, 2, 3, 4, 5];
```

`map()` transforms every element.

```
const doubled = numbers.map(n => n * 2);

console.log(doubled);
// [2, 4, 6, 8, 10]
```

`filter()` selects elements that satisfy a condition.

```
const even = numbers.filter(n => n % 2 === 0);

console.log(even);
// [2, 4]
```

`reduce()` combines elements into one accumulated result.

```
const total = numbers.reduce(
    (sum, n) => sum + n,
    0
);

console.log(total);
// 15
```

Complexity for these examples:

| Method | Time | Result space                 |
| ------ | ---- | ---------------------------- |
| map    | O(n) | O(n)                         |
| filter | O(n) | O(n) maximum                 |
| reduce | O(n) | O(1) for numeric accumulator |

These methods do not normally mutate the original array.

### **Asynchronous JavaScript and the event loop**

JavaScript executes synchronous code on the call stack.

Asynchronous callbacks are scheduled to run later.

Consider:

```
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");
```

Output:

```
A
C
B
```

Why?

1. Print A.
2. Schedule the timer callback.
3. Print C.
4. Once the call stack is clear, the timer callback runs.

A zero-millisecond timer does not mean immediate execution.

Now consider Promises:

```
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");
```

Output:

```
A
D
C
B
```

Why?

- Synchronous code runs first.
- Promise callbacks run as microtasks.
- Timer callbacks run as tasks (often called macrotasks).
- Microtasks are processed before the next timer task.

**Simplified execution order**

1. Execute synchronous code: A, D
2. Process Promise microtasks: C
3. Process timer task: B

### **&#x20;**`async`**&#x20;and&#x20;**`await`

An `async` function always returns a Promise.

```
async function getData() {
    return "Hello";
}

getData().then(result => {
    console.log(result);
});
```

Output:

```
Hello
```

`await` pauses the execution of that async function until the Promise settles. It does not block the entire JavaScript thread.

```
async function example() {
    console.log("A");

    await Promise.resolve();

    console.log("B");
}

console.log("Start");

example();

console.log("End");
```

Output:

```
Start
A
End
B
```

## **Interview practice**

**1. What is the output?**

const a = [1, 2];\
const b = a;\
b.push(3);\
console.log(a);

[1, 2]

[1, 2, 3]

[3]

Error

**2. What is the output?**

const a = { x: 10 };\
const b = { ...a };\
b.x = 20;\
console.log(a.x);

10

20

undefined

Error

**3. What does this print?**

function outer() {\
&#x20; let x = 5;\
&#x20; return () => x;\
}\
const fn = outer();\
console.log(fn());

undefined

5

0

Error

**4. What is the output order?**

console.log(1);\
Promise.resolve().then(() => console.log(2));\
setTimeout(() => console.log(3), 0);\
console.log(4);

1, 2, 4, 3

1, 4, 2, 3

1, 4, 3, 2

1, 3, 2, 4

**5. Which statement about async functions is correct?**

They always return a Promise

They always block the main thread

They cannot use return

They run only after setTimeout

## **JavaScript interview practice. Answers**

### **Question 1**

```
const a = [1, 2];
const b = a;

b.push(3);

console.log(a);
```

Answer: B. [1, 2, 3]

Explanation:

- `a` references an array.
- `b = a` copies the reference, not the array.
- Both variables point to the same array.
- `b.push(3)` changes that shared array.

### **Question 2**

```
const a = { x: 10 };
const b = { ...a };

b.x = 20;

console.log(a.x);
```

Answer: A. 10

Explanation:

The spread operator creates a shallow copy.

Here, `x` is a primitive number. The new object gets its own `x` property.

Changing `b.x` does not affect `a.x`.

### **Question 3**

```
function outer() {
    let x = 5;
    return () => x;
}

const fn = outer();

console.log(fn());
```

Answer: B. 5

Explanation:

- `outer()` creates `x = 5`.
- It returns an inner function.
- The inner function remembers the outer variable `x`.
- This is a closure.

Even after `outer()` finishes, the returned function retains access to `x`.

### **Question 4**

```
console.log(1);

Promise.resolve().then(() => console.log(2));

setTimeout(() => console.log(3), 0);

console.log(4);
```

Answer: B. 1, 4, 2, 3

Explanation:

JavaScript follows this execution order:

1. Synchronous code executes first. Prints `1`.
2. Promise callback enters the microtask queue.
3. Timer callback enters the task queue.
4. Synchronous code continues. Prints `4`.
5. Promise microtask executes. Prints `2`.
6. Timer callback executes. Prints `3`.

Remember:

Microtasks, such as Promise callbacks, execute before the next timer task.

### **Question 5**

Which statement about async functions is correct?

Answer: A. They always return a Promise.

Explanation:

```
async function getNumber() {
    return 10;
}

console.log(getNumber());
```

The function returns a Promise fulfilled with the value `10`.

You can retrieve the value using:

```
getNumber().then(value => {
    console.log(value); // 10
});
```

Or:

```
async function display() {
    const value = await getNumber();
    console.log(value); // 10
}
```

## **Score summary**

| Question | Correct answer |
| -------- | -------------- |
| 1        | B              |
| 2        | A              |
| 3        | B              |
| 4        | B              |
| 5        | A              |

## **JavaScript interview concepts**

### **Understanding&#x20;**`this`

`this` refers to the object associated with the current function call.

Its value depends on how you call the function, not simply where you define it.

**Example 1:&#x20;**`this`**&#x20;inside an object method**

```
const employee = {
    name: "Ravi",

    display() {
        console.log(this.name);
    }
};

employee.display();
```

Output:

```
Ravi
```

Why?

You call `display()` through `employee`.

Therefore, `this` refers to the `employee` object.

**Example 2: Regular function**

```
function show() {
    console.log(this);
}

show();
```

In a browser's non-strict script, `this` refers to the global `window` object.

In strict mode, `this` is `undefined`.

**Example 3: Arrow function**

Arrow functions do not create their own `this`. They inherit it from the surrounding lexical scope.

```
const employee = {
    name: "Ravi",

    display() {
        const show = () => {
            console.log(this.name);
        };

        show();
    }
};

employee.display();
```

Output:

```
Ravi
```

The arrow function inherits `this` from `display()`, where `this` refers to `employee`.

Important interview rule:

- Regular function: `this` depends on the call.
- Arrow function: `this` comes from the surrounding scope.

### **&#x20;**`call()`**,&#x20;**`apply()`**&#x20;and&#x20;**`bind()`

These methods let you control the `this` value of a regular function.

Consider:

```
function introduce(city, country) {
    console.log(
        this.name + " lives in " + city + ", " + country
    );
}

const employee = {
    name: "Ravi"
};
```

`call()`

Calls the function immediately. Pass arguments individually.

```
introduce.call(employee, "Hyderabad", "India");
```

Output:

```
Ravi lives in Hyderabad, India
```

`apply()`

Calls the function immediately. Pass arguments as an array.

```
introduce.apply(employee, ["Hyderabad", "India"]);
```

Output:

```
Ravi lives in Hyderabad, India
```

`bind()`

Returns a new function with a fixed `this` value. It does not execute the function immediately.

```
const employeeIntro = introduce.bind(employee);

employeeIntro("Hyderabad", "India");
```

Output:

```
Ravi lives in Hyderabad, India
```

Comparison:

| Method | Executes immediately? | Arguments               |
| ------ | --------------------- | ----------------------- |
| call   | Yes                   | Individual              |
| apply  | Yes                   | Array                   |
| bind   | No                    | Individual, when called |

### **Prototypes**

Every JavaScript object has an internal prototype link.

Through this link, an object can access properties and methods from another object.

Example:

```
const person = {
    greet() {
        console.log("Hello!");
    }
};

const employee = {
    name: "Ravi"
};

Object.setPrototypeOf(employee, person);

employee.greet();
```

Output:

```
Hello!
```

Why?

- `employee` does not have its own `greet()` method.
- JavaScript checks its prototype.
- It finds `greet()` in `person`.
- It executes that method.

This lookup process is called the prototype chain.

**Prototype chain**

**employee**

`name: "Ravi"`

**person**

`greet()`

**Object.prototype**

null, end of the chain

You can inspect the prototype using:

```
Object.getPrototypeOf(employee);
```

### **Constructor functions**

Before ES6 classes, developers commonly used constructor functions to create objects.

```
function Employee(name, role) {
    this.name = name;
    this.role = role;
}

const emp1 = new Employee("Ravi", "Developer");
const emp2 = new Employee("Priya", "Tester");

console.log(emp1.name); // Ravi
console.log(emp2.name); // Priya
```

What does `new` do?

1. Creates a new empty object.
2. Links its prototype to `Employee.prototype`.
3. Calls `Employee` with `this` referring to the new object.
4. Returns the new object, unless the constructor explicitly returns another object.

### **Adding methods to the prototype**

```
function Employee(name) {
    this.name = name;
}

Employee.prototype.display = function () {
    console.log(this.name);
};

const emp1 = new Employee("Ravi");
const emp2 = new Employee("Priya");

emp1.display(); // Ravi
emp2.display(); // Priya
```

Both instances share the same `display` method through their prototype.

This avoids creating a separate copy of the method for every employee.

### **Classes and inheritance**

ES6 introduced class syntax.

```
class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    display() {
        console.log(this.name, this.salary);
    }
}

const emp1 = new Employee("Ravi", 50000);

emp1.display();
```

Output:

```
Ravi 50000
```

A class provides a cleaner syntax over JavaScript's prototype-based inheritance.

**Inheritance example**

```
class Employee {
    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log("I am " + this.name);
    }
}

class Developer extends Employee {
    constructor(name, language) {
        super(name);
        this.language = language;
    }

    code() {
        console.log("I write " + this.language);
    }
}

const dev = new Developer("Ravi", "JavaScript");

dev.introduce();
dev.code();
```

Output:

```
I am Ravi
I write JavaScript
```

Understand these keywords:

- `extends`: establishes inheritance.
- `super()`: calls the parent constructor.
- `super.method()`: calls a parent method.
- `constructor()`: initializes a new instance.

Important: You must call `super()` before using `this` in a derived class constructor.

### **Method overriding**

A child class can provide its own implementation of a parent method.

```
class Employee {
    work() {
        console.log("Employee is working");
    }
}

class Developer extends Employee {
    work() {
        console.log("Developer is writing code");
    }
}

const dev = new Developer();

dev.work();
```

Output:

```
Developer is writing code
```

This is method overriding, an example of runtime polymorphism.

## **Interview practice**

**1. What is the output?**

const user = {\
&#x20; name: 'Ravi',\
&#x20; show() {\
&#x20;   console.log(this.name);\
&#x20; }\
};\
user.show();

undefined

Ravi

Error

null

**2. What is the output?**

const user = { name: 'Ravi' };\
function show() {\
&#x20; console.log(this.name);\
}\
show\.call(user);

undefined

Ravi

user

Error

**3. What is the output?**

const parent = { x: 10 };\
const child = Object.create(parent);\
console.log(child.x);

undefined

0

10

Error

**4. What is the output?**

class A {\
&#x20; show() { return 'A'; }\
}\
class B extends A {\
&#x20; show() { return 'B'; }\
}\
console.log(new B().show());

A

B

undefined

Error

**5. What does bind() return?**

The result of immediately calling the function

A new function with a bound this value

An array of arguments

The prototype of the function

## **JavaScript concepts test. Answers**

### **Question 1**

```
const user = {
    name: 'Ravi',
    show() {
        console.log(this.name);
    }
};

user.show();
```

Answer: B. Ravi

Explanation:

You call `show()` through the `user` object. Therefore, `this` refers to `user`.

### **Question 2**

```
const user = { name: 'Ravi' };

function show() {
    console.log(this.name);
}

show.call(user);
```

Answer: B. Ravi

Explanation:

`call()` explicitly sets `this` to the supplied object.

### **Question 3**

```
const parent = { x: 10 };
const child = Object.create(parent);

console.log(child.x);
```

Answer: C. 10

Explanation:

- `child` does not have its own `x` property.
- JavaScript checks its prototype.
- It finds `x` in `parent`.
- It returns `10`.

### **Question 4**

```
class A {
    show() {
        return 'A';
    }
}

class B extends A {
    show() {
        return 'B';
    }
}

console.log(new B().show());
```

Answer: B. B

Explanation:

Class B overrides the `show()` method inherited from class A.

JavaScript executes the child's implementation.

### **Question 5**

What does `bind()` return?

Answer: B. A new function with a bound this value

Explanation:

```
function greet() {
    console.log(this.name);
}

const user = { name: "Ravi" };

const newFunction = greet.bind(user);

newFunction(); // Ravi
```

`bind()` returns a new function. It does not execute the original function immediately.

# **JavaScript and DSA checkpoint test**

# **Part 1. Basic JavaScript questions**

These are common screening and entry-level interview questions.

### **Q1. What is JavaScript?**

Answer:

JavaScript is a high-level, dynamically typed programming language used to build interactive web applications.

It runs in browsers and also outside browsers using environments such as Node.js.

### **Q2. What is the difference between&#x20;**`var`**,&#x20;**`let`**&#x20;and&#x20;**`const`**?**

| Feature                     | var      | let      | const    |
| --------------------------- | -------- | -------- | -------- |
| Scope                       | Function | Block    | Block    |
| Reassignment                | Yes      | Yes      | No       |
| Redeclaration in same scope | Yes      | No       | No       |
| Hoisting                    | Yes      | Yes, TDZ | Yes, TDZ |

Example:

```
var a = 10;
let b = 20;
const c = 30;

a = 15;
b = 25;

// c = 35; TypeError
```

### **Q3. What are primitive data types in JavaScript?**

Answer:

There are seven primitive types:

1. String
2. Number
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

Objects, arrays and functions are non-primitive values.

### **Q4. What is the difference between&#x20;**`==`**&#x20;and&#x20;**`===`**?**

Answer:

- `==` compares after type coercion where applicable.
- `===` compares without type coercion.

```
console.log(5 == "5");  // true
console.log(5 === "5"); // false
```

Prefer `===` in most application code.

### **Q5. What is the difference between&#x20;**`null`**&#x20;and&#x20;**`undefined`**?**

Answer:

- `undefined` usually means a value has not been assigned.
- `null` represents an intentional absence of a value.

```
let a;
let b = null;

console.log(a); // undefined
console.log(b); // null
```

### **Q6. What is hoisting?**

Answer:

Hoisting describes how JavaScript processes declarations before executing code in their scope.

```
console.log(a);
var a = 10;
```

Output:

```
undefined
```

The declaration is processed before execution, but the assignment happens at its original position.

With `let` and `const`, accessing the variable before its declaration is evaluated causes a ReferenceError due to the Temporal Dead Zone.

### **Q7. What is scope?**

Answer:

Scope determines where a variable is accessible.

Three important types:

- Global scope: accessible throughout its applicable global environment.
- Function scope: accessible within the function.
- Block scope: accessible within the block `{}`.

### **Q8. What is a function?**

Answer:

A function is a reusable block of code that performs a particular task.

```
function add(a, b) {
    return a + b;
}

console.log(add(10, 20)); // 30
```

### **Q9. What is the difference between&#x20;**`return`**&#x20;and&#x20;**`console.log()`**?**

Answer:

- `return` sends a value back to the function caller.
- `console.log()` prints a value to the console.

```
function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result); // 30
```

### **Q10. What are truthy and falsy values?**

Answer:

Falsy values include:

```
false
0
-0
0n
""
null
undefined
NaN
```

Almost all other values are truthy, including empty arrays and empty objects.

```
if ([]) {
    console.log("Hello");
}
```

Output:

```
Hello
```

### **Q11. What is the difference between&#x20;**`break`**&#x20;and&#x20;**`continue`**?**

Answer:

- `break` terminates the loop.
- `continue` skips the current iteration and proceeds to the next one.

### **Q12. What is an arrow function?**

Answer:

An arrow function provides shorter function syntax.

```
const add = (a, b) => a + b;

console.log(add(5, 10)); // 15
```

Arrow functions do not have their own `this`, `arguments` or constructor behavior.

### **Q13. What is the difference between an array and an object?**

Answer:

An array stores ordered elements accessed using numeric indexes.

An object stores properties accessed using keys.

```
const numbers = [10, 20, 30];

const employee = {
    name: "Ravi",
    salary: 50000
};
```

### **Q14. What does&#x20;**`typeof`**&#x20;do?**

Answer:

It returns a string describing the type of a value.

```
typeof 10;         // "number"
typeof "Hello";    // "string"
typeof true;       // "boolean"
typeof undefined;  // "undefined"
typeof {};         // "object"
typeof null;       // "object"
```

The `typeof null` result is a historical JavaScript quirk.

### **Q15. What is the difference between&#x20;**`map()`**,&#x20;**`filter()`**&#x20;and&#x20;**`reduce()`**?**

Answer:

- `map()` transforms every element.
- `filter()` selects elements based on a condition.
- `reduce()` combines elements into one accumulated result.

```
const nums = [1, 2, 3, 4];

nums.map(n => n * 2);
// [2, 4, 6, 8]

nums.filter(n => n % 2 === 0);
// [2, 4]

nums.reduce((sum, n) => sum + n, 0);
// 10
```

# **Part 2. Intermediate JavaScript questions**

### **Q16. What is the difference between function declaration and function expression?**

Answer:

Function declaration:

```
function greet() {
    console.log("Hello");
}
```

Function expression:

```
const greet = function () {
    console.log("Hello");
};
```

Function declarations are available before their position in the scope because they are hoisted with their function definition.

Function expressions depend on the variable declaration and assignment rules.

### **Q17. What is a closure?**

Answer:

A closure is created when a function retains access to variables from its surrounding lexical scope.

```
function counter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
```

Common uses include private state, callbacks and function factories.

### **Q18. What is the call stack?**

Answer:

The call stack tracks function execution.

It follows LIFO, Last In, First Out.

```
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}

first();
```

Execution order:

1. `first()` enters the stack.
2. `second()` enters.
3. `third()` enters.
4. `third()` finishes.
5. `second()` finishes.
6. `first()` finishes.

### **Q19. What is recursion?**

Answer:

Recursion occurs when a function calls itself.

It needs:

- A base case to stop recursion.
- A recursive case to reduce the problem.

```
function factorial(n) {
    if (n <= 1) return 1;

    return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
```

Time complexity: O(n).

Auxiliary stack space: O(n).

### **Q20. What is the difference between primitive and reference values?**

Answer:

Primitive values are copied as values.

Objects and arrays are assigned through references to the same underlying object.

```
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
```

Compare:

```
let x = [1, 2];
let y = x;

y.push(3);

console.log(x); // [1, 2, 3]
```

### **Q21. What is shallow copy vs deep copy?**

Answer:

A shallow copy creates a new outer object but keeps references to nested objects.

```
const original = {
    name: "Ravi",
    address: { city: "Hyderabad" }
};

const copy = { ...original };

copy.address.city = "Chennai";

console.log(original.address.city);
// Chennai
```

A deep copy also creates copies of nested structures.

```
const deepCopy = structuredClone(original);
```

### **Q22. What is the difference between&#x20;**`call()`**,&#x20;**`apply()`**&#x20;and&#x20;**`bind()`**?**

Answer:

| Method | Behaviour                                   |
| ------ | ------------------------------------------- |
| call   | Executes immediately, individual arguments  |
| apply  | Executes immediately, arguments in an array |
| bind   | Returns a new function                      |

```
function greet(city) {
    console.log(this.name, city);
}

const user = { name: "Ravi" };

greet.call(user, "Hyderabad");
greet.apply(user, ["Hyderabad"]);

const fn = greet.bind(user);
fn("Hyderabad");
```

### **Q23. What is the event loop?**

Answer:

The event loop coordinates synchronous JavaScript execution and asynchronous callbacks.

Important parts:

- Call stack
- Microtask queue
- Task queue

Promise callbacks run as microtasks. Timer callbacks such as `setTimeout()` run as tasks.

### **Q24. What is a Promise?**

Answer:

A Promise represents the eventual success or failure of an asynchronous operation.

Three states:

- Pending
- Fulfilled
- Rejected

```
const promise = new Promise((resolve, reject) => {
    resolve("Success");
});

promise.then(result => console.log(result));
```

Output:

```
Success
```

### **Q25. What is the difference between&#x20;**`async`**&#x20;and&#x20;**`await`**?**

Answer:

- `async` declares an asynchronous function.
- `await` pauses that async function until the awaited Promise settles.

```
async function getData() {
    const result = await Promise.resolve(100);
    console.log(result);
}

getData();
```

An async function always returns a Promise.

### **Q26. What is&#x20;**`this`**&#x20;in JavaScript?**

Answer:

`this` depends on the function invocation.

```
const user = {
    name: "Ravi",
    show() {
        console.log(this.name);
    }
};

user.show(); // Ravi
```

Here, `this` refers to the `user` object.

Arrow functions inherit `this` from their surrounding lexical scope.

### **Q27. What is a prototype?**

Answer:

A prototype is an object linked to another object through its internal prototype relationship.

JavaScript uses prototype chains to look up properties and methods.

```
const parent = {
    greet() {
        console.log("Hello");
    }
};

const child = Object.create(parent);

child.greet(); // Hello
```

### **Q28. What is inheritance?**

Answer:

Inheritance allows one class to reuse and extend another class's functionality.

```
class Employee {
    work() {
        console.log("Working");
    }
}

class Developer extends Employee {
    code() {
        console.log("Coding");
    }
}

const dev = new Developer();

dev.work();
dev.code();
```

### **Q29. What is a higher-order function?**

Answer:

A higher-order function accepts another function as an argument or returns a function.

Examples:

```
[1, 2, 3].map(n => n * 2);
```

Here, `map()` accepts a callback function.

### **Q30. What is the difference between synchronous and asynchronous execution?**

Answer:

Synchronous execution runs statements in order and waits for each operation to finish.

Asynchronous execution allows certain operations to complete later without blocking the current JavaScript execution.

Examples include timers, network requests and Promise-based operations.

# **Part 3. Advanced JavaScript output questions**

These are common in technical screening rounds and product-company interviews.

### **Q31. Predict the output.**

```
console.log(a);

var a = 10;

console.log(a);
```

Answer:

```
undefined
10
```

Reason: `var` is hoisted and initialized with `undefined`. The assignment happens afterward.

### **Q32. Predict the output.**

```
console.log(a);

let a = 10;
```

Answer:

```
ReferenceError
```

Reason: `a` is in the Temporal Dead Zone before its declaration is evaluated.

### **Q33. Predict the output.**

```
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);
}
```

Answer:

```
3
3
3
```

Reason: All callbacks refer to the same function-scoped `i`. The loop finishes before they execute.

### **Q34. Predict the output.**

```
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);
}
```

Answer:

```
0
1
2
```

Reason: Each loop iteration has its own `let` binding.

### **Q35. Predict the output.**

```
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Answer:

```
A
D
C
B
```

Reason:

1. Synchronous code: A, D.
2. Promise microtask: C.
3. Timer task: B.

### **Q36. Predict the output.**

```
const a = [1, 2];
const b = [...a];

b.push(3);

console.log(a);
console.log(b);
```

Answer:

```
[1, 2]
[1, 2, 3]
```

Reason: Spread creates a new array. Both arrays have separate outer structures.

### **Q37. Predict the output.**

```
console.log([1, 2] === [1, 2]);
```

Answer:

```
false
```

Reason: These are two separate array objects.

### **Q38. Predict the output.**

```
const user = {
    name: "Ravi",

    show: () => {
        console.log(this.name);
    }
};

user.show();
```

Answer:

The output depends on the surrounding scope. In a browser's classic script, it is commonly `undefined` when the global `this` has no `name` property.

Reason: The arrow function does not receive `this` from the `user` object.

### **Q39. Predict the output.**

```
function test() {
    console.log(this.name);
}

const user = { name: "Ravi" };

const fn = test.bind(user);

fn();
```

Answer:

```
Ravi
```

Reason: `bind()` creates a function whose `this` is bound to `user`.

### **Q40. Predict the output.**

```
const numbers = [10, 20, 30];

const result = numbers.reduce((sum, n) => {
    return sum + n;
}, 5);

console.log(result);
```

Answer:

```
65
```

Reason:

The initial accumulator is 5.

5+10+20+30=65

# **Part 4. Time and space complexity questions**

### **Q41. What is Big O notation?**

Answer:

Big O describes an asymptotic upper bound on how an algorithm's resource usage grows with input size.

For example:

```
for (let i = 0; i < n; i++) {
    console.log(i);
}
```

Time complexity: O(n).

### **Q42. Explain O(1), O(log n), O(n), O(n log n) and O(n²).**

| Complexity | Example                           |
| ---------- | --------------------------------- |
| O(1)       | Array index access                |
| O(log n)   | Binary search                     |
| O(n)       | Linear search                     |
| O(n log n) | Merge Sort                        |
| O(n²)      | Basic nested-loop pair comparison |

### **Q43. What is the difference between O, Ω and Θ?**

Answer:

- O: upper bound.
- Ω: lower bound.
- Θ: tight bound.

For:

f(n)=5n^2+3n+10

The tight bound is:

Theta(n^2)

It is also true that this function belongs to O(n³) and Ω(n).

### **Q44. What is the difference between time and space complexity?**

Answer:

Time complexity measures how execution work grows.

Space complexity measures how memory usage grows.

Example:

```
function sum(arr) {
    let total = 0;

    for (let n of arr) {
        total += n;
    }

    return total;
}
```

- Time: O(n).
- Auxiliary space: O(1).

### **Q45. What is amortized complexity?**

Answer:

Amortized analysis calculates the average cost per operation over a sequence of operations, even if individual operations have different costs.

Example:

`Array.push()` is amortized O(1).

Occasionally, the array needs resizing, which costs O(n). But across many insertions, the average cost per insertion remains O(1).

### **Q46. What is the time complexity of the following code?**

```
for (let i = 1; i < n; i *= 2) {
    console.log(i);
}
```

Answer:

O(\log n)

Reason: The variable doubles every iteration.

### **Q47. What is the time complexity?**

```
for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
        console.log(i, j);
    }
}
```

Answer:

O(n^2)

Reason: Both loops execute n times.

### **Q48. What is the time complexity?**

```
for (let i = 0; i < n; i++) {
    for (let j = 1; j < n; j *= 2) {
        console.log(i, j);
    }
}
```

Answer:

O(n log n)

Reason: The outer loop executes n times. The inner loop executes logarithmically.

### **Q49. What is the complexity of this recursive function?**

```
function factorial(n) {
    if (n <= 1) return 1;

    return n * factorial(n - 1);
}
```

Answer:

- Time: O(n).
- Auxiliary space: O(n).

Reason: It makes n recursive calls along one active call chain.

### **Q50. What is the complexity of Merge Sort?**

Answer:

- Best time: Θ(n log n).
- Average time: Θ(n log n).
- Worst time: Θ(n log n).
- Auxiliary space: O(n) in the standard array-based implementation.

It repeatedly divides the array and merges sorted halves.

# **Part 5. Practical coding interview questions**

These are more important than memorising definitions. You should learn to write the solutions yourself.

### **Q51. Reverse a string**

Problem: Reverse `"hello"`.

Answer:

```
function reverseString(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }

    return result;
}

console.log(reverseString("hello"));
// olleh
```

Complexity:

- Time: O(n) under the usual interview character-operation model.
- Auxiliary space: O(n) for the output string.

### **Q52. Check whether a string is a palindrome**

Problem: `"madam"` is a palindrome.

Answer:

```
function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

### **Q53. Find the second-largest distinct number**

Problem:

```
[10, 5, 20, 8, 20]
```

Answer:

```
function secondLargest(arr) {
    let largest = -Infinity;
    let second = -Infinity;

    for (let n of arr) {
        if (n > largest) {
            second = largest;
            largest = n;
        } else if (n < largest && n > second) {
            second = n;
        }
    }

    return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 5, 20, 8, 20]));
// 10
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

### **Q54. Move all zeros to the end**

Problem:

```
[0, 1, 0, 3, 12]
```

Expected:

```
[1, 3, 12, 0, 0]
```

Answer:

```
function moveZeros(arr) {
    let position = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            [arr[position], arr[i]] =
                [arr[i], arr[position]];

            position++;
        }
    }

    return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

### **Q55. Find two numbers that add up to a target**

Problem:

```
arr = [2, 7, 11, 15]
target = 9
```

Expected indices:

```
[0, 1]
```

Answer:

```
function twoSum(arr, target) {
    const map = new Map();

    for (let i = 0; i < arr.length; i++) {
        const needed = target - arr[i];

        if (map.has(needed)) {
            return [map.get(needed), i];
        }

        map.set(arr[i], i);
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]
```

Complexity:

- Expected time: O(n).
- Auxiliary space: O(n).

# **Part 6. Advanced interview follow-up questions**

These questions test whether you understand the reasoning behind your solutions.

| Question                                                 | Answer                                                                         |
| -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Why is binary search O(log n)?                           | It halves the remaining search space at each step.                             |
| Why must the array be sorted for ordinary binary search? | The ordering tells us which half to discard.                                   |
| Why is `shift()` O(n)?                                   | Remaining array elements need to be reindexed in the usual array model.        |
| Why is `push()` amortized O(1)?                          | Resizing is occasional, so its cost spreads across many insertions.            |
| Why is a Set useful for duplicate detection?             | It tracks previously seen values with expected O(1) membership checks.         |
| Why is recursion sometimes memory-intensive?             | Each active call consumes call-stack space.                                    |
| Why is Merge Sort O(n log n)?                            | There are logarithmic levels, each doing linear merge work.                    |
| Why is an iterative binary search O(1) space?            | It uses a fixed number of variables.                                           |
| Why does a recursive binary search use O(log n) space?   | Its maximum active call depth is logarithmic.                                  |
| Why is a nested loop not always O(n²)?                   | The inner loop might execute fewer times or a fixed number of times.           |
| Why does `filter()` create a new array?                  | It returns a new array containing matching elements.                           |
| Why does `const` allow array mutation?                   | It prevents reassignment of the variable, not changes to the referenced array. |

# **Part 7. What interviewers expect beyond the answer**

Let's take the Two Sum problem as an example.

A beginner might write a solution that works.

An intermediate candidate should explain:

- Why the solution works.
- Why a Map is useful.
- Why the solution takes O(n) expected time.
- Why it uses O(n) extra space.

An advanced candidate should also discuss:

- Duplicate values.
- Negative numbers.
- Empty arrays.
- No valid pair.
- Whether the question asks for values or indices.
- Whether the input is sorted.
- Whether the interviewer requires constant extra space.

This is how I've to train to move from writing working code to explaining efficient solutions.

## **Part 8. JavaScript tricky interview questions**

### **Q56. What is the output?**

```
console.log(typeof NaN);
console.log(NaN === NaN);
console.log(Number.isNaN(NaN));
```

Answer:

```
number
false
true
```

Explanation:

- `NaN` is a special numeric value.
- NaN is not equal to itself.
- `Number.isNaN()` checks whether a value is NaN.

### **Q57. What is the output?**

```
console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
console.log("5" - 2);
console.log("5" + 2);
```

Answer:

```
123
33
3
52
```

Explanation:

- `+` performs string concatenation when a string is involved.
- `-` converts numeric strings into numbers.

### **Q58. What is the output?**

```
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(""));
console.log(Boolean("false"));
```

Answer:

```
true
true
false
true
```

Explanation: Empty arrays and objects are truthy. A non-empty string is truthy, even if its contents say `"false"`.

### **Q59. What is the output?**

```
let a = 10;

function test() {
    let a = 20;
    console.log(a);
}

test();
console.log(a);
```

Answer:

```
20
10
```

Explanation: The inner `a` shadows the outer variable. It does not modify it.

### **Q60. What is the output?**

```
function test() {
    console.log(a);
    var a = 10;
}

test();
```

Answer:

```
undefined
```

Explanation: The local `var a` declaration is hoisted within the function and initialized to `undefined`.

### **Q61. What is the output?**

```
const user = {
    name: "Ravi"
};

user.name = "Kiran";

console.log(user.name);
```

Answer:

```
Kiran
```

Explanation: `const` prevents reassignment of the variable. It does not prevent mutation of the referenced object.

### **Q62. What is the output?**

```
const a = {
    value: 10
};

const b = a;

a = { value: 20 };
```

Answer:

A `TypeError` occurs at the reassignment.

Explanation: `a` was declared using `const`. You cannot assign a different object to it.

### **Q63. What is the output?**

```
function createCounter() {
    let count = 0;

    return {
        increment() {
            count++;
        },
        getCount() {
            return count;
        }
    };
}

const counter = createCounter();

counter.increment();
counter.increment();

console.log(counter.getCount());
```

Answer:

```
2
```

Explanation: Both methods share the same closed-over `count` variable. This is an example of private state using closures.

### **Q64. What is the output?**

```
const numbers = [1, 2, 3];

const result = numbers.map(n => {
    n * 2;
});

console.log(result);
```

Answer:

```
[undefined, undefined, undefined]
```

Explanation:

The arrow function uses curly braces but has no `return` statement.

Correct version:

```
const result = numbers.map(n => {
    return n * 2;
});
```

### **Q65. What is the output?**

```
const numbers = [1, 2, 3, 4];

const result = numbers.filter(n => n % 2);

console.log(result);
```

Answer:

```
[1, 3]
```

Explanation: Odd numbers produce a remainder of 1, which is truthy. Even numbers produce 0, which is falsy.

### **Q66. What is the output?**

```
console.log([5, 20, 3].sort());
```

Answer:

```
[20, 3, 5]
```

Explanation: Default array sorting converts elements to strings and sorts them lexicographically.

Correct numeric sorting:

```
[5, 20, 3].sort((a, b) => a - b);
```

Result:

```
[3, 5, 20]
```

### **Q67. What is the output?**

```
console.log("10" - "5");
console.log("10" + "5");
console.log(10 * "5");
```

Answer:

```
5
105
50
```

Explanation: Subtraction and multiplication perform numeric conversion. Addition concatenates strings.

### **Q68. What is the output?**

```
console.log([] == false);
console.log([] === false);
console.log(null == undefined);
console.log(null === undefined);
```

Answer:

```
true
false
true
false
```

Explanation:

- Loose equality performs type conversion.
- Strict equality does not.
- `null == undefined` is a special loose-equality rule.

## **Part 9. Advanced asynchronous JavaScript**

### **Q69. What is the output?**

```
console.log("Start");

async function test() {
    console.log("Inside");
    return "Done";
}

test().then(console.log);

console.log("End");
```

Answer:

```
Start
Inside
End
Done
```

Explanation:

The async function starts executing immediately. Its Promise callback runs as a microtask after synchronous execution finishes.

### **Q70. What is the output?**

```
Promise.resolve()
    .then(() => console.log("A"))
    .then(() => console.log("B"));

Promise.resolve()
    .then(() => console.log("C"));

console.log("D");
```

Answer:

```
D
A
C
B
```

Explanation:

1. `D` executes synchronously.
2. The first Promise schedules A.
3. The second Promise schedules C.
4. A executes and schedules B.
5. C executes.
6. B executes.

### **Q71. What is the difference between&#x20;**`Promise.all()`**&#x20;and&#x20;**`Promise.race()`**?**

Answer:

`Promise.all()`:

- Waits for all supplied Promises to fulfill.
- Rejects as soon as one input Promise rejects.
- Returns results in input order.

`Promise.race()`:

- Settles using the first input Promise to settle.
- The first settlement can be either fulfillment or rejection.

### **Q72. What is the difference between&#x20;**`Promise.all()`**&#x20;and&#x20;**`Promise.allSettled()`**?**

Answer:

- `Promise.all()` rejects when any input Promise rejects.
- `Promise.allSettled()` waits for all inputs to settle and reports each result's status.

Example:

```
const results = await Promise.allSettled([
    Promise.resolve(10),
    Promise.reject("Failed")
]);

console.log(results);
```

The result contains one fulfilled entry and one rejected entry.

### **Q73. How do you handle errors in async/await?**

Answer:

Use `try...catch`.

```
async function getData() {
    try {
        const response = await fetch("/api/users");
        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Request failed:", error);
    }
}
```

This handles rejected Promises and errors thrown inside the `try` block.

### **Q74. Does&#x20;**`await`**&#x20;block JavaScript execution?**

Answer:

No.

It pauses the current async function until the awaited Promise settles. Other JavaScript work continues.

## **Part 10. Advanced complexity analysis**

These questions are especially important for technical interviews.

### **Q75. Find the time complexity.**

```
for (let i = 0; i < n; i++) {
    console.log(i);
}

for (let j = 0; j < n * n; j++) {
    console.log(j);
}
```

Answer:

Theta(n^2)

Explanation:

n+n^2=Theta(n^2)

Sequential loops add their costs. The dominant term determines the tight bound.

### **Q76. Find the complexity.**

```
for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
        console.log(i, j);
    }
}
```

Answer:

Theta(n^2)

Explanation:

The inner loop executes:

0+1+2+...+(n-1)

=(n*(n-1))/2

### **Q77. Find the complexity.**

```
for (let i = 1; i < n; i *= 2) {
    for (let j = 1; j < n; j *= 2) {
        console.log(i, j);
    }
}
```

Answer:

Theta((log n)^2)

Both loops execute logarithmically.

### **Q78. Find the complexity.**

```
for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j += 2) {
        console.log(i, j);
    }
}
```

Answer:

Theta(n^2)

The inner loop executes approximately n/2 times.

n * (n/2)=Theta(n^2)

### **Q79. Find the complexity.**

```
function example(n) {
    if (n <= 1) return;

    example(n - 1);
    example(n - 1);
}
```

Answer:

Theta(2^n)

Explanation:

The recurrence is:

T(n)=2T(n-1)+Theta(1)

Each level creates twice as many calls, and the recursion depth is proportional to n.

The total number of calls grows exponentially.

Auxiliary stack space: Θ(n), because only one recursive branch is active at a time.

### **Q80. Find the complexity.**

```
function example(n) {
    if (n <= 1) return;

    example(n / 2);
    example(n / 2);
    example(n / 2);
}
```

Answer:

Theta(n^(log_2 3))

Explanation:

The recurrence is:

T(n)=3T(n/2)+\Theta(1)

Using the Master Theorem:

a=3, b=2

T(n)=Theta(n^(log_2 3))

Auxiliary stack space: Θ(log n).

### **Q81. Find the complexity.**

```
function example(n) {
    if (n <= 1) return;

    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    example(n / 2);
}
```

Answer:

- Time: Θ(n).
- Auxiliary space: Θ(log n).

Explanation:

The work is:

n+ n/2 + n/4+...

This geometric series is Θ(n).

### **Q82. What is the difference between total space and auxiliary space?**

Answer:

- Total space includes input storage, auxiliary storage and output storage.
- Auxiliary space refers to the additional working memory used by the algorithm, usually excluding the input and sometimes reported separately from output.

Always clarify which convention you are using in an interview.

### **Q83. What is the complexity of finding duplicates using nested loops?**

Answer:

```
function hasDuplicate(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                return true;
            }
        }
    }

    return false;
}
```

- Worst-case time: Θ(n²).
- Best-case time: Θ(1), when the first comparison finds a duplicate.
- Auxiliary space: Θ(1).

An optimized Set-based approach takes expected O(n) time and O(n) auxiliary space.

### **Q84. What are the best, average and worst cases of linear search?**

Answer:

| Case    | Complexity |
| ------- | ---------- |
| Best    | Θ(1)       |
| Average | Θ(n)       |
| Worst   | Θ(n)       |

The average assumes the target is equally likely to appear at any position, with a successful search.

### **Q85. Can an algorithm have O(n²) time and O(1) space?**

Answer:

Yes.

Example: Selection Sort.

It repeatedly searches for the minimum element and swaps it into position.

- Time: Θ(n²).
- Auxiliary space: Θ(1).

Time and space complexity describe different resource requirements.

## **Part 11. Advanced coding interview questions**

These are common patterns in product-company coding rounds.

### **Q86. Find the first non-repeating character**

Input:

```
"swiss"
```

Output:

```
w
```

Answer:

```
function firstUnique(str) {
    const frequency = new Map();

    for (const char of str) {
        frequency.set(
            char,
            (frequency.get(char) || 0) + 1
        );
    }

    for (const char of str) {
        if (frequency.get(char) === 1) {
            return char;
        }
    }

    return null;
}

console.log(firstUnique("swiss"));
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct characters.

### **Q87. Find the intersection of two arrays**

Input:

```
[1, 2, 2, 3]
[2, 2, 4]
```

Assume you want unique common values.

Output:

```
[2]
```

Answer:

```
function intersection(a, b) {
    const set = new Set(a);
    const result = new Set();

    for (const n of b) {
        if (set.has(n)) {
            result.add(n);
        }
    }

    return [...result];
}

console.log(intersection(
    [1, 2, 2, 3],
    [2, 2, 4]
));
```

Complexity:

- Expected time: O(n + m).
- Auxiliary space: O(n + m), including the result.

### **Q88. Find the maximum subarray sum**

Input:

```
[-2, 1, -3, 4, -1, 2, 1, -5, 4]
```

Output:

```
6
```

The maximum-sum subarray is `[4, -1, 2, 1]`.

Answer, Kadane's algorithm:

```
function maxSubarraySum(arr) {
    let current = arr[0];
    let maximum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        current = Math.max(
            arr[i],
            current + arr[i]
        );

        maximum = Math.max(maximum, current);
    }

    return maximum;
}

console.log(maxSubarraySum(
    [-2, 1, -3, 4, -1, 2, 1, -5, 4]
));
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Important: This implementation assumes the array is non-empty.

### **Q89. Find the missing number**

Input:

```
[3, 0, 1]
```

Numbers should range from 0 to n.

Output:

```
2
```

Answer:

```
function missingNumber(arr) {
    const n = arr.length;
    const expected = n * (n + 1) / 2;

    let actual = 0;

    for (const num of arr) {
        actual += num;
    }

    return expected - actual;
}

console.log(missingNumber([3, 0, 1]));
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This sum-based solution assumes valid distinct values from 0 through n, with exactly one missing.

### **Q90. Find the longest substring without repeating characters**

Input:

```
"abcabcbb"
```

Output:

```
3
```

The longest substring is `"abc"`.

Answer:

```
function longestUniqueSubstring(str) {
    const seen = new Set();

    let left = 0;
    let maximum = 0;

    for (let right = 0; right < str.length; right++) {
        while (seen.has(str[right])) {
            seen.delete(str[left]);
            left++;
        }

        seen.add(str[right]);

        maximum = Math.max(
            maximum,
            right - left + 1
        );
    }

    return maximum;
}

console.log(longestUniqueSubstring("abcabcbb"));
```

Complexity:

- Expected time: O(n).
- Auxiliary space: O(d).

This is a sliding-window problem.

### **Q91. Search for an element using binary search**

Input:

```
arr = [2, 5, 8, 12, 16, 23]
target = 12
```

Output:

```
3
```

Answer:

```
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor(
            left + (right - left) / 2
        );

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}
```

Complexity:

- Time: O(log n).
- Auxiliary space: O(1).

### **Q92. Find the first occurrence of a number in a sorted array**

Input:

```
[1, 2, 2, 2, 3, 4]
```

Target:

```
2
```

Output:

```
1
```

Answer:

```
function firstOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let answer = -1;

    while (left <= right) {
        const mid = Math.floor(
            left + (right - left) / 2
        );

        if (arr[mid] === target) {
            answer = mid;
            right = mid - 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return answer;
}
```

Complexity:

- Time: O(log n).
- Auxiliary space: O(1).

### **Q93. Merge two sorted arrays**

Input:

```
[1, 3, 5]
[2, 4, 6]
```

Output:

```
[1, 2, 3, 4, 5, 6]
```

Answer:

```
function mergeSorted(a, b) {
    let i = 0;
    let j = 0;

    const result = [];

    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) {
            result.push(a[i++]);
        } else {
            result.push(b[j++]);
        }
    }

    while (i < a.length) {
        result.push(a[i++]);
    }

    while (j < b.length) {
        result.push(b[j++]);
    }

    return result;
}
```

Complexity:

- Time: O(n + m).
- Output space: O(n + m).

### **Q94. Sort an array containing only 0, 1 and 2**

Input:

```
[2, 0, 2, 1, 1, 0]
```

Output:

```
[0, 0, 1, 1, 2, 2]
```

Answer:

```
function sortColors(arr) {
    let low = 0;
    let mid = 0;
    let high = arr.length - 1;

    while (mid <= high) {
        if (arr[mid] === 0) {
            [arr[low], arr[mid]] =
                [arr[mid], arr[low]];

            low++;
            mid++;
        } else if (arr[mid] === 1) {
            mid++;
        } else {
            [arr[mid], arr[high]] =
                [arr[high], arr[mid]];

            high--;
        }
    }

    return arr;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This is the Dutch National Flag algorithm.

### **Q95. Find the maximum sum of a subarray of size k**

Input:

```
arr = [2, 1, 5, 1, 3, 2]
k = 3
```

Output:

```
9
```

The subarray is `[5, 1, 3]`.

Answer:

```
function maxSum(arr, k) {
    if (k <= 0 || k > arr.length) {
        return null;
    }

    let sum = 0;

    for (let i = 0; i < k; i++) {
        sum += arr[i];
    }

    let maximum = sum;

    for (let i = k; i < arr.length; i++) {
        sum += arr[i];
        sum -= arr[i - k];

        maximum = Math.max(maximum, sum);
    }

    return maximum;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).


## **Arrays**

### **1. What is an array?**

An array is a data structure used to store multiple values in a single variable.

Without an array:

```
let employee1 = "Rahul";
let employee2 = "Priya";
let employee3 = "Arun";
```

With an array:

```
let employees = ["Rahul", "Priya", "Arun"];
```

You access each element using its index.

```
console.log(employees[0]); // Rahul
console.log(employees[1]); // Priya
console.log(employees[2]); // Arun
```

**Important:** JavaScript arrays use zero-based indexing.

The first element is at index `0`, not index `1`.

**Array memory illustration**

## **Rahul**

Index 0

## **Priya**

Index 1

## **Arun**

Index 2

## **Sneha**

Index 3

Conceptual illustration. JavaScript does not guarantee that all array elements occupy consecutive physical memory locations.

### **How do arrays work internally?**

In languages such as C, a traditional array stores elements in a contiguous block of memory. This makes index-based access efficient.

For example, suppose:

- Starting memory address = 1000
- Each element occupies 4 bytes.
- You want the element at index 3.

The address calculation is:

1000 + (3 * 4) = 1012

The computer calculates the location directly.

JavaScript arrays are different. They are dynamic objects with array-specific behavior. Engines often optimize arrays for fast indexed access, but they do not guarantee contiguous storage.

### **Important array operations and complexities**

| Operation             | Example       | Typical time   |
| --------------------- | ------------- | -------------- |
| Access                | `arr[2]`      | O(1)           |
| Update                | `arr[2] = 50` | O(1)           |
| Add at end            | `push()`      | O(1) amortized |
| Remove from end       | `pop()`       | O(1)           |
| Add at beginning      | `unshift()`   | O(n)           |
| Remove from beginning | `shift()`     | O(n)           |
| Search                | `includes()`  | O(n)           |
| Traverse              | `for` loop    | O(n)           |

These are typical complexities. JavaScript engine implementation and array structure can affect individual operations.

### **Accessing and updating elements**

```
let numbers = [10, 20, 30, 40, 50];

// Access
console.log(numbers[2]); // 30

// Update
numbers[2] = 100;

console.log(numbers); 
// [10, 20, 100, 40, 50]
```

Dry run:

1. `numbers[2]` accesses the third element.
2. Its value is `30`.
3. `numbers[2] = 100` replaces `30` with `100`.
4. The array length remains `5`.

Time complexity: O(1) for each indexed operation.

### **Inserting elements**

**A. Insert at the end**

```
let arr = [10, 20, 30];

arr.push(40);

console.log(arr);
// [10, 20, 30, 40]
```

`push()` adds an element at the end.

Amortized time complexity: O(1).

**B. Insert at the beginning**

```
let arr = [10, 20, 30];

arr.unshift(5);

console.log(arr);
// [5, 10, 20, 30]
```

Why O(n)?

The existing elements need to move to higher indexes.

**C. Insert at a specific index**

```
let arr = [10, 20, 40, 50];

arr.splice(2, 0, 30);

console.log(arr);
// [10, 20, 30, 40, 50]
```

Understand the arguments:

```
arr.splice(startIndex, deleteCount, newElement);
```

Here:

- `2`: Start at index 2.
- `0`: Delete zero elements.
- `30`: Insert 30.

Time complexity: O(n) in the general case because elements might need to shift.

### **Deleting elements**

**A. Delete from the end**

```
let arr = [10, 20, 30, 40];

arr.pop();

console.log(arr);
// [10, 20, 30]
```

Time: O(1).

**B. Delete from the beginning**

```
let arr = [10, 20, 30, 40];

arr.shift();

console.log(arr);
// [20, 30, 40]
```

Time: O(n).

**C. Delete from a specific index**

```
let arr = [10, 20, 30, 40];

arr.splice(1, 1);

console.log(arr);
// [10, 30, 40]
```

This removes one element starting at index 1.

Time: O(n) in the general case.

## **Interview questions with answers**

**Q1. Why is accessing an array element O(1)?**

Because the index identifies the element directly. The system does not need to search through every preceding element.

**Q2. Why is insertion at the beginning O(n)?**

Existing elements need to shift to make room for the new element.

**Q3. What is the difference between&#x20;**`push()`**&#x20;and&#x20;**`unshift()`**?**

- `push()` adds an element at the end.
- `unshift()` adds an element at the beginning.

**Q4. What is the difference between&#x20;**`pop()`**&#x20;and&#x20;**`shift()`**?**

- `pop()` removes the last element.
- `shift()` removes the first element.

**Q5. Does&#x20;**`splice()`**&#x20;modify the original array?**

Yes. `splice()` changes the original array.

**Q6. Does&#x20;**`slice()`**&#x20;modify the original array?**

No. `slice()` returns a shallow copy of the selected portion.

```
let arr = [10, 20, 30, 40];

let result = arr.slice(1, 3);

console.log(result); // [20, 30]
console.log(arr);    // [10, 20, 30, 40]
```

## **Practice questions with answers**

**Q7. What is the output?**

```
let arr = [5, 10, 15];

arr.push(20);
arr.unshift(1);
arr.pop();

console.log(arr);
```

Answer:

```
[1, 5, 10, 15]
```

**Q8. What is the output?**

```
let arr = [10, 20, 30, 40];

arr.splice(1, 2, 99);

console.log(arr);
```

Answer:

```
[10, 99, 40]
```

Explanation:

- Start at index 1.
- Delete 2 elements: `20` and `30`.
- Insert `99`.

**Q9. What is the output?**

```
let arr = [1, 2, 3, 4];

let result = arr.slice(1, 3);

result.push(100);

console.log(arr);
console.log(result);
```

Answer:

```
[1, 2, 3, 4]
[2, 3, 100]
```

The original array remains unchanged.

## **Array traversal**

Traversal means visiting every element of an array one by one.

Example:

```
let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
```

Output:

```
10
20
30
40
50
```

Dry run:

| Iteration | i | numbers[i] |
| --------- | - | ---------- |
| 1         | 0 | 10         |
| 2         | 1 | 20         |
| 3         | 2 | 30         |
| 4         | 3 | 40         |
| 5         | 4 | 50         |

The loop stops when `i` becomes 5 because `5 < 5` is false.

Complexity:

- Time: O(n), because we visit all n elements.
- Auxiliary space: O(1), because we use only one loop variable.

### **Alternative traversal methods**

Using `for...of`:

```
let numbers = [10, 20, 30];

for (let value of numbers) {
    console.log(value);
}
```

Using `forEach()`:

```
numbers.forEach(function(value) {
    console.log(value);
});
```

Interview tip: Know all three methods. A traditional `for` loop gives you direct control over the index and is useful for many algorithm problems.

## **Finding the sum of array elements**

Problem: Given an array, calculate the sum of all its elements.

Input:

```
[10, 20, 30, 40]
```

Output:

```
100
```

Approach:

1. Create a variable `sum` initialized to 0.
2. Traverse the array.
3. Add each element to `sum`.
4. Return the final sum.

Code:

```
function findSum(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }

    return sum;
}

console.log(findSum([10, 20, 30, 40]));
```

Dry run:

| i       | arr[i] | sum |
| ------- | ------ | --- |
| Initial | -      | 0   |
| 0       | 10     | 10  |
| 1       | 20     | 30  |
| 2       | 30     | 60  |
| 3       | 40     | 100 |

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Finding the largest element**

Problem: Find the largest number in an array without using `Math.max()`.

Input:

```
[12, 45, 7, 89, 23]
```

Output:

```
89
```

Code:

```
function findLargest(arr) {
    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }

    return largest;
}

console.log(findLargest([12, 45, 7, 89, 23]));
```

Dry run:

| Current element | largest before comparison | largest after comparison |
| --------------- | ------------------------- | ------------------------ |
| 45              | 12                        | 45                       |
| 7               | 45                        | 45                       |
| 89              | 45                        | 89                       |
| 23              | 89                        | 89                       |

Why initialize `largest` with `arr[0]` instead of `0`?

Consider:

```
[-10, -5, -20, -2]
```

If you initialize `largest = 0`, the answer incorrectly becomes 0, even though 0 is not in the array.

Initializing with the first element handles negative numbers correctly.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Edge case: An empty array has no largest element. In production code, validate the input first.

```
function findLargest(arr) {
    if (arr.length === 0) {
        return null;
    }

    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }

    return largest;
}
```

## **Finding the smallest element**

The logic is similar.

```
function findSmallest(arr) {
    if (arr.length === 0) {
        return null;
    }

    let smallest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }

    return smallest;
}

console.log(findSmallest([12, 45, 7, 89, 23]));
```

Output:

```
7
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Searching for an element, Linear Search**

Problem: Find whether a given number exists in an array.

Input:

```
arr = [10, 25, 30, 45, 50]
target = 30
```

Output:

```
2
```

Here, we return the index of the target.

Code:

```
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}

console.log(linearSearch([10, 25, 30, 45, 50], 30));
```

Dry run:

| Index | Element | Comparison       |
| ----- | ------- | ---------------- |
| 0     | 10      | 10 === 30, false |
| 1     | 25      | 25 === 30, false |
| 2     | 30      | 30 === 30, true  |

The function immediately returns 2.

Why return `-1`?

Because array indexes start at 0. A value of `-1` indicates the target was not found.

Complexity:

| Case    | Time |
| ------- | ---- |
| Best    | Θ(1) |
| Average | Θ(n) |
| Worst   | Θ(n) |

Auxiliary space: O(1).

Important interview follow-up:

What if the target appears multiple times?

```
[10, 20, 30, 20, 40]
```

The above implementation returns the first occurrence, index 1.

To find every occurrence:

```
function findAllOccurrences(arr, target) {
    let indexes = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            indexes.push(i);
        }
    }

    return indexes;
}

console.log(findAllOccurrences([10, 20, 30, 20, 40], 20));
```

Output:

```
[1, 3]
```

Complexity:

- Time: O(n).
- Auxiliary space: O(k), where k is the number of matches stored in the output array.

## **Reversing an array manually**

Problem: Reverse an array without using `reverse()`.

Input:

```
[10, 20, 30, 40, 50]
```

Output:

```
[50, 40, 30, 20, 10]
```

Approach: Use two pointers.

- `left` starts at index 0.
- `right` starts at the last index.
- Swap the two elements.
- Move `left` forward.
- Move `right` backward.
- Stop when `left` is no longer less than `right`.

Code:

```
function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let temp = arr[left];

        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }

    return arr;
}

console.log(reverseArray([10, 20, 30, 40, 50]));
```

Dry run:

**Initial array**

**10**

0

**20**

1

**30**

2

**40**

3

**50**

4

left = 0, right = 4

**After first swap**

**50**

0

**20**

1

**30**

2

**40**

3

**10**

4

left = 1, right = 3

**After second swap**

**50**

0

**40**

1

**30**

2

**20**

3

**10**

4

left = 2, right = 2. Loop stops.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Important: This implementation modifies the original array.

If you want to preserve the original:

```
function reverseArrayCopy(arr) {
    let result = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }

    return result;
}
```

This version uses O(n) additional space.

## **Interview questions and answers**

**Q1. Why do we use&#x20;**`arr.length - 1`**&#x20;for the last index?**

Because array indexes start at 0. An array with 5 elements has indexes 0 through 4.

**Q2. What happens if you access an invalid index?**

```
let arr = [10, 20, 30];

console.log(arr[5]);
```

Output: `undefined`.

**Q3. What is the difference between returning&#x20;**`-1`**&#x20;and&#x20;**`undefined`**&#x20;in a search function?**

`-1` is an explicit signal that the target was not found. `undefined` often indicates that no value was returned or that a property or index is missing. Both are possible, but use a consistent convention.

**Q4. Can you reverse an array without creating another array?**

Yes. Use two pointers and swap elements in place. This takes O(n) time and O(1) auxiliary space.

**Q5. What is the complexity of finding both the largest and smallest elements in one traversal?**

O(n) time and O(1) auxiliary space. You maintain two variables and update them during the same traversal.

## **More coding questions with answers**

These are useful for service-company screening rounds and entry-level product-company interviews.

### **Problem 1: Count even and odd numbers**

Input:

```
[1, 2, 3, 4, 5, 6]
```

Output:

```
Even: 3
Odd: 3
```

Solution:

```
function countEvenOdd(arr) {
    let even = 0;
    let odd = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }

    return { even, odd };
}

console.log(countEvenOdd([1, 2, 3, 4, 5, 6]));
```

Complexity: O(n) time, O(1) auxiliary space.

### **Problem 2: Find the second-largest distinct element**

Input:

```
[10, 5, 20, 8, 20]
```

Output:

```
10
```

Solution:

```
function secondLargest(arr) {
    let largest = -Infinity;
    let second = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            second = largest;
            largest = arr[i];
        } else if (
            arr[i] > second &&
            arr[i] !== largest
        ) {
            second = arr[i];
        }
    }

    return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 5, 20, 8, 20]));
```

Dry run:

| Element | largest | second    |
| ------- | ------- | --------- |
| 10      | 10      | -Infinity |
| 5       | 10      | 5         |
| 20      | 20      | 10        |
| 8       | 20      | 10        |
| 20      | 20      | 10        |

Complexity: O(n) time, O(1) auxiliary space.

The function returns `null` if no second distinct element exists.

### **Problem 3: Move all zeros to the end**

Input:

```
[0, 1, 0, 3, 12]
```

Output:

```
[1, 3, 12, 0, 0]
```

Solution:

```
function moveZeros(arr) {
    let position = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[position] = arr[i];
            position++;
        }
    }

    while (position < arr.length) {
        arr[position] = 0;
        position++;
    }

    return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
```

How it works:

1. `position` tracks where the next non-zero value belongs.
2. The first loop copies all non-zero elements forward.
3. The second loop fills the remaining positions with zero.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This solution preserves the relative order of non-zero elements.

## **Inserting an element without&#x20;**`splice()`

Suppose you have:

```
let arr = [10, 20, 30, 40];
```

You want to insert `25` at index `2`.

Expected result:

```
[10, 20, 25, 30, 40]
```

How do you make space?

You shift existing elements one position to the right, starting from the end.

**Before insertion**

**10**

Index 0

**20**

Index 1

**30**

Index 2

**40**

Index 3

**After shifting**

**10**

Index 0

**20**

Index 1

**30**

Index 2

**30**

Index 3

**40**

Index 4

Index 2 is now available for the new value.

**After insertion**

**10**

Index 0

**20**

Index 1

**25**

Index 2

**30**

Index 3

**40**

Index 4

### **JavaScript implementation**

```
function insertAtIndex(arr, index, value) {
    if (index < 0 || index > arr.length) {
        return arr;
    }

    for (let i = arr.length - 1; i >= index; i--) {
        arr[i + 1] = arr[i];
    }

    arr[index] = value;

    return arr;
}

let numbers = [10, 20, 30, 40];

console.log(insertAtIndex(numbers, 2, 25));
```

Output:

```
[10, 20, 25, 30, 40]
```

### **Dry run**

Initially:

```
[10, 20, 30, 40]
```

The loop starts at the last index, 3.

| Iteration | Operation         | Array                |
| --------- | ----------------- | -------------------- |
| 1         | `arr[4] = arr[3]` | [10, 20, 30, 40, 40] |
| 2         | `arr[3] = arr[2]` | [10, 20, 30, 30, 40] |
| 3         | `arr[2] = arr[1]` | [10, 20, 20, 30, 40] |
| 4         | Stop              | Index 2 reached      |

Then:

```
arr[2] = 25;
```

Final array:

```
[10, 20, 25, 30, 40]
```

Why do we start from the end?

If we started from the beginning, we would overwrite elements before moving them.

For example:

```
arr[2] = arr[1];
arr[3] = arr[2];
```

After the first operation, the original value at index 2 is lost. The second operation copies the overwritten value instead of the original one.

### **Complexity**

| Case                | Time |
| ------------------- | ---- |
| Insert at beginning | O(n) |
| Insert in middle    | O(n) |
| Insert at end       | O(1) |

Auxiliary space: O(1).

This implementation assumes the array has enough capacity to accept another element. JavaScript handles its dynamic array storage internally.

## **Deleting an element without&#x20;**`splice()`

Suppose you have:

```
let arr = [10, 20, 30, 40, 50];
```

Delete the element at index 2.

Expected result:

```
[10, 20, 40, 50]
```

How?

Shift every element after index 2 one position to the left.

### **JavaScript implementation**

```
function deleteAtIndex(arr, index) {
    if (index < 0 || index >= arr.length) {
        return arr;
    }

    for (let i = index; i < arr.length - 1; i++) {
        arr[i] = arr[i + 1];
    }

    arr.length--;

    return arr;
}

let numbers = [10, 20, 30, 40, 50];

console.log(deleteAtIndex(numbers, 2));
```

Output:

```
[10, 20, 40, 50]
```

### **Dry run**

Initially:

```
[10, 20, 30, 40, 50]
```

| Iteration | Operation         | Array                |
| --------- | ----------------- | -------------------- |
| 1         | `arr[2] = arr[3]` | [10, 20, 40, 40, 50] |
| 2         | `arr[3] = arr[4]` | [10, 20, 40, 50, 50] |
| 3         | Stop              | -                    |

Finally:

```
arr.length--;
```

The length changes from 5 to 4.

Final array:

```
[10, 20, 40, 50]
```

Why do we need `arr.length--`?

Shifting changes the values at existing indexes. It does not automatically remove the final duplicate position.

### **Complexity**

- Delete from beginning: O(n).
- Delete from middle: O(n).
- Delete from end: O(1).
- Auxiliary space: O(1).

## **Static arrays vs dynamic arrays**

This is a common data structures interview topic.

### **Static array**

A static array has a fixed size.

Example in C:

```
int numbers[5];
```

You allocate space for five integers.

You cannot increase the array's allocated size directly.

### **Dynamic array**

A dynamic array grows when you add more elements.

JavaScript arrays support dynamic growth.

```
let numbers = [10, 20];

numbers.push(30);
numbers.push(40);
numbers.push(50);

console.log(numbers);
```

Output:

```
[10, 20, 30, 40, 50]
```

You do not manually allocate or resize its storage.

### **How dynamic arrays grow**

A typical dynamic array implementation maintains:

- Size: number of elements currently stored.
- Capacity: number of elements it has room to store.

Suppose its capacity is 4.

**Initial capacity: 4**

**10**

**20**

**30**

**40**

Size = 4, Capacity = 4

**After adding another element**

**10**

**20**

**30**

**40**

**50**

**-**

**-**

**-**

Illustrative resizing: capacity grows to 8. The actual growth policy depends on the implementation.

When capacity becomes full, a typical dynamic array:

1. Allocates a larger storage area.
2. Copies existing elements.
3. Adds the new element.
4. Releases the old storage when appropriate.

This resizing operation takes O(n) time.

However, adding an element with `push()` has amortized O(1) time.

### **What does amortized O(1) mean?**

It means that although some individual insertions take O(n) due to resizing, the average cost per insertion over a long sequence of insertions is O(1).

Example:

| Insertion | Possible operation        | Cost |
| --------- | ------------------------- | ---- |
| 1         | Add element               | O(1) |
| 2         | Add element               | O(1) |
| 3         | Add element               | O(1) |
| 4         | Add element               | O(1) |
| 5         | Resize and copy, then add | O(n) |

The expensive resize does not happen on every insertion.

This is why dynamic arrays offer efficient insertion at the end.

## **Important array edge cases**

Interviewers often test whether your solution handles unusual inputs.

| Input           | What to consider   |
| --------------- | ------------------ |
| `[]`            | Empty array        |
| `[10]`          | Single element     |
| `[5, 5, 5]`     | All elements equal |
| `[-5, -10, -2]` | Negative numbers   |
| `[0, 0, 0]`     | All zeros          |
| `[1, 2, 3, 4]`  | Already sorted     |
| `[4, 3, 2, 1]`  | Reverse sorted     |
| `[1, 2, 2, 3]`  | Duplicate elements |

You should also consider:

- Invalid indexes.
- Target not found.
- Repeated target values.
- Whether the function modifies the original array.
- Whether the array contains only numbers or mixed data types.

## **Interview questions with answers**

**Q1. Why does insertion at index 0 take O(n)?**

Because all existing elements need to shift one position to the right.

**Q2. Why does deletion at the last index take O(1)?**

No remaining elements need to shift. We only reduce the array length.

**Q3. What is the difference between size and capacity?**

- Size is the number of elements currently stored.
- Capacity is the number of elements the allocated storage can hold.

**Q4. Why is&#x20;**`push()`**&#x20;amortized O(1), rather than always O(1)?**

Occasional resizing requires copying existing elements, which takes O(n). Across many insertions, the average cost per insertion remains O(1).

**Q5. Are JavaScript arrays fixed-size?**

No. JavaScript arrays support dynamic growth and shrinking.

**Q6. Does&#x20;**`delete arr[2]`**&#x20;remove an element and reduce the array length?**

No.

```
let arr = [10, 20, 30, 40];

delete arr[2];

console.log(arr);
console.log(arr.length);
```

Output:

```
[10, 20, empty, 40]
4
```

The array has a hole at index 2. Its length remains 4.

Use `splice()` or manual shifting when you want to remove an element and close the gap.

## **Coding interview problems with answers**

### **Problem 1: Remove all occurrences of a given value**

Input:

```
arr = [3, 2, 2, 3, 4, 2]
value = 2
```

Output:

```
[3, 3, 4]
```

Optimized solution using two pointers:

```
function removeElement(arr, value) {
    let position = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== value) {
            arr[position] = arr[i];
            position++;
        }
    }

    arr.length = position;

    return arr;
}

console.log(removeElement([3, 2, 2, 3, 4, 2], 2));
```

Explanation:

- `i` examines every element.
- `position` tracks where the next retained element belongs.
- When an element is not equal to `value`, copy it to `position`.
- Finally, reduce the array length.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

### **Problem 2: Check whether an array is sorted**

Assume ascending order.

Input:

```
[10, 20, 30, 40]
```

Output:

```
true
```

Solution:

```
function isSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }

    return true;
}

console.log(isSorted([10, 20, 30, 40]));
console.log(isSorted([10, 30, 20, 40]));
```

Output:

```
true
false
```

Why start at index 1?

We compare each element with its previous element. Index 0 has no previous element.

Complexity:

- Best: O(1), if the first comparison fails.
- Worst: O(n).
- Auxiliary space: O(1).

An empty or single-element array is considered sorted.

### **Problem 3: Rotate an array to the right by one position**

Input:

```
[1, 2, 3, 4, 5]
```

Output:

```
[5, 1, 2, 3, 4]
```

Solution:

```
function rotateRightByOne(arr) {
    if (arr.length === 0) {
        return arr;
    }

    let last = arr[arr.length - 1];

    for (let i = arr.length - 1; i > 0; i--) {
        arr[i] = arr[i - 1];
    }

    arr[0] = last;

    return arr;
}

console.log(rotateRightByOne([1, 2, 3, 4, 5]));
```

Dry run:

1. Save the last element, `5`.
2. Move `4` to index 4.
3. Move `3` to index 3.
4. Move `2` to index 2.
5. Move `1` to index 1.
6. Put `5` at index 0.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Additional interview follow-ups**

| Question                                   | Answer                                                            |
| ------------------------------------------ | ----------------------------------------------------------------- |
| Is array insertion always O(n)?            | No. Adding at the end is amortized O(1).                          |
| Is array deletion always O(n)?             | No. Removing the last element is O(1).                            |
| Does `slice()` change the original array?  | No.                                                               |
| Does `splice()` change the original array? | Yes.                                                              |
| Does `delete` reduce array length?         | No.                                                               |
| What is amortized analysis?                | Analysis of average operation cost over a sequence of operations. |
| Can JavaScript arrays store mixed types?   | Yes.                                                              |
| Are JavaScript array indexes zero-based?   | Yes.                                                              |

## **Check your understanding**

**1. You insert an element at index 0 in an array containing n elements. What is the time complexity?**

O(1)

O(log n)

O(n)

O(n²)

**2. What does delete arr[1] do?**

Removes the element and reduces length

Creates a hole and keeps the length unchanged

Shifts all elements left

Deletes the entire array

**3. Why is push() amortized O(1)?**

It never resizes

Every insertion copies all elements

Occasional expensive resizing is spread across many insertions

It uses binary search

## **Check your understanding answers**

### **1. Inserting an element at index 0**

Correct answer: O(n)

All existing elements must shift one position to the right to make room for the new element.

For example:

```
[10, 20, 30, 40]
```

Insert `5` at index 0:

```
[5, 10, 20, 30, 40]
```

We move 4 existing elements. Therefore, the time complexity is O(n).

### **2. What does&#x20;**`delete arr[1]`**&#x20;do?**

Correct answer: Creates a hole and keeps the length unchanged

Example:

```
let arr = [10, 20, 30];

delete arr[1];

console.log(arr);        // [10, empty, 30]
console.log(arr.length); // 3
```

It removes the property at index 1. It does not shift the remaining elements or reduce the array length.

### **3. Why is&#x20;**`push()`**&#x20;amortized O(1)?**

Correct answer: Occasional expensive resizing is spread across many insertions

Most `push()` operations take O(1).

When the underlying storage becomes full, the engine might allocate more capacity and move existing elements. That particular operation takes O(n).

But this expensive operation happens occasionally. Across many insertions, the average cost per insertion remains O(1).

## **Two-dimensional arrays**

So far, we have worked with one-dimensional arrays.

Now let's understand two-dimensional arrays, also called 2D arrays or matrices.

### **What is a 2D array?**

A 2D array stores data in rows and columns.

Think of an Excel spreadsheet.

**Example: Employee scores**

| **Index** | **Column 0** | **Column 1** | **Column 2** |
| --------- | ------------ | ------------ | ------------ |
| **Row 0** | **85**       | **90**       | **78**       |
| **Row 1** | **75**       | **88**       | **92**       |
| **Row 2** | **90**       | **82**       | **86**       |

JavaScript representation:

```
let scores = [
    [85, 90, 78],
    [75, 88, 92],
    [90, 82, 86]
];
```

Here:

- There are 3 rows.
- Each row contains 3 columns.
- Total elements = 3 × 3 = 9.

### **Accessing elements**

Syntax:

```
array[rowIndex][columnIndex]
```

Examples:

```
console.log(scores[0][0]); // 85
console.log(scores[0][2]); // 78
console.log(scores[1][1]); // 88
console.log(scores[2][2]); // 86
```

Understand this carefully:

```
scores[1]
```

Returns the entire second row:

```
[75, 88, 92]
```

But:

```
scores[1][2]
```

Returns the third element of that row:

```
92
```

### **Traversing a 2D array**

We use nested loops.

- Outer loop controls rows.
- Inner loop controls columns.

```
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(matrix[i][j]);
    }
}
```

Output:

```
1
2
3
4
5
6
7
8
9
```

Dry run:

| Outer loop `i` | Inner loop `j` | Element |
| -------------- | -------------- | ------- |
| 0              | 0              | 1       |
| 0              | 1              | 2       |
| 0              | 2              | 3       |
| 1              | 0              | 4       |
| 1              | 1              | 5       |
| 1              | 2              | 6       |
| 2              | 0              | 7       |
| 2              | 1              | 8       |
| 2              | 2              | 9       |

Time complexity: O(r × c), where r is the number of rows and c is the number of columns.

Auxiliary space: O(1).

For a square matrix with n rows and n columns, time complexity is O(n²).

### **Calculate the sum of all matrix elements**

Problem:

Find the sum of all elements.

Input:

```
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
```

Output:

```
45
```

Solution:

```
function matrixSum(matrix) {
    let sum = 0;

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            sum += matrix[i][j];
        }
    }

    return sum;
}

console.log(matrixSum([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]));
```

Complexity:

- Time: O(r × c).
- Auxiliary space: O(1).

### **Find the largest element in a matrix**

Input:

```
[
    [10, 25, 30],
    [45, 12, 18],
    [20, 60, 15]
]
```

Output:

```
60
```

Solution:

```
function findLargest(matrix) {
    if (matrix.length === 0) {
        return null;
    }

    let largest = -Infinity;

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            if (matrix[i][j] > largest) {
                largest = matrix[i][j];
            }
        }
    }

    return largest;
}
```

Complexity:

- Time: O(r × c).
- Auxiliary space: O(1).

### **Calculate the sum of each row**

Input:

```
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
```

Output:

```
[6, 15, 24]
```

Solution:

```
function rowSums(matrix) {
    let result = [];

    for (let i = 0; i < matrix.length; i++) {
        let sum = 0;

        for (let j = 0; j < matrix[i].length; j++) {
            sum += matrix[i][j];
        }

        result.push(sum);
    }

    return result;
}
```

Dry run:

- Row 0: 1 + 2 + 3 = 6
- Row 1: 4 + 5 + 6 = 15
- Row 2: 7 + 8 + 9 = 24

Complexity:

- Time: O(r × c).
- Auxiliary space: O(r) for the result array.

### **Calculate the sum of each column**

Input:

```
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
```

Output:

```
[12, 15, 18]
```

Solution:

```
function columnSums(matrix) {
    if (matrix.length === 0) {
        return [];
    }

    let result = [];

    for (let j = 0; j < matrix[0].length; j++) {
        let sum = 0;

        for (let i = 0; i < matrix.length; i++) {
            sum += matrix[i][j];
        }

        result.push(sum);
    }

    return result;
}
```

Explanation:

For column 0:

```
1 + 4 + 7 = 12
```

For column 1:

```
2 + 5 + 8 = 15
```

For column 2:

```
3 + 6 + 9 = 18
```

Complexity:

- Time: O(r × c).
- Auxiliary space: O(c).

This example assumes a rectangular matrix with equal column counts in every row.

## **Important matrix operations**

### **A. Main diagonal**

The main diagonal contains elements where the row index equals the column index.

For this matrix:

```
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
```

**1**

**2**

**3**

**4**

**5**

**6**

**7**

**8**

**9**

Highlighted values: 1, 5, 9

Code:

```
function mainDiagonalSum(matrix) {
    let sum = 0;

    for (let i = 0; i < matrix.length; i++) {
        sum += matrix[i][i];
    }

    return sum;
}
```

Output: `15`.

Time complexity: O(n), for an n × n matrix.

### **B. Secondary diagonal**

The secondary diagonal contains elements where:

i+j=n-1

For a 3 × 3 matrix, the elements are:

```
3, 5, 7
```

Code:

```
function secondaryDiagonalSum(matrix) {
    let n = matrix.length;
    let sum = 0;

    for (let i = 0; i < n; i++) {
        sum += matrix[i][n - 1 - i];
    }

    return sum;
}
```

Output: `15`.

Time complexity: O(n).

### **C. Transpose of a matrix**

Transpose means converting rows into columns and columns into rows.

Original:

```
[
    [1, 2, 3],
    [4, 5, 6]
]
```

Transpose:

```
[
    [1, 4],
    [2, 5],
    [3, 6]
]
```

Code:

```
function transpose(matrix) {
    if (matrix.length === 0) {
        return [];
    }

    let rows = matrix.length;
    let cols = matrix[0].length;
    let result = [];

    for (let j = 0; j < cols; j++) {
        let newRow = [];

        for (let i = 0; i < rows; i++) {
            newRow.push(matrix[i][j]);
        }

        result.push(newRow);
    }

    return result;
}

console.log(transpose([
    [1, 2, 3],
    [4, 5, 6]
]));
```

Complexity:

- Time: O(r × c).
- Auxiliary space: O(r × c) for the output matrix.

## **Matrix interview questions with answers**

**Q1. What is a two-dimensional array?**

An array whose elements are themselves arrays. It represents data in rows and columns.

**Q2. How do you access an element in a matrix?**

Using `matrix[row][column]`.

**Q3. What is the time complexity of traversing a matrix?**

O(r × c), because every element is visited.

**Q4. What is the difference between a main and secondary diagonal?**

- Main diagonal: `matrix[i][i]`.
- Secondary diagonal: `matrix[i][n - 1 - i]`.

**Q5. What is a matrix transpose?**

It converts rows into columns and columns into rows.

**Q6. Does JavaScript guarantee a rectangular 2D array?**

No. JavaScript arrays can contain rows of different lengths. These are called jagged arrays.

Example:

```
let matrix = [
    [1, 2],
    [3, 4, 5],
    [6]
];
```

Use `matrix[i].length` when traversing rows of potentially different lengths.

## **Additional coding questions**

### **Problem 1: Find a target in a matrix**

Input:

```
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

target = 5;
```

Output:

```
Found at row 1, column 1
```

Solution:

```
function searchMatrix(matrix, target) {
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            if (matrix[i][j] === target) {
                return [i, j];
            }
        }
    }

    return [-1, -1];
}
```

Complexity:

- Worst-case time: O(r × c).
- Auxiliary space: O(1).

### **Problem 2: Reverse every row**

Input:

```
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
```

Output:

```
[
    [3, 2, 1],
    [6, 5, 4],
    [9, 8, 7]
]
```

Solution:

```
function reverseRows(matrix) {
    for (let i = 0; i < matrix.length; i++) {
        let left = 0;
        let right = matrix[i].length - 1;

        while (left < right) {
            let temp = matrix[i][left];
            matrix[i][left] = matrix[i][right];
            matrix[i][right] = temp;

            left++;
            right--;
        }
    }

    return matrix;
}
```

Complexity:

- Time: O(r × c).
- Auxiliary space: O(1).

## **Linked Lists**

### **What is a linked list?**

A linked list is a linear data structure made up of individual elements called nodes.

Each node contains:

1. Data, the value stored in the node.
2. A pointer or reference to the next node.

Unlike an array, linked-list nodes do not need to occupy consecutive memory locations.

**Singly linked list**

**10**

Data

Node 1

**20**

Data

Node 2

**30**

Data

Node 3

**NULL**

Each node points to the next node. The final node points to null.

For example, an array looks like this:

```
let arr = [10, 20, 30];
```

A linked list conceptually looks like this:

```
10 → 20 → 30 → null
```

Both store the same values. Their internal structures differ.

### **Why do we need linked lists?**

Let's compare arrays and linked lists.

| Feature                 | Array                   | Linked list               |
| ----------------------- | ----------------------- | ------------------------- |
| Storage                 | Indexed collection      | Connected nodes           |
| Access by index         | O(1)                    | O(n)                      |
| Search                  | O(n)                    | O(n)                      |
| Insert at beginning     | O(n)                    | O(1)                      |
| Delete at beginning     | O(n)                    | O(1)                      |
| Insert after known node | O(n) for array shifting | O(1)                      |
| Extra memory            | Usually lower           | Stores pointer references |

Important: Inserting after a known linked-list node takes O(1), but finding that node first takes O(n) in a singly linked list.

Linked lists are useful when you frequently insert or remove elements at known positions.

They are less efficient when you frequently access elements by index.

### **Understanding a node**

Let's create our first node.

```
let node = {
    data: 10,
    next: null
};

console.log(node.data); // 10
console.log(node.next); // null
```

Explanation:

- `data` stores the actual value.
- `next` stores a reference to another node.
- `null` means there is no next node.

Now create two nodes.

```
let first = {
    data: 10,
    next: null
};

let second = {
    data: 20,
    next: null
};

first.next = second;

console.log(first.data);      // 10
console.log(first.next.data); // 20
```

What happened?

Initially, both nodes were independent.

After:

```
first.next = second;
```

The first node points to the second node.

**Node connection**

**First node**

# **10**

next → second

**Second node**

# **20**

next → null

This connection is the basic principle behind linked lists.

### **Creating a Node class**

In real implementations, we use a class to create nodes.

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let first = new Node(10);
let second = new Node(20);

first.next = second;

console.log(first.data);      // 10
console.log(first.next.data); // 20
```

Understand the constructor:

```
constructor(data) {
    this.data = data;
    this.next = null;
}
```

When you execute:

```
let first = new Node(10);
```

JavaScript creates an object equivalent to:

```
{
    data: 10,
    next: null
}
```

`this` refers to the newly created object.

### **Creating a complete linked list**

Now let's connect three nodes.

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let first = new Node(10);
let second = new Node(20);
let third = new Node(30);

first.next = second;
second.next = third;
```

The structure becomes:

```
first
  |
  v
  10 → 20 → 30 → null
```

But how do we access the linked list?

We use a variable called `head`.

The head stores a reference to the first node.

```
let head = first;
```

Now:

```
console.log(head.data);           // 10
console.log(head.next.data);      // 20
console.log(head.next.next.data); // 30
```

Remember:

- `head` points to the first node.
- `head.next` points to the second node.
- `head.next.next` points to the third node.
- `head.next.next.next` is `null`.

### **Traversing a linked list**

Traversal means visiting every node from the first node to the last node.

Unlike arrays, we cannot directly access the third node using an index.

We must follow the references.

```
function traverse(head) {
    let current = head;

    while (current !== null) {
        console.log(current.data);
        current = current.next;
    }
}
```

Complete example:

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let first = new Node(10);
let second = new Node(20);
let third = new Node(30);

first.next = second;
second.next = third;

let head = first;

function traverse(head) {
    let current = head;

    while (current !== null) {
        console.log(current.data);
        current = current.next;
    }
}

traverse(head);
```

Output:

```
10
20
30
```

### **Dry run of traversal**

Initially:

```
let current = head;
```

`current` points to the first node.

| Step | current.data | Action                 |
| ---- | ------------ | ---------------------- |
| 1    | 10           | Print 10, move to next |
| 2    | 20           | Print 20, move to next |
| 3    | 30           | Print 30, move to next |
| 4    | null         | Stop                   |

Why do we use:

```
current = current.next;
```

Because it moves the reference to the next node.

If you forget this statement, the loop never reaches `null`. It becomes an infinite loop.

Complexity:

- Time: O(n), because every node is visited.
- Auxiliary space: O(1), because we use only one pointer variable.

## **Types of linked lists**

There are three main types you should understand.

**1. Singly linked list**

**10**

**20**

**30**

null

Each node points only to the next node. You can traverse forward.

**2. Doubly linked list**

**10**

**20**

**30**

Each node has both `prev` and `next` references. You can traverse in both directions.

**3. Circular linked list**

**10**

**20**

**30**

Back to 10

The last node points back to the first node instead of null.

We will implement these types separately.

## **9. Linked-list interview questions with answers**

**Q1. What is a node?**

A node is an object that stores data and a reference to another node.

**Q2. What is the head of a linked list?**

The head is a reference to the first node.

**Q3. What does&#x20;**`null`**&#x20;indicate?**

In a normal singly linked list, it indicates the end of the list.

**Q4. Why is accessing an element by index O(n)?**

Because you must start at the head and follow the next references until you reach the required position.

**Q5. Why is insertion at the beginning O(1)?**

You create a new node, point it to the current head, and update the head.

**Q6. Does a linked list require contiguous memory?**

No. Its nodes can exist at different memory locations. References connect them.

**Q7. What happens if you lose the head reference?**

You lose the direct entry point to the list. Without another reference to its nodes, you cannot traverse the list.

## **Coding questions with answers**

### **Problem 1: Count the number of nodes**

```
function countNodes(head) {
    let count = 0;
    let current = head;

    while (current !== null) {
        count++;
        current = current.next;
    }

    return count;
}
```

For:

```
10 → 20 → 30 → null
```

Output: `3`.

Time: O(n).

Auxiliary space: O(1).

### **Problem 2: Search for a value**

```
function searchLinkedList(head, target) {
    let current = head;

    while (current !== null) {
        if (current.data === target) {
            return true;
        }

        current = current.next;
    }

    return false;
}
```

Example:

```
console.log(searchLinkedList(head, 20)); // true
console.log(searchLinkedList(head, 50)); // false
```

Time:

- Best: O(1).
- Worst: O(n).

Auxiliary space: O(1).

## **Important differences to remember**

| Concept       | Array               | Linked list                       |
| ------------- | ------------------- | --------------------------------- |
| First element | `arr[0]`            | `head`                            |
| Next element  | `arr[1]`            | `head.next`                       |
| Last element  | `arr[arr.length-1]` | Node whose `next` is null         |
| Move forward  | Increase index      | Follow `next`                     |
| Length        | `arr.length`        | Count nodes or maintain a counter |

## **Implementing a complete singly linked list**

Now we will build a complete linked list using JavaScript classes.

## **Create the Node class**

Every node stores two things:

- `data`: the value.
- `next`: reference to the next node.

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
```

Example:

```
let node1 = new Node(10);
let node2 = new Node(20);

node1.next = node2;
```

Structure:

```
10 → 20 → null
```

## **Create the LinkedList class**

We will maintain two properties:

- `head`: reference to the first node.
- `size`: number of nodes.

```
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
}
```

Initially:

```
head = null
size = 0
```

The list is empty.

## **Insert at the beginning**

Suppose the current list is:

```
20 → 30 → null
```

We want to insert `10` at the beginning.

Expected result:

```
10 → 20 → 30 → null
```

Logic:

1. Create a new node.
2. Point the new node to the current head.
3. Update head to the new node.
4. Increase size.

Code:

```
insertAtBeginning(data) {
    let newNode = new Node(data);

    newNode.next = this.head;

    this.head = newNode;

    this.size++;
}
```

### **Dry run**

Initially:

```
head
 |
 v
20 → 30 → null
```

Step 1:

```
let newNode = new Node(10);
```

Step 2:

```
newNode.next = this.head;
```

Now the new node points to 20.

Step 3:

```
this.head = newNode;
```

Final:

```
head
 |
 v
10 → 20 → 30 → null
```

Complexity:

- Time: O(1).
- Auxiliary space: O(1) per insertion.

Why O(1)?

We do not traverse the existing list. We only update two references.

## **Insert at the end**

Suppose:

```
10 → 20 → null
```

Insert `30`.

Expected:

```
10 → 20 → 30 → null
```

Logic:

1. Create a new node.
2. If the list is empty, make it the head.
3. Otherwise, traverse to the last node.
4. Connect the last node to the new node.
5. Increase size.

Code:

```
insertAtEnd(data) {
    let newNode = new Node(data);

    if (this.head === null) {
        this.head = newNode;
    } else {
        let current = this.head;

        while (current.next !== null) {
            current = current.next;
        }

        current.next = newNode;
    }

    this.size++;
}
```

### **Dry run**

Initially:

```
10 → 20 → null
```

Create:

```
let newNode = new Node(30);
```

Set:

```
let current = this.head;
```

Now `current` points to 10.

Check:

```
current.next !== null
```

It is true. Move forward:

```
current = current.next;
```

Now `current` points to 20.

Check again:

```
current.next !== null
```

It is false because 20 is the last node.

Connect:

```
current.next = newNode;
```

Final:

```
10 → 20 → 30 → null
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Why O(n)?

We might need to visit every node to find the last one.

Interview follow-up: How do you make insertion at the end O(1)?

Maintain a `tail` reference pointing to the last node. We will discuss this optimization later.

## **Insert at a specific position**

Suppose:

```
10 → 20 → 40 → null
```

Insert `30` at position 2.

We use zero-based positions.

Expected:

```
10 → 20 → 30 → 40 → null
```

Logic:

1. Validate the position.
2. If position is 0, insert at the beginning.
3. Otherwise, reach the node at position `index - 1`.
4. Point the new node to the next node.
5. Point the previous node to the new node.
6. Increase size.

Code:

```
insertAtPosition(data, index) {
    if (index < 0 || index > this.size) {
        return false;
    }

    if (index === 0) {
        this.insertAtBeginning(data);
        return true;
    }

    let newNode = new Node(data);
    let current = this.head;

    for (let i = 0; i < index - 1; i++) {
        current = current.next;
    }

    newNode.next = current.next;
    current.next = newNode;

    this.size++;

    return true;
}
```

### **Dry run**

Initial:

```
10 → 20 → 40 → null
```

We want to insert 30 at index 2.

First:

```
let current = this.head;
```

`current` points to 10.

Loop:

```
for (let i = 0; i < index - 1; i++)
```

Since index is 2, the loop runs once.

Now `current` points to 20.

Next:

```
newNode.next = current.next;
```

The new node points to 40.

Then:

```
current.next = newNode;
```

20 now points to 30.

Final:

```
10 → 20 → 30 → 40 → null
```

Complexity:

- Best: O(1), insertion at beginning.
- Worst: O(n), insertion near the end.
- Auxiliary space: O(1).

## **Delete from the beginning**

Suppose:

```
10 → 20 → 30 → null
```

Delete the first node.

Expected:

```
20 → 30 → null
```

Code:

```
deleteFromBeginning() {
    if (this.head === null) {
        return null;
    }

    let removedValue = this.head.data;

    this.head = this.head.next;

    this.size--;

    return removedValue;
}
```

Understand this line:

```
this.head = this.head.next;
```

Before:

```
head
 |
 v
10 → 20 → 30 → null
```

After:

```
head
 |
 v
20 → 30 → null
```

The list no longer references the first node. If nothing else references it, it becomes eligible for garbage collection.

Complexity:

- Time: O(1).
- Auxiliary space: O(1).

## **Delete from the end**

Suppose:

```
10 → 20 → 30 → null
```

Delete the last node.

Expected:

```
10 → 20 → null
```

In a singly linked list, we need to reach the second-last node.

Code:

```
deleteFromEnd() {
    if (this.head === null) {
        return null;
    }

    if (this.head.next === null) {
        let removedValue = this.head.data;
        this.head = null;
        this.size--;
        return removedValue;
    }

    let current = this.head;

    while (current.next.next !== null) {
        current = current.next;
    }

    let removedValue = current.next.data;

    current.next = null;

    this.size--;

    return removedValue;
}
```

### **Why&#x20;**`current.next.next !== null`**?**

We need to stop at the second-last node.

For:

```
10 → 20 → 30 → null
```

- `current` starts at 10.
- `current.next.next` is 30, so move to 20.
- Now `current.next.next` is null, so stop.

Then:

```
current.next = null;
```

The reference to the last node is removed.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Delete by value**

Suppose:

```
10 → 20 → 30 → 40 → null
```

Delete the node containing `30`.

Expected:

```
10 → 20 → 40 → null
```

Code:

```
deleteByValue(value) {
    if (this.head === null) {
        return false;
    }

    if (this.head.data === value) {
        this.head = this.head.next;
        this.size--;
        return true;
    }

    let current = this.head;

    while (
        current.next !== null &&
        current.next.data !== value
    ) {
        current = current.next;
    }

    if (current.next === null) {
        return false;
    }

    current.next = current.next.next;

    this.size--;

    return true;
}
```

### **Understand the key operation**

```
current.next = current.next.next;
```

Before:

```
10 → 20 → 30 → 40
```

Here `current` points to 20.

`current.next` points to 30.

`current.next.next` points to 40.

After the assignment:

```
10 → 20 → 40
```

We bypass the node containing 30.

Complexity:

- Best: O(1).
- Worst: O(n).
- Auxiliary space: O(1).

If duplicate values exist, this implementation removes the first matching node.

## **Search for a node**

We covered basic searching earlier. Now let's add it to our class.

```
search(value) {
    let current = this.head;
    let index = 0;

    while (current !== null) {
        if (current.data === value) {
            return index;
        }

        current = current.next;
        index++;
    }

    return -1;
}
```

Example:

```
10 → 20 → 30 → null
```

Searching for 30 returns index 2.

Complexity:

- Best: O(1).
- Worst: O(n).
- Auxiliary space: O(1).

## **Reverse a linked list**

Important interview problem

This is a common product-company coding question.

Input:

```
10 → 20 → 30 → null
```

Output:

```
30 → 20 → 10 → null
```

We use three pointers:

- `previous`
- `current`
- `nextNode`

Code:

```
reverse() {
    let previous = null;
    let current = this.head;

    while (current !== null) {
        let nextNode = current.next;

        current.next = previous;

        previous = current;

        current = nextNode;
    }

    this.head = previous;
}
```

### **Detailed dry run**

Initial:

```
previous = null
current = 10
```

**Initial**

10

20

30

null

previous = null, current = 10

**After first iteration**

10

20

30

null

previous = 10, current = 20

**After second iteration**

10

20

30

null

previous = 20, current = 30

**Final**

null

30

20

10

head = 30, and the reversed list ends at 10 → null

Why do we save `nextNode` first?

Because this statement:

```
current.next = previous;
```

changes the direction of the current node's link.

If we do not save the original next node first, we lose access to the remaining list.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Complete LinkedList implementation**

Here is the complete class with the operations we have covered.

```

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    insertAtBeginning(data) {
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    insertAtEnd(data) {
        let newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.size++;
    }

    insertAtPosition(data, index) {
        if (index < 0 || index > this.size) {
            return false;
        }

        if (index === 0) {
            this.insertAtBeginning(data);
            return true;
        }

        let newNode = new Node(data);
        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        newNode.next = current.next;
        current.next = newNode;
        this.size++;

        return true;
    }

    deleteFromBeginning() {
        if (this.head === null) return null;

        let value = this.head.data;
        this.head = this.head.next;
        this.size--;

        return value;
    }

    deleteFromEnd() {
        if (this.head === null) return null;

        if (this.head.next === null) {
            let value = this.head.data;
            this.head = null;
            this.size--;
            return value;
        }

        let current = this.head;

        while (current.next.next !== null) {
            current = current.next;
        }

        let value = current.next.data;
        current.next = null;
        this.size--;

        return value;
    }

    deleteByValue(value) {
        if (this.head === null) return false;

        if (this.head.data === value) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let current = this.head;

        while (
            current.next !== null &&
            current.next.data !== value
        ) {
            current = current.next;
        }

        if (current.next === null) return false;

        current.next = current.next.next;
        this.size--;

        return true;
    }

    search(value) {
        let current = this.head;
        let index = 0;

        while (current !== null) {
            if (current.data === value) return index;

            current = current.next;
            index++;
        }

        return -1;
    }

    reverse() {
        let previous = null;
        let current = this.head;

        while (current !== null) {
            let nextNode = current.next;
            current.next = previous;
            previous = current;
            current = nextNode;
        }

        this.head = previous;
    }

    print() {
        let current = this.head;
        let result = [];

        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }

        console.log(result.join(" → ") + " → null");
    }
}

// Usage
let list = new LinkedList();

list.insertAtEnd(10);
list.insertAtEnd(20);
list.insertAtEnd(30);

list.insertAtBeginning(5);
list.insertAtPosition(15, 2);

list.print();
// 5 → 10 → 15 → 20 → 30 → null

list.deleteByValue(15);
list.print();
// 5 → 10 → 20 → 30 → null

list.reverse();
list.print();
// 30 → 20 → 10 → 5 → null

console.log(list.search(20)); // 2
console.log(list.size);       // 4

```

## **Complexity reference**

| Operation           | Time | Auxiliary space |
| ------------------- | ---- | --------------- |
| Insert at beginning | O(1) | O(1)            |
| Insert at end       | O(n) | O(1)            |
| Insert at position  | O(n) | O(1)            |
| Delete at beginning | O(1) | O(1)            |
| Delete at end       | O(n) | O(1)            |
| Delete by value     | O(n) | O(1)            |
| Search              | O(n) | O(1)            |
| Traversal           | O(n) | O(1)            |
| Reverse             | O(n) | O(1)            |

These complexities assume a singly linked list without a maintained tail pointer.

## **Additional interview questions**

**Q1. Why do we need both&#x20;**`previous`**&#x20;and&#x20;**`current`**&#x20;when reversing a linked list?**

`previous` stores the already reversed part. `current` identifies the node whose link we are changing.

**Q2. Why do we use&#x20;**`current.next.next`**&#x20;when deleting the last node?**

We need to stop at the second-last node so we can set its `next` to null.

**Q3. What happens when you insert into an empty linked list?**

The new node becomes the head.

**Q4. What is the difference between deleting a node and deleting its reference?**

Deleting a node from the list means updating links so the node is no longer part of the list. JavaScript handles memory reclamation through garbage collection when an object becomes unreachable.

**Q5. Can we access the last node in O(1)?**

Only if we maintain a tail reference. Without one, we must traverse from the head.

## **Coding interview problems**

These are common linked-list interview problems.

### **Problem 1: Find the middle node**

Input:

```
10 → 20 → 30 → 40 → 50 → null
```

Output:

```
30
```

Use slow and fast pointers.

```
function findMiddle(head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    return slow;
}
```

Why does this work?

- Slow moves one node at a time.
- Fast moves two nodes at a time.
- When fast reaches the end, slow reaches the middle.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

For an even number of nodes, this implementation returns the second middle node.

### **Problem 2: Detect a cycle**

A cycle exists when a node points back to an earlier node instead of eventually reaching null.

Example:

```
10 → 20 → 30 → 40
      ↑         |
      └─────────┘
```

Use Floyd's cycle detection algorithm.

```
function hasCycle(head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;
        }
    }

    return false;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

The two pointers eventually meet if a cycle exists.

### **Problem 3: Find the nth node from the end**

Input:

```
10 → 20 → 30 → 40 → 50
n = 2
```

Output:

```
40
```

Solution using two pointers:

```
function nthFromEnd(head, n) {
    if (n <= 0) return null;

    let first = head;
    let second = head;

    for (let i = 0; i < n; i++) {
        if (first === null) return null;
        first = first.next;
    }

    while (first !== null) {
        first = first.next;
        second = second.next;
    }

    return second;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **What you should remember**

Linked-list interviews often focus on pointer manipulation.

You should understand these patterns:

- `current = current.next`: move forward.
- `current.next = newNode`: connect a new node.
- `current.next = current.next.next`: bypass a node.
- `previous = current`: move the previous pointer.
- `current.next = previous`: reverse a link.

## **Important interview problems**

## **Find the middle node**

This is a common interview question.

Input:

```
10 → 20 → 30 → 40 → 50 → null
```

Output:

```
30
```

We use the slow and fast pointer technique.

```
function findMiddle(head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    return slow;
}
```

### **Dry run**

| Iteration | Slow | Fast |
| --------- | ---- | ---- |
| Initial   | 10   | 10   |
| 1         | 20   | 30   |
| 2         | 30   | 50   |
| Stop      | 30   | null |

When fast reaches the end, slow is at the middle.

**What if there are an even number of nodes?**

Input:

```
10 → 20 → 30 → 40 → null
```

This implementation returns `30`, the second middle node.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Detect a cycle in a linked list**

A cycle occurs when a node points back to an earlier node.

**Example**

10

20

30

40

**40 points back to 20**

We use Floyd's Cycle Detection Algorithm, also called the tortoise and hare algorithm.

```
function hasCycle(head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;
        }
    }

    return false;
}
```

### **Why does it work?**

- Slow moves one node per iteration.
- Fast moves two nodes per iteration.
- If there is no cycle, fast eventually reaches `null`.
- If there is a cycle, fast eventually catches slow.

### **Dry run**

Suppose the list is:

```
10 → 20 → 30 → 40
      ↑         |
      └─────────┘
```

The cycle is:

```
20 → 30 → 40 → 20
```

| Iteration | Slow | Fast |
| --------- | ---- | ---- |
| Initial   | 10   | 10   |
| 1         | 20   | 30   |
| 2         | 30   | 20   |
| 3         | 40   | 40   |

Both pointers meet at 40.

The function returns `true`.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

### **Interview follow-up: Find where the cycle begins**

After detecting a meeting point:

1. Move slow back to head.
2. Keep fast at the meeting point.
3. Move both one node at a time.
4. Their next meeting point is the cycle's starting node.

```
function detectCycleStart(head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            slow = head;

            while (slow !== fast) {
                slow = slow.next;
                fast = fast.next;
            }

            return slow;
        }
    }

    return null;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Find the nth node from the end**

Input:

```
10 → 20 → 30 → 40 → 50
n = 2
```

Output:

```
40
```

We use two pointers with a gap of `n` nodes.

```
function nthFromEnd(head, n) {
    if (n <= 0) return null;

    let first = head;
    let second = head;

    for (let i = 0; i < n; i++) {
        if (first === null) return null;
        first = first.next;
    }

    while (first !== null) {
        first = first.next;
        second = second.next;
    }

    return second;
}
```

### **Dry run**

Initially:

```
10 → 20 → 30 → 40 → 50 → null
```

Move the first pointer two nodes ahead.

```
first  = 30
second = 10
```

Now move both pointers together.

| Iteration   | First | Second |
| ----------- | ----- | ------ |
| Initial gap | 30    | 10     |
| 1           | 40    | 20     |
| 2           | 50    | 30     |
| 3           | null  | 40     |

When first reaches null, second points to 40.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Remove duplicates from a sorted linked list**

Input:

```
10 → 10 → 20 → 20 → 30 → null
```

Output:

```
10 → 20 → 30 → null
```

Because the list is sorted, duplicate values appear next to each other.

Solution:

```
function removeDuplicates(head) {
    let current = head;

    while (current !== null && current.next !== null) {
        if (current.data === current.next.data) {
            current.next = current.next.next;
        } else {
            current = current.next;
        }
    }

    return head;
}
```

### **Dry run**

Initial:

```
10 → 10 → 20 → 20 → 30
```

First comparison:

```
current.data === current.next.data
```

Both are 10.

So:

```
current.next = current.next.next;
```

Now:

```
10 → 20 → 20 → 30
```

Next comparison: 10 and 20. They differ, so move current forward.

Then compare 20 and 20. Remove the duplicate.

Final:

```
10 → 20 → 30 → null
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Important: This solution assumes the linked list is sorted.

## **Merge two sorted linked lists**

Frequently asked coding problem

Input:

```
List 1: 10 → 30 → 50 → null

List 2: 20 → 40 → 60 → null
```

Output:

```
10 → 20 → 30 → 40 → 50 → 60 → null
```

Approach:

- Compare the first unprocessed node in each list.
- Attach the smaller node to the result.
- Move forward in the list from which you selected the node.
- Continue until one list is empty.
- Attach the remaining nodes.

### **JavaScript solution**

```
function mergeTwoLists(list1, list2) {
    let dummy = new Node(0);
    let current = dummy;

    while (list1 !== null && list2 !== null) {
        if (list1.data <= list2.data) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }

        current = current.next;
    }

    if (list1 !== null) {
        current.next = list1;
    } else {
        current.next = list2;
    }

    return dummy.next;
}
```

### **What is a dummy node?**

A dummy node is a temporary starting node.

```
let dummy = new Node(0);
```

It simplifies the logic because we always attach the next smallest node to `current.next`.

We return:

```
return dummy.next;
```

This skips the temporary dummy node.

### **Dry run**

Initial:

```
List 1: 10 → 30 → 50
List 2: 20 → 40 → 60
```

| Comparison | Selected node | Result                 |
| ---------- | ------------- | ---------------------- |
| 10 vs 20   | 10            | 10                     |
| 30 vs 20   | 20            | 10 → 20                |
| 30 vs 40   | 30            | 10 → 20 → 30           |
| 50 vs 40   | 40            | 10 → 20 → 30 → 40      |
| 50 vs 60   | 50            | 10 → 20 → 30 → 40 → 50 |

List 1 is now empty. Attach the remaining node 60.

Final:

```
10 → 20 → 30 → 40 → 50 → 60 → null
```

Complexity:

- Time: O(n + m), where n and m are the lengths of the two lists.
- Auxiliary space: O(1) for pointer variables and the dummy node. This implementation reuses the original nodes rather than allocating a new node for every element.

## **Check whether a linked list is a palindrome**

A palindrome reads the same forward and backward.

Examples:

```
10 → 20 → 20 → 10
```

This is a palindrome.

```
10 → 20 → 30
```

This is not a palindrome.

### **Optimized approach**

1. Find the middle node.
2. Reverse the second half.
3. Compare the first half and reversed second half.
4. Return the result.

```
function isPalindrome(head) {
    if (head === null || head.next === null) {
        return true;
    }

    let slow = head;
    let fast = head;

    while (fast.next !== null && fast.next.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    let previous = null;
    let current = slow.next;

    while (current !== null) {
        let nextNode = current.next;
        current.next = previous;
        previous = current;
        current = nextNode;
    }

    let first = head;
    let second = previous;

    while (second !== null) {
        if (first.data !== second.data) {
            return false;
        }

        first = first.next;
        second = second.next;
    }

    return true;
}
```

This version reverses the second half and leaves it reversed after comparison. In production code, restore the original links if the caller expects the list to remain unchanged.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Doubly linked lists**

So far, we have studied singly linked lists.

A doubly linked list has two references in every node:

- `prev`: points to the previous node.
- `next`: points to the next node.

**Doubly linked list**

**10**

prev: null

**20**

prev and next

**30**

next: null

### **Create a doubly linked list node**

```
class DoublyNode {
    constructor(data) {
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}
```

Create three nodes:

```
let first = new DoublyNode(10);
let second = new DoublyNode(20);
let third = new DoublyNode(30);

first.next = second;

second.prev = first;
second.next = third;

third.prev = second;
```

Now you can traverse in both directions.

Forward:

```
let current = first;

while (current !== null) {
    console.log(current.data);
    current = current.next;
}
```

Output:

```
10
20
30
```

Backward:

```
let current = third;

while (current !== null) {
    console.log(current.data);
    current = current.prev;
}
```

Output:

```
30
20
10
```

### **Doubly linked list insertion at the beginning**

```
function insertAtBeginning(head, data) {
    let newNode = new DoublyNode(data);

    if (head !== null) {
        newNode.next = head;
        head.prev = newNode;
    }

    return newNode;
}
```

Time complexity: O(1).

### **Doubly linked list deletion of a known node**

```
function deleteNode(node) {
    if (node === null) return;

    if (node.prev !== null) {
        node.prev.next = node.next;
    }

    if (node.next !== null) {
        node.next.prev = node.prev;
    }
}
```

This assumes you already have a valid reference to the node and separately update the list's head or tail if the removed node is one of them.

Time complexity: O(1).

### **Singly vs doubly linked lists**

| Feature           | Singly                   | Doubly                   |
| ----------------- | ------------------------ | ------------------------ |
| References        | `next`                   | `prev`, `next`           |
| Traversal         | Forward                  | Both directions          |
| Memory            | Lower                    | Higher                   |
| Delete known node | Often need previous node | O(1) with node reference |
| Implementation    | Simpler                  | More complex             |

Examples of real-world use:

- Browser history.
- Undo and redo operations.
- Navigation between items.
- LRU cache implementations.

## **Linked-list interview questions and answers**

**Q1. What is Floyd's cycle detection algorithm?**

An algorithm that uses slow and fast pointers to detect a cycle in O(n) time and O(1) auxiliary space.

**Q2. Why do we use a dummy node when merging sorted lists?**

It avoids separate logic for creating the first result node and simplifies pointer updates.

**Q3. Can we perform binary search on a linked list efficiently?**

No. Binary search requires efficient access to the middle element. Finding the middle of a linked list takes O(n) traversal. For a standard linked list, binary search does not provide the usual O(log n) time.

**Q4. What is the difference between a singly and doubly linked list?**

A singly linked list supports forward traversal. A doubly linked list supports forward and backward traversal.

**Q5. What is the time complexity of reversing a linked list?**

O(n) time and O(1) auxiliary space using an iterative solution.

**Q6. How do you find the cycle's starting node?**

Detect a meeting point using slow and fast pointers. Reset one pointer to the head, then move both one step at a time. Their next meeting point is the cycle's start.

**Q7. Why is deleting a known node O(1) in a doubly linked list?**

Because the node contains references to both its previous and next nodes. We update those two neighboring links directly.

## **More coding interview problems**

These are additional questions worth knowing.

| Level  | Problem                            | Main technique            |
| ------ | ---------------------------------- | ------------------------- |
| Easy   | Count nodes                        | Traversal                 |
| Easy   | Search a value                     | Traversal                 |
| Easy   | Remove duplicates from sorted list | Pointer manipulation      |
| Medium | Find middle node                   | Slow and fast pointers    |
| Medium | Nth node from end                  | Two pointers              |
| Medium | Reverse linked list                | Three pointers            |
| Medium | Merge two sorted lists             | Two pointers              |
| Medium | Detect cycle                       | Floyd's algorithm         |
| Medium | Find cycle starting node           | Floyd's algorithm         |
| Medium | Check palindrome                   | Reverse second half       |
| Hard   | Reverse nodes in groups of k       | Pointer manipulation      |
| Hard   | Merge k sorted lists               | Heap / divide and conquer |
| Hard   | Copy list with random pointer      | Hash map / interweaving   |
| Hard   | Find intersection of two lists     | Two pointers              |

**Remember:** You do not need to memorize every implementation. Understand how references change. That is the core skill behind linked-list problems.

### **Circular linked list**

In a normal singly linked list, the last node points to `null`.

In a circular linked list, the last node points back to the first node.

**Normal linked list**

**10**

**20**

**30**

null

**Circular linked list**

**10**

**20**

**30**

10

The last node points back to the first node.

Example implementation:

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let first = new Node(10);
let second = new Node(20);
let third = new Node(30);

first.next = second;
second.next = third;
third.next = first;
```

Notice:

```
third.next = first;
```

There is no `null` at the end.

### **How do you traverse a circular linked list?**

A normal linked list uses:

```
while (current !== null)
```

This condition never becomes false in a circular list.

Instead, stop when you reach the starting node again.

```
function displayCircularList(head) {
    if (head === null) return;

    let current = head;

    do {
        console.log(current.data);
        current = current.next;
    } while (current !== head);
}
```

Output:

```
10
20
30
```

Why use `do...while`?

It processes the first node before checking whether the pointer has returned to the head.

### **Applications**

- Round-robin CPU scheduling.
- Multiplayer turn rotation.
- Repeated playlist navigation.
- Circular task scheduling.

### **Tail pointer optimization**

Our earlier linked-list implementation maintained only:

```
this.head = null;
```

To insert at the end, we had to traverse the entire list.

Time complexity: O(n).

We can maintain another reference called `tail`.

```
this.head = null;
this.tail = null;
```

Now the tail always points to the last node.

head

tail

**10**

next

**20**

next

**30**

next: null

### **Complete implementation**

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    insertAtBeginning(data) {
        let newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }

        this.size++;
    }

    insertAtEnd(data) {
        let newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }

        this.size++;
    }

    deleteFromBeginning() {
        if (this.head === null) return null;

        let deletedValue = this.head.data;
        this.head = this.head.next;

        if (this.head === null) {
            this.tail = null;
        }

        this.size--;
        return deletedValue;
    }

    display() {
        let current = this.head;
        let result = [];

        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }

        console.log(result.join(" → "));
    }
}
```

Try it:

```
let list = new LinkedList();

list.insertAtEnd(10);
list.insertAtEnd(20);
list.insertAtEnd(30);

list.display();

console.log(list.head.data);
console.log(list.tail.data);
console.log(list.size);
```

Output:

```
10 → 20 → 30
10
30
3
```

### **Complexity comparison**

| Operation           | Without tail | With tail |
| ------------------- | ------------ | --------- |
| Insert at beginning | O(1)         | O(1)      |
| Insert at end       | O(n)         | O(1)      |
| Delete at beginning | O(1)         | O(1)      |
| Search              | O(n)         | O(n)      |
| Delete at end       | O(n)         | O(n)      |

A tail pointer makes insertion at the end faster. It does not make deletion at the end O(1) in a singly linked list because we still need to find the node before the tail.

### **Common linked-list mistakes**

These mistakes often appear in coding interviews.

**Mistake 1: Losing the remaining list**

Incorrect:

```
current.next = previous;
current = current.next;
```

You overwrite the original next reference before saving it.

Correct:

```
let nextNode = current.next;

current.next = previous;

previous = current;
current = nextNode;
```

**Mistake 2: Forgetting the empty-list condition**

Always consider:

```
if (head === null)
```

**Mistake 3: Forgetting the one-node condition**

For example, when deleting the last node, you must update both head and tail if the list becomes empty.

**Mistake 4: Comparing node values instead of references**

For cycle detection:

```
slow === fast
```

Correct.

```
slow.data === fast.data
```

Incorrect. Different nodes can contain identical values.

**Mistake 5: Creating an infinite loop**

Circular lists need a stopping condition based on returning to the starting node, not `null`.

## **Test your understanding**

**1. What is the time complexity of inserting a node at the end when a tail pointer is maintained?**

O(1)

O(n)

O(log n)

O(n²)

**2. What does the last node point to in a circular linked list?**

null

The previous node

The first node

A new node

**3. Why do we save current.next before reversing a linked list?**

To count nodes

To avoid losing the remaining list

To sort the list

To find the tail

**4. Which condition correctly detects a meeting in Floyd's cycle algorithm?**

slow\.data === fast.data

slow === fast

slow\.next === null

fast === head

**5. What is the time complexity of deleting the last node in a singly linked list with a tail pointer?**

O(1)

O(log n)

O(n)

O(n²)

## **Test your understanding answers**

1\. What is the time complexity of inserting a node at the end when a tail pointer is maintained?

Answer: O(1)

The tail pointer already references the last node. We attach the new node directly and update the tail.

2\. What does the last node point to in a circular linked list?

Answer: The first node.

The last node points back to the head instead of `null`.

3\. Why do we save `current.next` before reversing a linked list?

Answer: To avoid losing the remaining list.

We save the next node before changing the current node's link.

4\. Which condition correctly detects a meeting in Floyd's cycle algorithm?

Answer: `slow === fast`

We compare node references, not their data. Two different nodes might contain the same value.

5\. What is the time complexity of deleting the last node in a singly linked list with a tail pointer?

Answer: O(n)

The tail identifies the last node, but we still need to traverse from the head to find the node before it.

## **Stacks**

### **What is a stack?**

A stack is a linear data structure that follows the LIFO principle.

LIFO means Last In, First Out.

The last element you insert is the first element you remove.

Think of a stack of plates.

- You place a plate on top.
- You remove a plate from the top.
- You cannot directly remove a plate from the middle without moving the plates above it.

This is how a stack works.

### **Important stack operations**

A stack mainly supports these operations:

| Operation          | Meaning                          |
| ------------------ | -------------------------------- |
| `push()`           | Add an element to the top        |
| `pop()`            | Remove the top element           |
| `peek()` / `top()` | View the top element             |
| `isEmpty()`        | Check whether the stack is empty |
| `size()`           | Get the number of elements       |

Let's understand each one.

**Push**

Add an element to the top.

```
let stack = [];

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack);
```

Output:

```
[10, 20, 30]
```

The top element is `30`.

**Pop**

Remove the top element.

```
let removed = stack.pop();

console.log(removed);
console.log(stack);
```

Output:

```
30
[10, 20]
```

The last inserted element was removed first.

**Peek**

View the top element without removing it.

```
let top = stack[stack.length - 1];

console.log(top);
```

Output:

```
20
```

The stack remains unchanged.

**isEmpty**

```
console.log(stack.length === 0);
```

Returns `false` because the stack contains elements.

### **Visual dry run**

Let's perform these operations:

```
let stack = [];

stack.push(10);
stack.push(20);
stack.push(30);
stack.pop();
stack.push(40);
stack.pop();
```

Follow the changes:

**push(10)**

Step 1

**10**

Top ↑

**push(20)**

Step 2

**10**

**20**

Top ↑

**push(30)**

Step 3

**10**

**20**

**30**

Top ↑

**pop()**

Step 4

**10**

**20**

Top ↑

**push(40)**

Step 5

**10**

**20**

**40**

Top ↑

**pop()**

Step 6

**10**

**20**

Top ↑

Final stack:

```
[10, 20]
```

Top element: `20`.

### **Implement a stack using a JavaScript array**

JavaScript arrays provide built-in `push()` and `pop()` methods.

We can use them to implement a stack.

```
class Stack {
    constructor() {
        this.items = [];
    }

    push(element) {
        this.items.push(element);
    }

    pop() {
        if (this.isEmpty()) {
            return "Stack is empty";
        }

        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) {
            return "Stack is empty";
        }

        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }

    display() {
        console.log(this.items);
    }
}
```

### **Test the implementation**

```
let stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

stack.display();

console.log(stack.peek());
console.log(stack.pop());

stack.display();

console.log(stack.size());
console.log(stack.isEmpty());
```

Output:

```
[10, 20, 30]
30
30
[10, 20]
2
false
```

Notice that `peek()` returns `30` without removing it. `pop()` returns and removes `30`.

### **Stack time and space complexity**

| Operation | Time complexity |
| --------- | --------------- |
| Push      | O(1) amortized  |
| Pop       | O(1)            |
| Peek      | O(1)            |
| isEmpty   | O(1)            |
| Size      | O(1)            |
| Search    | O(n)            |

Space complexity: O(n) for storing n elements.

Array resizing explains why `push()` is O(1) amortized. An occasional resize takes O(n), but the average cost across many insertions remains O(1).

### **Where do stacks appear in real applications?**

1. Browser history: Back navigation uses stack-like behavior.
2. Undo operations: The latest action is undone first.
3. Function calls: JavaScript uses the call stack.
4. Expression evaluation: Compilers use stacks to process expressions.
5. Parentheses validation: Stacks help match opening and closing brackets.
6. Backtracking: Algorithms use stacks to return to earlier states.

### **Common interview questions**

**Q1. What is LIFO?**

Last In, First Out. The last inserted element is removed first.

**Q2. What is the difference between push and pop?**

`push()` inserts an element. `pop()` removes and returns the top element.

**Q3. What happens when you pop an empty JavaScript array?**

It returns `undefined`. Our custom implementation checks for an empty stack first.

**Q4. Is accessing the top element O(1)?**

Yes. We access it using `stack[stack.length - 1]`.

**Q5. Can we implement a stack using a linked list?**

Yes. Insert and delete at the head. Both operations take O(1) time.

## **Practice questions**

**1. A stack contains [5, 10, 15]. What does pop() return?**

5

10

15

undefined

**2. Which operation returns the top element without removing it?**

push()

pop()

peek()

shift()

**3. What is the time complexity of peek() using an array?**

O(n)

O(log n)

O(1)

O(n²)

**4. What principle does a stack follow?**

FIFO

LIFO

Random access

Sorted order

**5. What does JavaScript return when pop() is called on an empty array?**

null

0

false

undefined

## **Practice questions answers**

1\. A stack contains `[5, 10, 15]`. What does `pop()` return?

Answer: `15`

&#x20;  A stack follows LIFO. The last inserted element is removed first.

2\. Which operation returns the top element without removing it?

Answer: `peek()`

&#x20;  It reads the top element but leaves the stack unchanged.

3\. What is the time complexity of `peek()` using an array?

&#x20;  Answer: O(1)

We access the last element directly using `stack[stack.length - 1]`.

4\. What principle does a stack follow?

&#x20;  Answer: LIFO (Last In, First Out).

&#x20;  The last element inserted is the first one removed.

5\. What does JavaScript return when `pop()` is called on an empty array?

Answer: `undefined`

JavaScript's built-in `Array.prototype.pop()` returns `undefined` when the array is empty.

## **Implementing a stack using a linked list**

### **Why use a linked list?**

An array-based stack uses:

```
this.items = [];
```

A linked-list stack uses nodes connected through references.

Each node contains:

- `data`: the stored value.
- `next`: reference to the next node.

We will insert and remove nodes at the beginning of the linked list.

Why the beginning?

Because insertion and deletion at the head both take O(1) time.

### **Visual representation**

Suppose we insert 10, 20 and 30.

TOP

**30**

Top node

**20**

Node

**10**

Node

null

The last inserted element, 30, is at the top.

### **Complete implementation**

```
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class Stack {
    constructor() {
        this.top = null;
        this.count = 0;
    }

    push(data) {
        let newNode = new Node(data);

        newNode.next = this.top;
        this.top = newNode;

        this.count++;
    }

    pop() {
        if (this.isEmpty()) {
            return "Stack is empty";
        }

        let removedValue = this.top.data;

        this.top = this.top.next;

        this.count--;

        return removedValue;
    }

    peek() {
        if (this.isEmpty()) {
            return "Stack is empty";
        }

        return this.top.data;
    }

    isEmpty() {
        return this.top === null;
    }

    size() {
        return this.count;
    }

    display() {
        let current = this.top;

        while (current !== null) {
            console.log(current.data);
            current = current.next;
        }
    }
}
```

Let's understand the important methods.

### **Understanding push()**

```
push(data) {
    let newNode = new Node(data);

    newNode.next = this.top;
    this.top = newNode;

    this.count++;
}
```

Suppose the current stack is:

```
TOP → 20 → 10 → null
```

Now execute:

```
stack.push(30);
```

Step 1. Create a new node.

```
let newNode = new Node(30);
```

Step 2. Connect the new node to the current top.

```
newNode.next = this.top;
```

Now:

```
30 → 20 → 10 → null
```

Step 3. Update the top pointer.

```
this.top = newNode;
```

Now 30 becomes the top element.

Step 4. Increase the count.

```
this.count++;
```

Time complexity: O(1).

### **Understanding pop()**

```
pop() {
    if (this.isEmpty()) {
        return "Stack is empty";
    }

    let removedValue = this.top.data;

    this.top = this.top.next;

    this.count--;

    return removedValue;
}
```

Suppose:

```
TOP → 30 → 20 → 10 → null
```

Execute:

```
stack.pop();
```

Step 1. Store the top value.

```
let removedValue = this.top.data;
```

`removedValue` is 30.

Step 2. Move the top pointer to the next node.

```
this.top = this.top.next;
```

Now:

```
TOP → 20 → 10 → null
```

The node containing 30 is no longer part of the stack.

Step 3. Decrease the count.

```
this.count--;
```

Step 4. Return the removed value.

```
return removedValue;
```

Time complexity: O(1).

### **Test the implementation**

```
let stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log("Stack elements:");
stack.display();

console.log("Top:", stack.peek());

console.log("Removed:", stack.pop());

console.log("New top:", stack.peek());

console.log("Size:", stack.size());
```

Output:

```
Stack elements:
30
20
10
Top: 30
Removed: 30
New top: 20
Size: 2
```

### **Array vs linked-list implementation**

| Feature               | Array stack         | Linked-list stack           |
| --------------------- | ------------------- | --------------------------- |
| Push                  | O(1) amortized      | O(1)                        |
| Pop                   | O(1)                | O(1)                        |
| Peek                  | O(1)                | O(1)                        |
| Search                | O(n)                | O(n)                        |
| Memory                | Dynamic array       | Separate node objects       |
| Extra pointer storage | No per-element link | One next reference per node |

Both implementations support the main stack operations efficiently.

## **Interview problem: Valid parentheses**

Frequently asked

This is one of the most important stack problems.

### **Problem**

Given a string containing these brackets:

- `()`
- `{}`
- `[]`

Determine whether the brackets are balanced.

Examples:

| Input      | Output  |
| ---------- | ------- |
| `"()"`     | `true`  |
| `"()[]{}"` | `true`  |
| `"(]"`     | `false` |
| `"([)]"`   | `false` |
| `"{[]}"`   | `true`  |
| `"((("`    | `false` |

### **Why do we need a stack?**

Consider:

```
{ [ ( ) ] }
```

The last opening bracket is the first one that must close.

That is exactly LIFO.

### **Approach**

1. Create an empty stack.
2. Read the string character by character.
3. If you find an opening bracket, push it.
4. If you find a closing bracket:
   - Check whether the stack is empty.
   - Pop the top opening bracket.
   - Check whether the pair matches.
5. At the end, the stack must be empty.

### **JavaScript solution**

```
function isValid(s) {
    let stack = [];

    let pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    for (let char of s) {

        if (char === "(" || char === "{" || char === "[") {
            stack.push(char);
        }

        else {
            if (stack.length === 0) {
                return false;
            }

            let top = stack.pop();

            if (top !== pairs[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}
```

### **Detailed dry run**

Input:

```
isValid("{[]}")
```

Initial:

```
stack = []
```

| Character | Operation      | Stack |
| --------- | -------------- | ----- |
| `{`       | Push `{`       | `{`   |
| `[`       | Push `[`       | `{ [` |
| `]`       | Pop `[`, match | `{`   |
| `}`       | Pop `{`, match | Empty |

At the end:

```
return stack.length === 0;
```

Output:

```
true
```

### **Another dry run**

Input:

```
isValid("([)]")
```

| Character | Operation             | Stack    |
| --------- | --------------------- | -------- |
| `(`       | Push                  | `(`      |
| `[`       | Push                  | `( [`    |
| `)`       | Pop `[`, expected `(` | Mismatch |

The function returns `false`.

Why?

Because `[` must close before `(`. The closing order is incorrect.

### **Edge cases**

| Input      | Output | Reason                  |
| ---------- | ------ | ----------------------- |
| `""`       | true   | Empty stack at the end  |
| `"("`      | false  | Opening bracket remains |
| `")"`      | false  | No opening bracket      |
| `"[]"`     | true   | Correct pair            |
| `"([{}])"` | true   | Correct nesting         |
| `"[(])"`   | false  | Incorrect nesting       |

### **Complexity analysis**

Let n be the length of the string.

- Time: O(n), because we process each character once.
- Auxiliary space: O(n), because in the worst case every character is an opening bracket and gets pushed onto the stack.

## **More stack interview questions**

**Q1. Why does valid parentheses require a stack?**

Because the most recently opened bracket must close first.

**Q2. What happens if a closing bracket appears when the stack is empty?**

The input is invalid. There is no matching opening bracket.

**Q3. Why do we check whether the stack is empty at the end?**

To ensure no unmatched opening brackets remain.

**Q4. What is stack overflow?**

It occurs when a stack exceeds its available capacity or, in JavaScript, when recursive calls exceed the available call-stack capacity.

**Q5. What is stack underflow?**

It occurs when you try to remove an element from an empty stack.

**Q6. Which implementation is better, array or linked list?**

Both provide efficient push and pop. An array is usually simpler and has lower per-element memory overhead. A linked list avoids array resizing but allocates separate node objects.

## **Practice problems**

**1. What is the output of this sequence? push(10), push(20), pop(), push(30), peek()**

10

20

30

undefined

**2. What is the time complexity of push() in a linked-list stack?**

O(n)

O(log n)

O(1)

O(n²)

**3. What should isValid('([{}])') return?**

true

false

undefined

null

## **Practice problems answers**

1\. What is the output of this sequence?

```
push(10);
push(20);
pop();
push(30);
peek();
```

Answer: 30

Dry run:

| Operation | Stack    |
| --------- | -------- |
| push(10)  | [10]     |
| push(20)  | [10, 20] |
| pop()     | [10]     |
| push(30)  | [10, 30] |
| peek()    | [10, 30] |

`peek()` returns 30 without removing it.

2\. What is the time complexity of `push()` in a linked-list stack?

Answer: O(1)

A new node connects directly to the current top. No traversal is required.

3\. What should `isValid("([{}])")` return?

Answer: true


Dry run:

| Character | Operation      |
| --------- | -------------- |
| `(`       | Push           |
| `[`       | Push           |
| `{`       | Push           |
| `}`       | Pop `{`, match |
| `]`       | Pop `[`, match |
| `)`       | Pop `(`, match |

All brackets match in the correct order. The stack is empty at the end, so the result is `true`.

## **Three important coding problems**

## **1. Reverse a string using a stack**

**Problem:** Given a string, return its characters in reverse order.

Input:

```
"hello"
```

Output:

```
"olleh"
```

### **Approach**

A stack follows LIFO.

If we push each character, the last character inserted comes out first.

Steps:

1. Create an empty stack.
2. Push every character into it.
3. Pop characters one by one.
4. Build the reversed string.

### **JavaScript code**

```
function reverseString(str) {
    let stack = [];

    for (let char of str) {
        stack.push(char);
    }

    let reversed = "";

    while (stack.length > 0) {
        reversed += stack.pop();
    }

    return reversed;
}

console.log(reverseString("hello"));
```

Output:

```
olleh
```

### **Dry run**

Input: `"CAT"`

| Operation | Stack   | Reversed |
| --------- | ------- | -------- |
| Push C    | C       |          |
| Push A    | C, A    |          |
| Push T    | C, A, T |          |
| Pop       | C, A    | T        |
| Pop       | C       | TA       |
| Pop       | Empty   | TAC      |

Final answer: `"TAC"`.

### **Complexity**

- Time: O(n).
- Auxiliary space: O(n).

The stack stores n characters.

## **Next Greater Element**

Frequently asked in DSA interviews

**Problem:** For every element in an array, find the first greater element to its right.

If no greater element exists, return `-1`.

Input:

```
[4, 5, 2, 10, 8]
```

Output:

```
[5, 10, 10, -1, -1]
```

### **Understand the problem**

For each element:

- 4: The next greater element is 5.
- 5: The next greater element is 10.
- 2: The next greater element is 10.
- 10: No greater element exists to its right.
- 8: No greater element exists to its right.

### **Approach 1: Brute force**

For each element, check every element to its right until you find a greater value.

```
function nextGreaterBrute(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let answer = -1;

        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] > arr[i]) {
                answer = arr[j];
                break;
            }
        }

        result.push(answer);
    }

    return result;
}

console.log(nextGreaterBrute([4, 5, 2, 10, 8]));
```

Output:

```
[5, 10, 10, -1, -1]
```

Complexity:

- Time: O(n²) worst case.
- Auxiliary space: O(1), excluding the output array.
- Output space: O(n).

### **Approach 2: Optimized using a stack**

We can solve this in O(n) time using a monotonic stack.

A monotonic stack is a stack whose elements remain in a particular order.

Here, we maintain a decreasing stack of values.

**Algorithm:**

1. Create an empty stack.
2. Create a result array filled with `-1`.
3. Traverse the input array from right to left.
4. Remove stack elements smaller than or equal to the current element.
5. If the stack is not empty, its top is the next greater element.
6. Push the current element onto the stack.

### **JavaScript code**

```
function nextGreaterElement(arr) {
    let stack = [];
    let result = new Array(arr.length).fill(-1);

    for (let i = arr.length - 1; i >= 0; i--) {

        while (
            stack.length > 0 &&
            stack[stack.length - 1] <= arr[i]
        ) {
            stack.pop();
        }

        if (stack.length > 0) {
            result[i] = stack[stack.length - 1];
        }

        stack.push(arr[i]);
    }

    return result;
}

console.log(nextGreaterElement([4, 5, 2, 10, 8]));
```

Output:

```
[5, 10, 10, -1, -1]
```

### **Detailed dry run**

Input:

```
[4, 5, 2, 10, 8]
```

We traverse from right to left.

| Current | Stack before | Action                  | Result |
| ------- | ------------ | ----------------------- | ------ |
| 8       | Empty        | Push 8                  | -1     |
| 10      | [8]          | Remove 8, push 10       | -1     |
| 2       | [10]         | 10 is greater           | 10     |
| 5       | [10, 2]      | Remove 2, 10 is greater | 10     |
| 4       | [10, 5]      | 5 is greater            | 5      |

Final result:

```
[5, 10, 10, -1, -1]
```

### **Why is the optimized solution O(n)?**

At first glance, there is a `for` loop and a `while` loop.

But each element:

- Enters the stack once.
- Leaves the stack at most once.

Therefore, the total number of stack operations is proportional to n.

Time complexity: O(n).

Auxiliary space: O(n).

This is called amortized analysis.

## **Min Stack**

Popular product-company interview problem

**Problem:** Design a stack that supports these operations:

- `push(value)`: Insert an element.
- `pop()`: Remove the top element.
- `top()`: Return the top element.
- `getMin()`: Return the smallest element.

All operations must run in O(1) time.

### **Understand the challenge**

Consider these operations:

```
push(5);
push(3);
push(7);
push(2);
```

The stack is:

```
TOP → 2
      7
      3
      5
```

The minimum is 2.

Now execute:

```
pop();
```

The stack becomes:

```
TOP → 7
      3
      5
```

The minimum is now 3.

How do we track the minimum efficiently?

A normal stack does not provide direct access to its smallest element.

Scanning the entire stack for every `getMin()` would take O(n).

We need a better approach.

### **Approach: Use two stacks**

Maintain:

1. `stack`: Stores all values.
2. `minStack`: Stores the minimum value at each corresponding level.

Example:

| Operation | Main stack   | Min stack    |
| --------- | ------------ | ------------ |
| push(5)   | [5]          | [5]          |
| push(3)   | [5, 3]       | [5, 3]       |
| push(7)   | [5, 3, 7]    | [5, 3, 3]    |
| push(2)   | [5, 3, 7, 2] | [5, 3, 3, 2] |

Notice that when we push 7, the minimum remains 3.

### **Complete JavaScript code**

```
class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    push(value) {
        this.stack.push(value);

        if (this.minStack.length === 0) {
            this.minStack.push(value);
        } else {
            let currentMin = this.minStack[
                this.minStack.length - 1
            ];

            this.minStack.push(Math.min(value, currentMin));
        }
    }

    pop() {
        if (this.stack.length === 0) {
            return null;
        }

        this.minStack.pop();

        return this.stack.pop();
    }

    top() {
        if (this.stack.length === 0) {
            return null;
        }

        return this.stack[this.stack.length - 1];
    }

    getMin() {
        if (this.minStack.length === 0) {
            return null;
        }

        return this.minStack[this.minStack.length - 1];
    }
}
```

### **Test the implementation**

```
let minStack = new MinStack();

minStack.push(5);
minStack.push(3);
minStack.push(7);
minStack.push(2);

console.log(minStack.getMin());

minStack.pop();

console.log(minStack.top());
console.log(minStack.getMin());
```

Output:

```
2
7
3
```

### **Detailed explanation**

After these operations:

```
push(5);
push(3);
push(7);
push(2);
```

Both stacks contain:

```
Main stack: [5, 3, 7, 2]
Min stack:  [5, 3, 3, 2]
```

Now:

```
pop();
```

We remove the top from both stacks.

```
Main stack: [5, 3, 7]
Min stack:  [5, 3, 3]
```

Now:

```
getMin();
```

Returns 3.

We do not need to scan the main stack.

### **Complexity**

| Operation | Time |
| --------- | ---- |
| Push      | O(1) |
| Pop       | O(1) |
| Top       | O(1) |
| GetMin    | O(1) |

Space complexity: O(n) for the two stacks.

## **Important stack interview questions**

**Q1. What is a monotonic stack?**

A stack that maintains its elements in increasing or decreasing order. It helps solve next greater and next smaller element problems efficiently.

**Q2. Why do we traverse from right to left for Next Greater Element?**

Because we need to find the first greater element to the right. When processing an element, the stack already contains candidates from its right side.

**Q3. Why do we remove smaller or equal elements from the stack?**

They cannot be the next greater element for the current value. They also cannot help elements further to the left because the current value is larger.

**Q4. Why does Min Stack use two stacks?**

The second stack tracks the minimum at every level. This allows `getMin()` to run in O(1).

**Q5. What happens if we pop the current minimum?**

We also pop the corresponding entry from `minStack`. The previous minimum becomes available immediately.

## **Practice questions**

**1. What is the reversed string produced by reverseString('DOG')?**

GOD

DOG

ODG

GDO

**2. For [3, 1, 4, 2], what is the Next Greater Element result?**

[4, 4, -1, -1]

[1, 4, 2, -1]

[4, 2, -1, -1]

[-1, 4, -1, 2]

**3. In Min Stack, what is getMin() after push(8), push(2), push(5), pop()?**

8

2

5

null

**4. What is the optimized time complexity of Next Greater Element?**

O(n²)

O(log n)

O(n)

O(1)

## **Practice questions answers**

1\. What is the reversed string produced by `reverseString("DOG")`?

Answer: "GOD"

Dry run:

| Operation | Stack     |
| --------- | --------- |
| Push D    | [D]       |
| Push O    | [D, O]    |
| Push G    | [D, O, G] |
| Pop       | G         |
| Pop       | GO        |
| Pop       | GOD       |

2\. For `[3, 1, 4, 2]`, what is the Next Greater Element result?

Answer: [4, 4, -1, -1]

Explanation:

- 3 → Next greater is 4.
- 1 → Next greater is 4.
- 4 → No greater element to its right.
- 2 → No greater element to its right.

3\. In Min Stack, what is `getMin()` after `push(8)`, `push(2)`, `push(5)`, `pop()`?

Answer: 2

Dry run:

| Operation | Main stack | Min stack |
| --------- | ---------- | --------- |
| push(8)   | [8]        | [8]       |
| push(2)   | [8, 2]     | [8, 2]    |
| push(5)   | [8, 2, 5]  | [8, 2, 2] |
| pop()     | [8, 2]     | [8, 2]    |

The minimum remains 2.

4\. What is the optimized time complexity of Next Greater Element?

Answer: O(n)

Every element enters the stack once and leaves it at most once. Therefore, the total stack operations are O(n).

## **Advanced interview problems**

## **Stock Span Problem**

### **Problem**

You are given stock prices for consecutive days.

For each day, calculate the number of consecutive days up to and including the current day for which the stock price was less than or equal to the current day's price.

Input:

```
[100, 80, 60, 70, 60, 75, 85]
```

Output:

```
[1, 1, 1, 2, 1, 4, 6]
```

### **Understand with an example**

| Day | Price | Span | Explanation                           |
| --- | ----- | ---- | ------------------------------------- |
| 1   | 100   | 1    | First day                             |
| 2   | 80    | 1    | 80 is below 100                       |
| 3   | 60    | 1    | 60 is below 80                        |
| 4   | 70    | 2    | 70 is greater than 60                 |
| 5   | 60    | 1    | 60 is below 70                        |
| 6   | 75    | 4    | 75 is greater than 60, 70, 60         |
| 7   | 85    | 6    | 85 is greater than 75, 60, 70, 60, 80 |

### **Approach 1: Brute force**

For each day:

- Start counting from the current day.
- Move backward through previous days.
- Continue while previous prices are less than or equal to today's price.
- Stop when you find a greater price.

```
function stockSpanBrute(prices) {
    let result = [];

    for (let i = 0; i < prices.length; i++) {
        let span = 1;

        for (let j = i - 1; j >= 0; j--) {
            if (prices[j] <= prices[i]) {
                span++;
            } else {
                break;
            }
        }

        result.push(span);
    }

    return result;
}

console.log(
    stockSpanBrute([100, 80, 60, 70, 60, 75, 85])
);
```

Time complexity: O(n²) worst case.

Auxiliary space: O(1), excluding the output array.

### **Approach 2: Optimized using a stack**

Instead of repeatedly checking previous days, maintain a stack of indices.

The stack stores indices of prices in decreasing order.

For each price:

1. While the stack is not empty and the top price is less than or equal to the current price, pop it.
2. If the stack is empty, span equals `i + 1`.
3. Otherwise, span equals `i - stackTop`.
4. Push the current index.

### **JavaScript code**

```
function stockSpan(prices) {
    let stack = [];
    let result = [];

    for (let i = 0; i < prices.length; i++) {

        while (
            stack.length > 0 &&
            prices[stack[stack.length - 1]] <= prices[i]
        ) {
            stack.pop();
        }

        if (stack.length === 0) {
            result[i] = i + 1;
        } else {
            result[i] = i - stack[stack.length - 1];
        }

        stack.push(i);
    }

    return result;
}

console.log(
    stockSpan([100, 80, 60, 70, 60, 75, 85])
);
```

Output:

```
[1, 1, 1, 2, 1, 4, 6]
```

### **Dry run**

Input:

```
[100, 80, 60, 70, 60, 75, 85]
```

The stack stores indices, not prices.

| Day index | Price | Indices popped | Span | Stack after  |
| --------- | ----- | -------------- | ---- | ------------ |
| 0         | 100   | None           | 1    | [0]          |
| 1         | 80    | None           | 1    | [0, 1]       |
| 2         | 60    | None           | 1    | [0, 1, 2]    |
| 3         | 70    | 2              | 2    | [0, 1, 3]    |
| 4         | 60    | None           | 1    | [0, 1, 3, 4] |
| 5         | 75    | 4, 3           | 4    | [0, 1, 5]    |
| 6         | 85    | 5, 1           | 6    | [0, 6]       |

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

Why O(n)?

Each index is pushed once and popped at most once.

## **Daily Temperatures**

Medium

### **Problem**

You are given daily temperatures.

For each day, calculate how many days you must wait until a warmer temperature.

If no warmer day exists, return 0.

Input:

```
[73, 74, 75, 71, 69, 72, 76, 73]
```

Output:

```
[1, 1, 4, 2, 1, 1, 0, 0]
```

### **Understand with an example**

| Day | Temperature | Wait | Explanation                |
| --- | ----------- | ---- | -------------------------- |
| 0   | 73          | 1    | 74 is warmer tomorrow      |
| 1   | 74          | 1    | 75 is warmer tomorrow      |
| 2   | 75          | 4    | 76 appears after four days |
| 3   | 71          | 2    | 72 appears after two days  |
| 4   | 69          | 1    | 72 appears tomorrow        |
| 5   | 72          | 1    | 76 appears tomorrow        |
| 6   | 76          | 0    | No warmer day              |
| 7   | 73          | 0    | No warmer day              |

### **Approach**

We use a decreasing monotonic stack of indices.

Traverse from left to right.

For every new temperature:

1. Compare it with the temperature at the top stack index.
2. If the current temperature is warmer, pop the previous index.
3. Calculate the waiting days using `currentIndex - previousIndex`.
4. Continue until the stack is empty or the top temperature is greater than or equal to the current temperature.
5. Push the current index.

### **JavaScript code**

```
function dailyTemperatures(temperatures) {
    let stack = [];
    let result = new Array(temperatures.length).fill(0);

    for (let i = 0; i < temperatures.length; i++) {

        while (
            stack.length > 0 &&
            temperatures[i] > temperatures[stack[stack.length - 1]]
        ) {
            let previousIndex = stack.pop();

            result[previousIndex] = i - previousIndex;
        }

        stack.push(i);
    }

    return result;
}

console.log(
    dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])
);
```

### **Dry run**

Input:

```
[73, 74, 75, 71, 69, 72, 76, 73]
```

| Current day | Temperature | Popped indices | Updated result    |
| ----------- | ----------- | -------------- | ----------------- |
| 0           | 73          | None           | [0,0,0,0,0,0,0,0] |
| 1           | 74          | 0              | [1,0,0,0,0,0,0,0] |
| 2           | 75          | 1              | [1,1,0,0,0,0,0,0] |
| 3           | 71          | None           | [1,1,0,0,0,0,0,0] |
| 4           | 69          | None           | [1,1,0,0,0,0,0,0] |
| 5           | 72          | 4, 3           | [1,1,0,2,1,0,0,0] |
| 6           | 76          | 5, 2           | [1,1,4,2,1,1,0,0] |
| 7           | 73          | None           | [1,1,4,2,1,1,0,0] |

The final two days remain zero because no warmer temperature appears later.

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

### **Stock Span vs Daily Temperatures**

| Feature      | Stock Span                | Daily Temperatures |
| ------------ | ------------------------- | ------------------ |
| Direction    | Looks backward            | Looks forward      |
| Stack stores | Indices                   | Indices            |
| Removes      | Smaller or equal values   | Smaller values     |
| Result       | Consecutive previous days | Days until warmer  |

## **Largest Rectangle in a Histogram**

### **Problem**

You are given an array representing the heights of histogram bars.

Each bar has a width of 1.

Find the largest rectangular area that fits inside the histogram.

Input:

```
[2, 1, 5, 6, 2, 3]
```

Output:

```
10
```

### **Understand the problem**

The largest rectangle covers the bars with heights 5 and 6.

- Width = 2
- Height = 5
- Area = 2 × 5 = 10

Formula:

Area = Height * Width

### **Approach 1: Brute force**

For each starting index:

- Expand the rectangle to the right.
- Track the minimum height.
- Calculate the area at each step.
- Keep the maximum area.

```
function largestRectangleBrute(heights) {
    let maxArea = 0;

    for (let i = 0; i < heights.length; i++) {
        let minHeight = Infinity;

        for (let j = i; j < heights.length; j++) {
            minHeight = Math.min(minHeight, heights[j]);

            let width = j - i + 1;
            let area = minHeight * width;

            maxArea = Math.max(maxArea, area);
        }
    }

    return maxArea;
}

console.log(
    largestRectangleBrute([2, 1, 5, 6, 2, 3])
);
```

Time complexity: O(n²).

Auxiliary space: O(1).

### **Approach 2: Optimized using a monotonic stack**

The key idea is to find, for each bar:

- The nearest smaller bar on the left.
- The nearest smaller bar on the right.

These two boundaries determine the maximum width for a rectangle of the current bar's height.

Formula:

Width = RightBoundary - LeftBoundary - 1

Area = Height * Width

We can calculate these boundaries using an increasing monotonic stack.

### **JavaScript code**

```
function largestRectangleArea(heights) {
    let stack = [];
    let maxArea = 0;

    for (let i = 0; i <= heights.length; i++) {

        let currentHeight =
            i === heights.length ? 0 : heights[i];

        while (
            stack.length > 0 &&
            currentHeight < heights[stack[stack.length - 1]]
        ) {
            let height = heights[stack.pop()];

            let width;

            if (stack.length === 0) {
                width = i;
            } else {
                width = i - stack[stack.length - 1] - 1;
            }

            let area = height * width;

            maxArea = Math.max(maxArea, area);
        }

        stack.push(i);
    }

    return maxArea;
}

console.log(
    largestRectangleArea([2, 1, 5, 6, 2, 3])
);
```

Output:

```
10
```

### **Understand the important logic**

This condition is central:

```
currentHeight < heights[stack[stack.length - 1]]
```

When the current bar is shorter than the bar at the top of the stack, we know the taller bar cannot extend any further to the right.

So we pop it and calculate its maximum rectangle.

This line adds a virtual bar of height zero at the end:

```
let currentHeight =
    i === heights.length ? 0 : heights[i];
```

It forces all remaining bars to be processed.

### **Dry run**

Input:

```
[2, 1, 5, 6, 2, 3]
```

| Index | Height | Important action      |
| ----- | ------ | --------------------- |
| 0     | 2      | Push index 0          |
| 1     | 1      | Pop height 2, area 2  |
| 2     | 5      | Push index 2          |
| 3     | 6      | Push index 3          |
| 4     | 2      | Pop height 6, area 6  |
| 4     | 2      | Pop height 5, area 10 |
| 5     | 3      | Push index 5          |
| 6     | 0      | Pop remaining bars    |

Largest area = 10.

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

### **Why does the optimized solution work?**

Every bar is pushed once and popped at most once.

When a bar is popped:

- Its height is known.
- The current index gives its right boundary.
- The new stack top gives its left boundary.

Therefore, we calculate the maximum possible rectangle for that bar in constant time.

## **Compare all three problems**

| Problem            | Main technique             | Time | Auxiliary space |
| ------------------ | -------------------------- | ---- | --------------- |
| Stock Span         | Monotonic decreasing stack | O(n) | O(n)            |
| Daily Temperatures | Monotonic decreasing stack | O(n) | O(n)            |
| Largest Rectangle  | Monotonic increasing stack | O(n) | O(n)            |

## **Interview questions**

1. What is a monotonic stack?
2. Why does Stock Span store indices instead of prices?
3. Why does Daily Temperatures use a decreasing stack?
4. Why do we add a virtual zero-height bar in the histogram problem?
5. How do we calculate the width of a histogram rectangle?
6. Why are these optimized solutions O(n), even though they contain `while` loops?

**Answers:**

1. A stack that maintains elements in increasing or decreasing order.
2. Indices let us calculate the distance between days.
3. A warmer temperature resolves previous days waiting for a warmer day.
4. It forces all remaining bars to be popped and processed.
5. `right boundary - left boundary - 1`.
6. Every element enters the stack once and leaves it at most once.

## **Practice questions**

**1. For stock prices [10, 20, 30], what are the spans?**

[1, 2, 3]

[1, 1, 1]

[3, 2, 1]

[1, 2, 2]

**2. For temperatures [30, 40, 35, 50], what is the output?**

[1, 2, 1, 0]

[1, 1, 2, 0]

[3, 2, 1, 0]

[1, 1, 1, 0]

**3. What is the largest rectangle area for [2, 4]?**

4

6

8

2

**4. Why is the optimized histogram solution O(n)?**

It uses binary search

Every index is pushed and popped at most once

It skips half the array

It uses nested loops

## **Practice questions answers**

### **1. Stock Span**

Input:

```
[10, 20, 30]
```

Answer: A

```
[1, 2, 3]
```

Explanation:

- 10: No previous day. Span = 1.
- 20: Previous price 10 is smaller. Span = 2.
- 30: Previous prices 10 and 20 are smaller. Span = 3.

### **2. Daily Temperatures**

Input:

```
[30, 40, 35, 50]
```

Answer: B

```
[1, 2, 1, 0]
```

Explanation:

- 30: Wait 1 day for 40.
- 40: Wait 2 days for 50.
- 35: Wait 1 day for 50.
- 50: No warmer day. Return 0.

### **3. Largest Rectangle in Histogram**

Input:

```
[2, 4]
```

Answer: A

```
4
```

Explanation:

There are two possible maximum rectangles:

- First bar alone: 2 × 1 = 2.
- Second bar alone: 4 × 1 = 4.
- Both bars together: 2 × 2 = 4.

Therefore, maximum area = 4.

### **4. Why is the optimized histogram solution O(n)?**

Answer: B

Every index is:

- Pushed into the stack once.
- Popped from the stack at most once.

Although the code contains a `while` loop inside a `for` loop, the total number of stack operations is proportional to n.

Therefore:

- Time complexity: O(n).
- Auxiliary space: O(n).

## **Expression evaluation and conversion**

Stacks are widely used to evaluate mathematical expressions.

First, understand three expression formats.

## **Types of expressions**

Consider this mathematical expression:

A+B

It contains:

- A and B: operands.
- `+`: operator.

There are three ways to write it.

**Infix expression**

The operator appears between operands.

```
A + B
```

This is the normal format we use in mathematics.

**Prefix expression**

The operator appears before operands.

```
+ A B
```

**Postfix expression**

The operator appears after operands.

```
A B +
```

**Comparison**

| Format  | Expression |
| ------- | ---------- |
| Infix   | `A + B`    |
| Prefix  | `+ A B`    |
| Postfix | `A B +`    |

All three represent the same addition operation.

### **Why do we need prefix and postfix?**

Consider:

```
A + B * C
```

Which operation happens first?

Multiplication has higher precedence than addition.

So the expression means:

```
A + (B * C)
```

Postfix representation:

```
A B C * +
```

The operator order makes the evaluation sequence clear. Parentheses are not required.

## **Evaluate a Postfix Expression**

### **Problem**

Evaluate this postfix expression:

```
5 3 + 2 *
```

Expected output:

```
16
```

### **Approach using a stack**

Rules:

1. Read the expression from left to right.
2. If the token is a number, push it onto the stack.
3. If the token is an operator:
   - Pop the second operand.
   - Pop the first operand.
   - Perform the operation.
   - Push the result.
4. The final stack value is the answer.

Important: Operand order matters for subtraction and division.

### **Dry run**

Expression:

```
5 3 + 2 *
```

| Token | Operation  | Stack  |
| ----- | ---------- | ------ |
| 5     | Push 5     | [5]    |
| 3     | Push 3     | [5, 3] |
| +     | 5 + 3 = 8  | [8]    |
| 2     | Push 2     | [8, 2] |
| \*    | 8 × 2 = 16 | [16]   |

Final answer = 16.

### **JavaScript implementation**

```
function evaluatePostfix(expression) {
    let stack = [];

    let tokens = expression.split(" ");

    for (let token of tokens) {

        if (!isNaN(Number(token))) {
            stack.push(Number(token));
        } else {
            let b = stack.pop();
            let a = stack.pop();

            let result;

            switch (token) {
                case "+":
                    result = a + b;
                    break;

                case "-":
                    result = a - b;
                    break;

                case "*":
                    result = a * b;
                    break;

                case "/":
                    result = Math.trunc(a / b);
                    break;
            }

            stack.push(result);
        }
    }

    return stack.pop();
}

console.log(evaluatePostfix("5 3 + 2 *"));
```

Output:

```
16
```

`Math.trunc()` removes the decimal portion and rounds toward zero. This is useful for integer-based Reverse Polish Notation problems.

For a production-quality evaluator, also validate malformed expressions, unsupported operators, and division by zero.

### **Another example: Subtraction**

Expression:

```
8 3 -
```

Correct calculation:

```
8 - 3 = 5
```

Code:

```
let b = stack.pop();
let a = stack.pop();

let result = a - b;
```

Why pop `b` first?

The stack follows LIFO. The second operand was pushed last, so it comes out first.

If you calculate `b - a`, you get the wrong answer.

Complexity:

- Time: O(n), where n is the number of tokens.
- Auxiliary space: O(n), for the stack.

## **Evaluate Reverse Polish Notation**

It is the same postfix evaluation concept, but the input comes as an array of tokens.

### **Problem**

Input:

```
["2", "1", "+", "3", "*"]
```

Output:

```
9
```

Explanation:

```
2 + 1 = 3
3 * 3 = 9
```

### **JavaScript solution**

```
function evalRPN(tokens) {
    let stack = [];

    for (let token of tokens) {

        if (
            token === "+" ||
            token === "-" ||
            token === "*" ||
            token === "/"
        ) {
            let b = stack.pop();
            let a = stack.pop();

            let result;

            if (token === "+") {
                result = a + b;
            } else if (token === "-") {
                result = a - b;
            } else if (token === "*") {
                result = a * b;
            } else {
                result = Math.trunc(a / b);
            }

            stack.push(result);

        } else {
            stack.push(Number(token));
        }
    }

    return stack.pop();
}

console.log(
    evalRPN(["2", "1", "+", "3", "*"])
);
```

Output:

```
9
```

### **Interview edge cases**

| Input                                                       | Output |
| ----------------------------------------------------------- | ------ |
| `["4","13","5","/","+"]`                                    | 6      |
| `["10","6","9","3","+","-11","*","/","*","17","+","5","+"]` | 22     |
| `["18"]`                                                    | 18     |
| `["7","2","-"]`                                             | 5      |

The division operation truncates toward zero.

## **Infix to Postfix Conversion**

Now let's solve a slightly more advanced problem.

### **Problem**

Convert:

```
A + B * C
```

Into:

```
A B C * +
```

We use a stack to store operators.

### **Operator precedence**

| Operator | Precedence |
| -------- | ---------- |
| `^`      | 3          |
| `*`, `/` | 2          |
| `+`, `-` | 1          |
| `(`      | Special    |

Higher precedence operators must be evaluated first.

### **Conversion rules**

Read the infix expression from left to right.

1. If the token is an operand, add it to the output.
2. If it is `(`, push it onto the stack.
3. If it is `)`, pop operators into the output until `(` is found. Discard both parentheses.
4. If it is an operator, pop higher-precedence operators from the stack into the output, then push the current operator.
5. At the end, pop all remaining operators into the output.

For left-associative operators such as `+`, `-`, `*`, and `/`, also pop operators with equal precedence.

For `^`, which is normally right-associative, do not pop an operator of equal precedence.

### **Dry run**

Expression:

```
A + B * C
```

| Token | Output     | Stack   |
| ----- | ---------- | ------- |
| A     | A          | []      |
| +     | A          | [+]     |
| B     | A B        | [+]     |
| \*    | A B        | [+, \*] |
| C     | A B C      | [+, \*] |
| End   | A B C \* + | []      |

Final postfix:

```
A B C * +
```

### **JavaScript implementation**

This version handles single-character operands, parentheses, and the operators `+`, `-`, `*`, `/`, and `^`.

```
function infixToPostfix(expression) {
    let stack = [];
    let output = [];

    let precedence = {
        "^": 3,
        "*": 2,
        "/": 2,
        "+": 1,
        "-": 1
    };

    for (let token of expression.replace(/\s/g, "")) {

        if (/[a-zA-Z0-9]/.test(token)) {
            output.push(token);

        } else if (token === "(") {
            stack.push(token);

        } else if (token === ")") {

            while (
                stack.length > 0 &&
                stack[stack.length - 1] !== "("
            ) {
                output.push(stack.pop());
            }

            stack.pop();

        } else {

            while (stack.length > 0) {
                let top = stack[stack.length - 1];

                let shouldPop =
                    precedence[top] > precedence[token] ||
                    (
                        precedence[top] === precedence[token] &&
                        token !== "^"
                    );

                if (!shouldPop) {
                    break;
                }

                output.push(stack.pop());
            }

            stack.push(token);
        }
    }

    while (stack.length > 0) {
        output.push(stack.pop());
    }

    return output.join(" ");
}

console.log(infixToPostfix("A+B*C"));
console.log(infixToPostfix("(A+B)*C"));
console.log(infixToPostfix("A+B-C"));
```

Output:

```
A B C * +
A B + C *
A B + C -
```

This is a learning implementation. A complete parser should also validate mismatched parentheses, invalid tokens, unary minus, and multi-digit operands.

### **More examples**

| Infix       | Postfix         |
| ----------- | --------------- |
| `A+B`       | `A B +`         |
| `A*B`       | `A B *`         |
| `(A+B)*C`   | `A B + C *`     |
| `A+B-C`     | `A B + C -`     |
| `A+B*C-D`   | `A B C * + D -` |
| `A*(B+C)/D` | `A B C + * D /` |

## **Complexity comparison**

| Problem          | Time | Auxiliary space |
| ---------------- | ---- | --------------- |
| Evaluate Postfix | O(n) | O(n)            |
| Evaluate RPN     | O(n) | O(n)            |
| Infix to Postfix | O(n) | O(n)            |

## **Interview knowledge check**

1. Why do we use a stack to evaluate postfix expressions?
2. Why must we pop `b` before `a` during subtraction?
3. What is the difference between infix and postfix?
4. In infix-to-postfix conversion, what happens when we encounter `)`?
5. Why does multiplication take precedence over addition?
6. What is Reverse Polish Notation?
7. What is the time complexity of evaluating a postfix expression?

## **Interview knowledge check answers**

1\. **Why do we use a stack to evaluate postfix expressions?**

A stack follows LIFO (Last In, First Out). It stores operands until an operator appears. The operator takes the required operands, calculates the result, and pushes it back.

2\. **Why must we pop&#x20;**`b`**&#x20;before&#x20;**`a`**&#x20;during subtraction?**

Because the second operand is pushed last.

Example: `8 3 -`

- First pop gives `b = 3`.
- Second pop gives `a = 8`.
- Calculate `a - b = 8 - 3 = 5`.

Reversing the order gives an incorrect result.

3\. **What is the difference between infix and postfix?**

- Infix: Operator appears between operands. Example: `A + B`.
- Postfix: Operator appears after operands. Example: `A B +`.

4\. **What happens when we encounter&#x20;**`)`**&#x20;during infix-to-postfix conversion?**

Pop operators from the stack and add them to the output until `(` appears. Remove `(` without adding it to the output.

5\. **Why does multiplication take precedence over addition?**

Mathematical operator precedence rules require multiplication and division before addition and subtraction.

Example:

`2 + 3 * 4 = 14`

Not 20.

6\. **What is Reverse Polish Notation?**

It is another name for postfix notation, where operators appear after their operands.

Example:

`5 3 +` means `5 + 3`, which equals 8.

7\. **What is the time complexity of evaluating a postfix expression?**

O(n), where n is the number of tokens.

Each token is processed once. Stack operations take O(1) time.

## **Coding problems**

**1. Evaluate&#x20;**`6 2 / 3 +`

Answer: 6

Dry run:

| Token | Operation | Stack  |
| ----- | --------- | ------ |
| 6     | Push      | [6]    |
| 2     | Push      | [6, 2] |
| /     | 6 / 2 = 3 | [3]    |
| 3     | Push      | [3, 3] |
| +     | 3 + 3 = 6 | [6]    |

**2. Convert&#x20;**`A+B*C-D`**&#x20;into postfix.**

Answer

```
A B C * + D -
```

Explanation:

- First calculate `B * C`.
- Then add `A`.
- Finally subtract `D`.

**3. Evaluate&#x20;**`["8","2","-","3","*"]`

Answer: 18

Dry run:

```
8 - 2 = 6
6 * 3 = 18
```

## **Day 1: Stacks, Part 6. Stack variations and interview patterns**

We have covered array-based stacks, linked-list stacks, monotonic stacks, expression evaluation, and several interview problems.

Now let's cover three additional concepts.

## **Implement a Stack Using One Queue**

Interview problem

Normally:

- Stack follows LIFO.
- Queue follows FIFO.

The challenge is to implement stack operations using a queue.

Required operations:

- `push()`
- `pop()`
- `top()`
- `empty()`

### **Approach**

Use one JavaScript array as a queue.

When pushing a new element:

1. Add the element to the end.
2. Move all older elements behind it.

This makes the newest element appear at the front.

### **JavaScript implementation**

```
class StackUsingQueue {
    constructor() {
        this.queue = [];
    }

    push(value) {
        this.queue.push(value);

        let size = this.queue.length - 1;

        while (size > 0) {
            this.queue.push(this.queue.shift());
            size--;
        }
    }

    pop() {
        return this.queue.shift();
    }

    top() {
        return this.queue[0];
    }

    empty() {
        return this.queue.length === 0;
    }
}

let stack = new StackUsingQueue();

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.top());   // 30
console.log(stack.pop());   // 30
console.log(stack.pop());   // 20
console.log(stack.empty()); // false
```

### **Dry run**

| Operation | Queue        |
| --------- | ------------ |
| push(10)  | [10]         |
| push(20)  | [20, 10]     |
| push(30)  | [30, 20, 10] |
| pop()     | [20, 10]     |
| pop()     | [10]         |

The front of the queue always contains the stack's top element.

### **Complexity**

| Operation | Complexity                               |
| --------- | ---------------------------------------- |
| push      | O(n)                                     |
| pop       | O(n) with a JavaScript array's `shift()` |
| top       | O(1)                                     |
| empty     | O(1)                                     |

Important: JavaScript array `shift()` takes O(n) because the remaining elements need to move. In a queue implementation with an O(1) dequeue operation, `pop()` would be O(1).

## **Implement a Queue Using Two Stacks**

### **Approach**

Maintain two stacks:

- `inputStack`: stores newly added elements.
- `outputStack`: supplies elements for removal.

Operations:

`enqueue(value)`:

\- Push the value into `inputStack`.

`dequeue()`:

- If `outputStack` is empty, transfer all elements from `inputStack` to `outputStack`.
- Pop from `outputStack`.

Why does this work?

Suppose we enqueue:

```
10, 20, 30
```

The input stack becomes:

```
[10, 20, 30]
```

Transfer everything to the output stack:

```
[30, 20, 10]
```

Now 10 is on top, so it leaves first. This preserves FIFO order.

### **JavaScript implementation**

```
class QueueUsingStacks {
    constructor() {
        this.inputStack = [];
        this.outputStack = [];
    }

    enqueue(value) {
        this.inputStack.push(value);
    }

    dequeue() {
        if (this.outputStack.length === 0) {

            while (this.inputStack.length > 0) {
                this.outputStack.push(
                    this.inputStack.pop()
                );
            }
        }

        if (this.outputStack.length === 0) {
            return null;
        }

        return this.outputStack.pop();
    }

    peek() {
        if (this.outputStack.length === 0) {

            while (this.inputStack.length > 0) {
                this.outputStack.push(
                    this.inputStack.pop()
                );
            }
        }

        if (this.outputStack.length === 0) {
            return null;
        }

        return this.outputStack[
            this.outputStack.length - 1
        ];
    }

    empty() {
        return (
            this.inputStack.length === 0 &&
            this.outputStack.length === 0
        );
    }
}

let queue = new QueueUsingStacks();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.dequeue()); // 10
console.log(queue.dequeue()); // 20
console.log(queue.peek());    // 30
```

### **Complexity**

| Operation | Complexity     |
| --------- | -------------- |
| enqueue   | O(1)           |
| dequeue   | O(1) amortized |
| peek      | O(1) amortized |
| empty     | O(1)           |

Why amortized O(1)?

Each element:

- Enters the input stack once.
- Moves to the output stack at most once.
- Leaves the output stack once.

Across many operations, the total work is linear in the number of elements processed.

## **Stack Overflow and Stack Underflow**

These terms are common in technical interviews.

### **Stack Overflow**

Stack overflow occurs when a stack exceeds its available capacity.

A common JavaScript example is excessive recursion.

```
function infiniteRecursion() {
    infiniteRecursion();
}

infiniteRecursion();
```

This eventually throws:

```
RangeError: Maximum call stack size exceeded
```

### **Stack Underflow**

Stack underflow occurs when you attempt to remove an element from an empty stack.

Example:

```
let stack = [];

console.log(stack.pop()); // undefined
```

JavaScript's built-in array returns `undefined`. A custom stack implementation might throw an error or return `null`.

## **Important stack interview patterns**

Learn to recognize these problem types.

| Problem type                | Typical technique |
| --------------------------- | ----------------- |
| Matching brackets           | Stack             |
| Reverse a string            | Stack             |
| Undo operations             | Stack             |
| Next greater element        | Monotonic stack   |
| Daily temperatures          | Monotonic stack   |
| Stock span                  | Monotonic stack   |
| Largest histogram rectangle | Monotonic stack   |
| Postfix evaluation          | Stack             |
| Infix to postfix            | Stack             |
| Queue using stacks          | Two stacks        |
| Stack using queue           | Queue rotation    |

## **Interview questions**

1. What is the difference between stack overflow and stack underflow?
2. Why is queue implemented using two stacks?
3. What is amortized time complexity?
4. Why does the queue using two stacks preserve FIFO order?
5. Which data structure is used to manage function calls in JavaScript?
6. What happens when a recursive function has no base case?
7. Can a stack be implemented using a linked list?
8. What is the difference between a normal stack and a monotonic stack?

### **Answers**

1. Overflow means exceeding stack capacity. Underflow means removing an element from an empty stack.
2. Two stacks reverse the insertion order, allowing the oldest element to leave first.
3. Amortized complexity measures the average cost per operation over a sequence of operations.
4. Transferring elements between stacks reverses their order, placing the oldest element on top.
5. The call stack manages function execution contexts.
6. Recursion continues until the call stack limit is exceeded, typically causing a `RangeError` in JavaScript.
7. Yes. Insert and remove nodes at the head to achieve O(1) push and pop.
8. A normal stack has no ordering requirement. A monotonic stack maintains elements in increasing or decreasing order.

## **Stack knowledge check**

**1. Which operation causes stack underflow?**

Push into an empty stack

Pop from an empty stack

Peek at a non-empty stack

Increase stack size

**2. What is the amortized time complexity of enqueue in a queue implemented using two stacks?**

O(n)

O(log n)

O(1)

O(n²)

**3. Which data structure manages JavaScript function calls?**

Queue

Call stack

Hash map

Heap only

**4. What is the time complexity of push and pop in a linked-list stack when operations happen at the head?**

O(n)

O(log n)

O(1)

O(n²)

**5. Which structure maintains increasing or decreasing order?**

Normal queue

Monotonic stack

Binary tree only

Linked list only

## **Stack knowledge check answers**

1\. Which operation causes stack underflow?

Answer: B. Pop from an empty stack.

Underflow happens when you try to remove an element from an empty stack.

2\. What is the amortized time complexity of enqueue in a queue implemented using two stacks?

Answer: C. O(1).

Each element enters the input stack once. It transfers to the output stack at most once.

3\. Which data structure manages JavaScript function calls?

Answer: B. Call stack.

It tracks function calls and their execution contexts.

4\. What is the time complexity of push and pop in a linked-list stack when operations happen at the head?

Answer: C. O(1).

Both operations update the head pointer without traversing the list.

5\. Which structure maintains increasing or decreasing order?

Answer: B. Monotonic stack.

It maintains a specific order to solve problems such as Next Greater Element and Stock Span.

## **Expression notation: Infix, Prefix and Postfix**

One correction first: the three standard names are:

- Infix notation
- Prefix notation, also called Polish notation
- Postfix notation, also called Reverse Polish notation

### **Understand the three notations**

Take this expression:

A+B

**Infix**

# **A + B**

Operator between operands

**Prefix**

# **+ A B**

Operator before operands

**Postfix**

# **A B +**

Operator after operands

All three represent the same calculation.

Let's use a more complex expression:

(A+B)*C

| Notation | Expression    |
| -------- | ------------- |
| Infix    | `(A + B) * C` |
| Prefix   | `* + A B C`   |
| Postfix  | `A B + C *`   |

Notice the operator positions.

- Infix: Between operands.
- Prefix: Before operands.
- Postfix: After operands.

### **The expression tree. Root, left and right**

An expression tree is a binary tree where:

- Leaf nodes contain operands.
- Internal nodes contain operators.
- Each operator has left and right operands or subexpressions.

For `(A+B)*C`, the expression tree is:

Root is multiplication. Its left child is addition, and its right child is C.

Now we use three tree traversal methods.

**A. Preorder: Root → Left → Right**

Remember: Root comes first.

For the tree above:

1. Visit `*`.
2. Visit the left subtree: `+ A B`.
3. Visit the right subtree: `C`.

Result:

```
* + A B C
```

This is Prefix notation.

**B. Inorder: Left → Root → Right**

Remember: Root comes in the middle.

1. Visit the left subtree: `A + B`.
2. Visit the root: `*`.
3. Visit the right subtree: `C`.

Result:

```
(A + B) * C
```

This is Infix notation.

**C. Postorder: Left → Right → Root**

Remember: Root comes last.

1. Visit the left subtree: `A B +`.
2. Visit the right subtree: `C`.
3. Visit the root: `*`.

Result:

```
A B + C *
```

This is Postfix notation.

**Remember this formula**

# **Preorder = Root, Left, Right**

# **Inorder = Left, Root, Right**

# **Postorder = Left, Right, Root**

These are the standard binary tree traversal orders.

This is one of the most useful tricks for expression conversion questions.

### **Operator precedence and associativity**

Before converting expressions, you must understand two rules.

**Operator precedence** determines which operator gets evaluated first.

| Operator      | Precedence |
| ------------- | ---------- |
| `()`          | Highest    |
| `^`           | 3          |
| `*`, `/`, `%` | 2          |
| `+`, `-`      | 1          |

Parentheses control grouping. Exponentiation has higher precedence than multiplication, and multiplication has higher precedence than addition.

**Associativity** determines the order when operators have equal precedence.

| Operators | Associativity | Example             |
| --------- | ------------- | ------------------- |
| `+`, `-`  | Left to right | `A-B+C` = `(A-B)+C` |
| `*`, `/`  | Left to right | `A/B*C` = `(A/B)*C` |
| `^`       | Right to left | `A^B^C` = `A^(B^C)` |

Why does associativity matter?

Consider:

```
A - B - C
```

We evaluate from left to right:

```
(A - B) - C
```

Postfix:

```
A B - C -
```

But:

```
A ^ B ^ C
```

Means:

```
A ^ (B ^ C)
```

Prefix:

```
^ A ^ B C
```

Postfix:

```
A B C ^ ^
```

Do not treat every operator as left-associative.

## **How to convert Infix to Postfix**

Example:

```
A + B * C - D
```

Use these rules:

1. Operand: Add directly to output.
2. `(`: Push onto stack.
3. `)`: Pop until `(` appears. Discard the parentheses.
4. Operator: Pop higher-precedence operators first.
5. For equal precedence, pop when the incoming operator is left-associative.
6. At the end, pop all remaining operators.

Let's solve it step by step.

| Token | Output         | Operator stack |
| ----- | -------------- | -------------- |
| A     | A              | Empty          |
| +     | A              | +              |
| B     | A B            | +              |
| \*    | A B            | + \*           |
| C     | A B C          | + \*           |
| -     | A B C \* +     | -              |
| D     | A B C \* + D   | -              |
| End   | A B C \* + D - | Empty          |

Final postfix

```
A B C * + D -
```

Why did we pop `*` and `+` when we encountered `-`?

- `*` has higher precedence than `-`.
- `+` and `-` have equal precedence.
- Both are left-associative.

Therefore, both operators must be popped before pushing `-`.

### **Another example with parentheses**

Convert:

```
(A + B) * (C - D)
```

| Token | Output         | Stack  |
| ----- | -------------- | ------ |
| (     | Empty          | (      |
| A     | A              | (      |
| +     | A              | ( +    |
| B     | A B            | ( +    |
| )     | A B +          | Empty  |
| \*    | A B +          | \*     |
| (     | A B +          | \* (   |
| C     | A B + C        | \* (   |
| -     | A B + C        | \* ( - |
| D     | A B + C D      | \* ( - |
| )     | A B + C D -    | \*     |
| End   | A B + C D - \* | Empty  |

Final answer:

```
A B + C D - *
```

### **Shortcut for Infix to Postfix**

- Operands go directly to output.
- Operators wait in the stack.
- Higher precedence operators leave the stack first.
- Parentheses control when operators leave.
- Empty the stack at the end.

## **How to convert Infix to Prefix**

There is a useful manual conversion trick.

Steps:

1. Reverse the infix expression.
2. Swap `(` with `)` and `)` with `(`.
3. Convert the reversed expression to postfix.
4. Reverse the postfix result.

Example:

```
(A + B) * C
```

Step 1. Reverse:

```
C * ) B + A (
```

Step 2. Swap parentheses:

```
C * ( B + A )
```

Step 3. Convert to postfix:

```
C B A + *
```

Step 4. Reverse:

```
* + A B C
```

Final prefix

```
* + A B C
```

Important: When implementing this reversal method for operators with associativity, handle equal-precedence operators carefully. A mechanical reuse of the normal infix-to-postfix rules can produce incorrect results for expressions such as `A-B-C` or `A^B^C`. For manual questions, preserve the original grouping and verify the result using an expression tree.

## **How to evaluate Postfix expressions**

Postfix evaluation is easier than conversion.

Example:

```
5 3 + 2 *
```

Rules:

1. Scan from left to right.
2. Push operands.
3. When you find an operator, pop two operands.
4. Calculate `a operator b`.
5. Push the result.

Dry run:

| Token | Action     | Stack  |
| ----- | ---------- | ------ |
| 5     | Push 5     | [5]    |
| 3     | Push 3     | [5, 3] |
| +     | 5 + 3 = 8  | [8]    |
| 2     | Push 2     | [8, 2] |
| \*    | 8 × 2 = 16 | [16]   |

Answer = 16.

**Postfix evaluation trick:**

# **Scan Left → Right**

- Number: Push.
- Operator: Pop `b`, then `a`.
- Calculate `a operator b`.
- Push result.

## **How to evaluate Prefix expressions**

Prefix uses the same stack idea, but the scanning direction changes.

Example:

```
* + 5 3 2
```

This represents:

(5+3) * 2=16

Rules:

1. Scan from right to left.
2. Push operands.
3. When you find an operator, pop two operands.
4. Calculate `a operator b`.
5. Push the result.

Dry run:

| Token, scanning right to left | Action     | Stack     |
| ----------------------------- | ---------- | --------- |
| 2                             | Push 2     | [2]       |
| 3                             | Push 3     | [2, 3]    |
| 5                             | Push 5     | [2, 3, 5] |
| +                             | 5 + 3 = 8  | [2, 8]    |
| \*                            | 8 × 2 = 16 | [16]      |

Answer = 16.

**Prefix evaluation trick:**

# **Scan Right → Left**

- Number: Push.
- Operator: Pop `a`, then `b`.
- Calculate `a operator b`.
- Push result.

Notice the difference:

| Operation             | Postfix       | Prefix        |
| --------------------- | ------------- | ------------- |
| Scanning              | Left to right | Right to left |
| First popped operand  | b             | a             |
| Second popped operand | a             | b             |
| Calculation           | a op b        | a op b        |

The operand order in the calculation stays the same. The scanning direction changes the order in which the operands are popped.

### **JavaScript implementation: Prefix evaluation**

```
function evaluatePrefix(expression) {
    let stack = [];
    let tokens = expression.split(" ");

    for (let i = tokens.length - 1; i >= 0; i--) {
        let token = tokens[i];

        if (!isNaN(Number(token))) {
            stack.push(Number(token));
        } else {
            let a = stack.pop();
            let b = stack.pop();

            let result;

            switch (token) {
                case "+":
                    result = a + b;
                    break;
                case "-":
                    result = a - b;
                    break;
                case "*":
                    result = a * b;
                    break;
                case "/":
                    result = Math.trunc(a / b);
                    break;
            }

            stack.push(result);
        }
    }

    return stack.pop();
}

console.log(evaluatePrefix("* + 5 3 2"));
```

Output:

```
16
```

This simple implementation assumes valid, space-separated expressions containing integer operands and the four supported operators.

## **Master comparison: Conversion and evaluation**

This is a useful revision table.

| Task               | Main method                                 |
| ------------------ | ------------------------------------------- |
| Infix to Postfix   | Operator stack, scan left to right          |
| Infix to Prefix    | Reverse, swap parentheses, convert, reverse |
| Postfix to Infix   | Scan left to right using an operand stack   |
| Prefix to Infix    | Scan right to left using an operand stack   |
| Postfix evaluation | Scan left to right                          |
| Prefix evaluation  | Scan right to left                          |

### **A. Postfix to Infix**

Input:

```
A B + C *
```

Steps:

1. Push `A`.
2. Push `B`.
3. See `+`. Pop B and A. Combine as `(A+B)`.
4. Push `C`.
5. See `*`. Pop C and `(A+B)`. Combine as `((A+B)*C)`.

Output:

```
((A+B)*C)
```

### **B. Prefix to Infix**

Input:

```
* + A B C
```

Scan right to left.

1. Push C.
2. Push B.
3. Push A.
4. See `+`. Pop A and B. Combine `(A+B)`.
5. See `*`. Pop `(A+B)` and C. Combine `((A+B)*C)`.

Output:

```
((A+B)*C)
```

### **C. Postfix to Prefix**

Input:

```
A B + C *
```

Scan left to right.

1. Push A.
2. Push B.
3. `+` combines A and B into `+ A B`.
4. Push C.
5. `*` combines `+ A B` and C.

Output:

```
* + A B C
```

### **D. Prefix to Postfix**

Input:

```
* + A B C
```

Scan right to left.

1. Push C.
2. Push B.
3. Push A.
4. `+` combines A and B into `A B +`.
5. `*` combines `A B +` and C.

Output:

```
A B + C *
```

## **All conversion tricks in one place**

**Expression conversion cheat sheet**

Infix to Postfix

Scan left to right. Use an operator stack.

Infix to Prefix

Reverse, swap parentheses, convert to postfix with the correct associativity rules, then reverse.

Postfix to Infix

Scan left to right. Combine operands when an operator appears.

Prefix to Infix

Scan right to left. Combine operands when an operator appears.

Postfix evaluation

Scan left to right. Push numbers and calculate when an operator appears.

Prefix evaluation

Scan right to left. Push numbers and calculate when an operator appears.

## **Common interview mistakes**

1. Reversing operands during subtraction or division.
2. Ignoring operator precedence.
3. Ignoring associativity of exponentiation.
4. Forgetting to remove parentheses during conversion.
5. Forgetting to empty the operator stack at the end.
6. Confusing expression conversion with expression evaluation.
7. Assuming prefix and postfix need parentheses.

One more important point: Prefix and postfix expressions are unambiguous when their tokens are properly separated and the expression is valid. Infix expressions often need precedence rules or parentheses to establish grouping.

## **Practice these expressions**

**1. Convert infix to postfix: A + B \* C**

A B + C \*

A B C \* +

A B C + \*

A + B C \*

**2. Convert infix to prefix: (A + B) \* C**

\* + A B C

\+ A \* B C

\* A + B C

\+ \* A B C

**3. Evaluate postfix: 8 2 - 3 \***

2

18

30

14

**4. Evaluate prefix: - 20 / 12 3**

16

4

24

12

**5. What is the postfix form of A - B - C?**

A B C - -

A B - C -

A B - C +

A B C + -

**6. Which traversal produces postfix notation?**

Preorder

Inorder

Postorder

Level order

### **What you should remember for interviews**

- Expression tree:
  - Preorder = Root, Left, Right = Prefix.
  - Inorder = Left, Root, Right = Infix.
  - Postorder = Left, Right, Root = Postfix.
- Postfix evaluation scans left to right.
- Prefix evaluation scans right to left.
- Infix conversion requires operator precedence, associativity, and a stack.
- Always preserve operand order for subtraction and division.

## **Expression notation practice answers**

### **1. Convert infix to postfix:&#x20;**`A + B * C`

Answer: B

```
A B C * +
```

Explanation:

- Multiplication has higher precedence than addition.
- First calculate `B * C`.
- Then add `A`.

### **2. Convert infix to prefix:&#x20;**`(A + B) * C`

Answer: A

```
* + A B C
```

Explanation:

The expression tree has:

- Root: `*`
- Left subtree: `+ A B`
- Right operand: `C`

Preorder traversal gives Root → Left → Right.

### **3. Evaluate postfix:&#x20;**`8 2 - 3 *`

Answer: B, 18

Dry run:

```
8 - 2 = 6
6 * 3 = 18
```

### **4. Evaluate prefix:&#x20;**`- 20 / 12 3`

Answer: A, 16

Dry run:

```
12 / 3 = 4
20 - 4 = 16
```

Remember: Prefix evaluation scans from right to left.

### **5. Convert&#x20;**`A - B - C`**&#x20;into postfix**

Answer: B

```
A B - C -
```

Explanation:

Subtraction is left-associative.

```
(A - B) - C
```

First convert `A - B`, then subtract `C`.

### **6. Which traversal produces postfix notation?**

Answer: C, Postorder

Postorder traversal:

```
Left → Right → Root
```

## **Your expression notation revision**

| Concept              | Rule                   |
| -------------------- | ---------------------- |
| Prefix               | Root → Left → Right    |
| Infix                | Left → Root → Right    |
| Postfix              | Left → Right → Root    |
| Postfix evaluation   | Scan left to right     |
| Prefix evaluation    | Scan right to left     |
| Infix conversion     | Use operator stack     |
| Subtraction/division | Preserve operand order |

## **Stack assessment**

### **1. Valid Parentheses**

**Problem**

Given a string containing `()`, `{}`, and `[]`, check whether the brackets are valid.

A string is valid when:

- Every opening bracket has a matching closing bracket.
- Brackets close in the correct order.
- Every opening bracket is closed.

**Examples**

```
Input: "()"
Output: true

Input: "()[]{}"
Output: true

Input: "(]"
Output: false

Input: "([{}])"
Output: true

Input: "((("
Output: false
```

**Approach: Use a stack**

When you see an opening bracket, push it onto the stack.

When you see a closing bracket:

1. Check whether the stack is empty. If it is, return `false`.
2. Pop the most recent opening bracket.
3. Check whether it matches the closing bracket.
4. If it doesn't match, return `false`.

After processing the string, the stack must be empty.

**JavaScript solution**

```

function isValid(s) {
    const stack = [];

    const pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    for (let char of s) {
        // Opening bracket
        if (char === "(" || char === "{" || char === "[") {
            stack.push(char);
        } else {
            // No opening bracket available
            if (stack.length === 0) {
                return false;
            }

            const top = stack.pop();

            // Check matching pair
            if (top !== pairs[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

console.log(isValid("()"));       // true
console.log(isValid("([{}])"));   // true
console.log(isValid("(]"));       // false
console.log(isValid("((("));      // false

```

**Dry run:&#x20;**`([{}])`

| Character | Operation      | Stack   |
| --------- | -------------- | ------- |
| `(`       | Push           | `(`     |
| `[`       | Push           | `( [`   |
| `{`       | Push           | `( [ {` |
| `}`       | Pop `{`, match | `( [`   |
| `]`       | Pop `[`, match | `(`     |
| `)`       | Pop `(`, match | Empty   |

The stack is empty at the end. Return `true`.

**Complexity**

- Time: O(n). We visit each character once.
- Auxiliary space: O(n). In the worst case, all characters are opening brackets.

**Important edge cases**

| Input    | Output  | Reason                  |
| -------- | ------- | ----------------------- |
| `""`     | `true`  | No unmatched brackets   |
| `"("`    | `false` | Opening bracket remains |
| `")"`    | `false` | No opening bracket      |
| `"([])"` | `true`  | Correct nesting         |
| `"([)]"` | `false` | Incorrect nesting       |

This implementation assumes the input contains only bracket characters. If other characters are allowed, we should explicitly ignore or validate them.

**Interview follow-ups**

**Q1. Why do we need a stack instead of a normal variable?**

Because brackets can be nested at different levels.

Example: `([{}])`

We must remember every opening bracket and match it with the most recent unmatched opening bracket.

A single variable cannot reliably track multiple nested brackets. A stack handles this through LIFO.

**Q2. Why do we check whether the stack is empty before popping?**

To avoid trying to match a closing bracket when no opening bracket exists.

Example: `")"`

There is nothing to pop. The string is invalid.

**Q3. What happens if we remove the final&#x20;**`return stack.length === 0`**?**

The function might incorrectly accept strings containing unmatched opening brackets.

Example: `"((("`

The loop finishes without finding a mismatch, but three opening brackets remain.

The final check catches this.

**Q4. Can we solve this problem without extra space?**

For general nested brackets, we need to remember unmatched opening brackets.

A stack uses O(n) worst-case auxiliary space.

A fixed number of counters is insufficient for arbitrary nesting and bracket types.

The key idea: the most recently opened bracket must close first. This is exactly LIFO.

### **2. Implement a Stack Using an Array**

**Problem**

Create a Stack class with these operations:

- `push(value)`: Add an element.
- `pop()`: Remove and return the top element.
- `peek()`: Return the top element without removing it.
- `isEmpty()`: Check whether the stack is empty.
- `size()`: Return the number of elements.

**JavaScript solution**

```

class Stack {
    constructor() {
        this.items = [];
    }

    push(value) {
        this.items.push(value);
    }

    pop() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.peek());    // 30
console.log(stack.pop());     // 30
console.log(stack.peek());    // 20
console.log(stack.size());    // 2
console.log(stack.isEmpty()); // false

```

**Dry run**

Initially:

```
items = []
```

| Operation  | Stack          | Result |
| ---------- | -------------- | ------ |
| `push(10)` | `[10]`         | Added  |
| `push(20)` | `[10, 20]`     | Added  |
| `push(30)` | `[10, 20, 30]` | Added  |
| `peek()`   | `[10, 20, 30]` | 30     |
| `pop()`    | `[10, 20]`     | 30     |
| `pop()`    | `[10]`         | 20     |
| `size()`   | `[10]`         | 1      |

Notice that `peek()` doesn't remove anything. `pop()` does.

**Complexity**

| Operation | Time           |
| --------- | -------------- |
| Push      | O(1) amortized |
| Pop       | O(1)           |
| Peek      | O(1)           |
| IsEmpty   | O(1)           |
| Size      | O(1)           |

Space complexity: O(n), where n is the number of stored elements.

**Interview follow-ups**

**Q1. Why does&#x20;**`push()`**&#x20;have amortized O(1) complexity?**

JavaScript arrays sometimes need to allocate a larger internal storage area when they run out of capacity.

- Most pushes take O(1).
- An occasional resize takes O(n).
- Across many pushes, the average cost per push remains O(1).

This is called amortized O(1).

**Q2. What is stack underflow?**

Stack underflow occurs when you try to remove an element from an empty stack.

Example:

```
const stack = [];

stack.pop(); // undefined
```

In our custom implementation, we return `null` instead.

**Q3. What should&#x20;**`pop()`**&#x20;return when the stack is empty?**

There is no single mandatory answer. It depends on the implementation.

Common choices:

- Return `null`.
- Return `undefined`.
- Throw an error.

Our implementation returns `null`.

**Q4. How would you implement this stack using a linked list?**

Maintain a `top` pointer.

- Push: Create a new node and connect it before the current top.
- Pop: Move `top` to `top.next`.
- Peek: Return `top.data`.
- Empty: Check whether `top === null`.

All these operations take O(1) time.


### **3. Reverse a String Using a Stack**

**Problem**

Given a string, reverse it using stack operations.

**Examples**

```
Input: "HELLO"
Output: "OLLEH"

Input: "DOG"
Output: "GOD"

Input: "A"
Output: "A"
```

**Approach**

1. Push every character into the stack.
2. Pop characters one by one.
3. Append each popped character to the result.

Because a stack follows LIFO, the last character pushed is the first character removed.

**JavaScript solution**

```

function reverseString(str) {
    const stack = [];

    // Push every character
    for (let char of str) {
        stack.push(char);
    }

    let reversed = "";

    // Pop characters in reverse order
    while (stack.length > 0) {
        reversed += stack.pop();
    }

    return reversed;
}

console.log(reverseString("HELLO")); // OLLEH
console.log(reverseString("DOG"));   // GOD
console.log(reverseString("A"));     // A

```

**Dry run:&#x20;**`"DOG"`

| Step | Operation | Stack     | Result  |
| ---- | --------- | --------- | ------- |
| 1    | Push D    | `[D]`     | `""`    |
| 2    | Push O    | `[D,O]`   | `""`    |
| 3    | Push G    | `[D,O,G]` | `""`    |
| 4    | Pop G     | `[D,O]`   | `"G"`   |
| 5    | Pop O     | `[D]`     | `"GO"`  |
| 6    | Pop D     | `[]`      | `"GOD"` |

**Complexity**

- Time: O(n). We push and pop each character once.
- Auxiliary space: O(n). The stack stores all characters.
- Output space: O(n). The reversed string stores n characters.

**Interview follow-ups**

**Q1. Can you reverse a string without a stack?**

Yes. Use two pointers or JavaScript's built-in methods.

Using two pointers:

```
function reverseString(str) {
    const arr = str.split("");

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];

        left++;
        right--;
    }

    return arr.join("");
}

console.log(reverseString("HELLO")); // OLLEH
```

Time: O(n).

Auxiliary space: O(1) for the swapping algorithm itself, excluding the array copy and output. Including the array copy, space is O(n).

**Q2. How would you reverse an array in place?**

Use two pointers, one at the beginning and one at the end.

Swap their values and move both pointers towards the center.

```
function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];

        left++;
        right--;
    }

    return arr;
}

console.log(reverseArray([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

Time: O(n).

Auxiliary space: O(1).

**Q3. What is the difference between reversing a string with a stack and using two pointers?**

| Stack                                   | Two pointers                                          |
| --------------------------------------- | ----------------------------------------------------- |
| Uses LIFO                               | Uses swapping                                         |
| Requires O(n) extra space               | O(1) auxiliary space when reversing an array in place |
| Push and pop operations                 | Swap elements from opposite ends                      |
| Useful for understanding stack behavior | More space-efficient for in-place array reversal      |

**Q4. What happens with an empty string?**

The result is another empty string.

```
reverseString("");
// ""
```

The loop doesn't execute because there are no characters.

## **Quick comparison**

| Problem           | Main stack concept | Time                                   | Auxiliary space |
| ----------------- | ------------------ | -------------------------------------- | --------------- |
| Valid Parentheses | Matching pairs     | O(n)                                   | O(n)            |
| Implement Stack   | LIFO operations    | O(1) per operation, amortized for push | O(n)            |
| Reverse String    | Push and pop       | O(n)                                   | O(n)            |

## **Your knowledge check**

**Q1. For&#x20;**`isValid("([)]")`**, what is the output? Explain why.**

false

Dry run:

| Character | Operation | Stack |
| --------- | --------- | ----- |
| `(`       | Push      | `(`   |
| `[`       | Push      | `( [` |
| `)`       | Pop `[`   | `(`   |

The closing `)` expects `(`, but the popped bracket is `[`. Therefore, return `false`.

**Q2. After&#x20;**`push(5)`**,&#x20;**`push(10)`**,&#x20;**`push(15)`**,&#x20;**`pop()`**, and&#x20;**`peek()`**, what does&#x20;**`peek()`**&#x20;return?**

10

Dry run:

```
push(5);   // [5]
push(10);  // [5, 10]
push(15);  // [5, 10, 15]
pop();     // [5, 10]
peek();    // 10
```

**Q3. Why does reversing a string with a stack produce the opposite character order?**

Because a stack follows Last In, First Out.

The last character pushed is the first character popped.

For `"DOG"`:

- Push D, O, G.
- Pop G, O, D.
- Result: `"GOD"`.

**Q4. What is the auxiliary space complexity of reversing a string using a stack?**

O(n)

The stack stores all n characters.

The output string also requires O(n) space, but output space and auxiliary space are separate measurements.

## **Key concepts to retain**

1. Stack follows LIFO.
2. Push inserts an element at the top.
3. Pop removes the top element.
4. Peek reads the top without removing it.
5. Valid Parentheses uses matching pairs and LIFO.
6. Stack-based string reversal uses O(n) auxiliary space.
7. Two-pointer array reversal works in O(n) time and O(1) auxiliary space.

## **Stack assessment - Medium problems**

We'll cover four important interview problems:

1. Next Greater Element
2. Min Stack
3. Daily Temperatures
4. Evaluate Reverse Polish Notation

These problems introduce a useful technique called a monotonic stack. It helps solve problems involving the next greater or smaller element, temperature changes, stock prices, and histogram areas.

### **Next Greater Element**

**Problem**

Given an array of integers, find the next greater element for every element.

The next greater element is the first element to the right that is strictly greater than the current element.

If no greater element exists, return `-1`.

**Examples**

```
Input: [4, 5, 2, 10, 8]
Output: [5, 10, 10, -1, -1]

Input: [3, 2, 1]
Output: [-1, -1, -1]

Input: [1, 3, 2, 4]
Output: [3, 4, 4, -1]
```

**Approach 1: Brute force**

For every element:

- Start searching from the next index.
- Find the first element greater than the current element.
- If found, store it.
- Otherwise, store `-1`.

**Brute-force JavaScript solution**

```

function nextGreaterElement(arr) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        let nextGreater = -1;

        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] > arr[i]) {
                nextGreater = arr[j];
                break;
            }
        }

        result.push(nextGreater);
    }

    return result;
}

console.log(nextGreaterElement([4, 5, 2, 10, 8]));
// [5, 10, 10, -1, -1]

```

**Dry run**

Input: `[4, 5, 2, 10, 8]`

- For `4`, the next greater element is `5`.
- For `5`, the next greater element is `10`.
- For `2`, the next greater element is `10`.
- For `10`, no greater element exists.
- For `8`, no greater element exists.

Result: `[5, 10, 10, -1, -1]`

Complexity:

- Time: O(n²) worst case.
- Auxiliary space: O(1), excluding the output array.

**Approach 2: Optimized using a monotonic stack**

Instead of repeatedly searching to the right, process the array from right to left.

Maintain a stack of possible next greater elements.

For each current element:

1. While the stack is not empty and its top is less than or equal to the current element, pop it.
2. If the stack is empty, the answer is `-1`.
3. Otherwise, the stack's top is the next greater element.
4. Push the current element onto the stack.

Why do we pop smaller or equal elements?

They cannot be the next greater element for the current value. They also cannot be the next greater element for any smaller value to their left when the current value is closer and larger.

**Optimized JavaScript solution**

```

function nextGreaterElement(arr) {
    const stack = [];
    const result = new Array(arr.length);

    for (let i = arr.length - 1; i >= 0; i--) {

        while (
            stack.length > 0 &&
            stack[stack.length - 1] <= arr[i]
        ) {
            stack.pop();
        }

        if (stack.length === 0) {
            result[i] = -1;
        } else {
            result[i] = stack[stack.length - 1];
        }

        stack.push(arr[i]);
    }

    return result;
}

console.log(nextGreaterElement([4, 5, 2, 10, 8]));
// [5, 10, 10, -1, -1]

```

**Dry run:&#x20;**`[4, 5, 2, 10, 8]`

We start from the right side.

| Current | Stack before processing | Action                           | Result |
| ------- | ----------------------- | -------------------------------- | ------ |
| 8       | `[]`                    | No greater element. Push 8       | -1     |
| 10      | `[8]`                   | Pop 8. Push 10                   | -1     |
| 2       | `[10]`                  | Top 10 is greater. Push 2        | 10     |
| 5       | `[10, 2]`               | Pop 2. Top 10 is greater. Push 5 | 10     |
| 4       | `[10, 5]`               | Top 5 is greater. Push 4         | 5      |

Final result:

```
[5, 10, 10, -1, -1]
```

**Complexity**

- Time: O(n). Every element enters the stack once and leaves it at most once.
- Auxiliary space: O(n) for the stack.
- Output space: O(n) for the result array.

This is called a monotonic decreasing stack because the values in the stack decrease from bottom to top.

### **Min Stack**

**Problem**

Design a stack that supports these operations:

- `push(value)`: Insert an element.
- `pop()`: Remove the top element.
- `top()`: Return the top element.
- `getMin()`: Return the minimum element.

The important condition: every operation must take O(1) time.

**Example**

```
push(5)
push(2)
push(8)

getMin()  // 2
pop()     // removes 8
getMin()  // 2
pop()     // removes 2
getMin()  // 5
```

A normal stack does not solve this efficiently because finding the minimum by scanning all elements takes O(n).

**Approach: Use two stacks**

Maintain:

- `stack`: Stores all elements.
- `minStack`: Stores the minimum value at every corresponding level.

When pushing a value:

- Push it into the main stack.
- Push the smaller of the new value and the previous minimum into `minStack`.

When popping:

\- Pop from both stacks.

**JavaScript solution**

```

class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    push(value) {
        this.stack.push(value);

        if (this.minStack.length === 0) {
            this.minStack.push(value);
        } else {
            const currentMin = this.minStack[
                this.minStack.length - 1
            ];

            this.minStack.push(
                Math.min(value, currentMin)
            );
        }
    }

    pop() {
        if (this.stack.length === 0) {
            return null;
        }

        this.minStack.pop();
        return this.stack.pop();
    }

    top() {
        if (this.stack.length === 0) {
            return null;
        }

        return this.stack[this.stack.length - 1];
    }

    getMin() {
        if (this.minStack.length === 0) {
            return null;
        }

        return this.minStack[
            this.minStack.length - 1
        ];
    }
}

const minStack = new MinStack();

minStack.push(5);
minStack.push(2);
minStack.push(8);

console.log(minStack.getMin()); // 2
console.log(minStack.pop());    // 8
console.log(minStack.getMin()); // 2
console.log(minStack.pop());    // 2
console.log(minStack.getMin()); // 5

```

**Dry run**

| Operation  | Main stack  | Min stack   |
| ---------- | ----------- | ----------- |
| `push(5)`  | `[5]`       | `[5]`       |
| `push(2)`  | `[5, 2]`    | `[5, 2]`    |
| `push(8)`  | `[5, 2, 8]` | `[5, 2, 2]` |
| `pop()`    | `[5, 2]`    | `[5, 2]`    |
| `getMin()` | `[5, 2]`    | Minimum = 2 |
| `pop()`    | `[5]`       | `[5]`       |
| `getMin()` | `[5]`       | Minimum = 5 |

Why does `minStack` contain `[5, 2, 2]`?

- At the first level, the minimum is 5.
- At the second level, the minimum is 2.
- At the third level, the minimum remains 2.

When we pop an element, we also remove its corresponding minimum entry. This restores the previous minimum automatically.

**Complexity**

| Operation | Time           |
| --------- | -------------- |
| Push      | O(1) amortized |
| Pop       | O(1)           |
| Top       | O(1)           |
| GetMin    | O(1)           |

Space complexity: O(n), because we maintain two stacks.

### **Daily Temperatures**

**Problem**

You are given an array of daily temperatures.

For each day, find how many days you must wait until a warmer temperature occurs.

If no warmer day exists, return `0`.

**Examples**

```
Input: [73, 74, 75, 71, 69, 72, 76, 73]

Output: [1, 1, 4, 2, 1, 1, 0, 0]
```

Explanation:

- Day 1: Temperature is 73. The next day is 74. Wait 1 day.
- Day 2: Temperature is 74. The next day is 75. Wait 1 day.
- Day 3: Temperature is 75. The next warmer day is 76, after 4 days.
- Day 4: Temperature is 71. The next warmer day is 72, after 2 days.
- Day 5: Temperature is 69. The next warmer day is 72, after 1 day.
- Day 6: Temperature is 72. The next warmer day is 76, after 1 day.
- Day 7: No warmer day exists. Return 0.
- Day 8: No future day exists. Return 0.

**Approach 1: Brute force**

For every day, check all the days after it until you find a warmer temperature.

```

function dailyTemperatures(temperatures) {
    const result = new Array(temperatures.length).fill(0);

    for (let i = 0; i < temperatures.length; i++) {
        for (let j = i + 1; j < temperatures.length; j++) {

            if (temperatures[j] > temperatures[i]) {
                result[i] = j - i;
                break;
            }
        }
    }

    return result;
}

console.log(
    dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])
);
// [1, 1, 4, 2, 1, 1, 0, 0]

```

Complexity:

- Time: O(n²) worst case.
- Auxiliary space: O(1), excluding the output array.

**Approach 2: Optimized using a monotonic stack**

We use a stack to store indices of days whose next warmer day has not yet been found.

Process temperatures from left to right.

For each day:

1. While the stack is not empty and today's temperature is greater than the temperature at the top index, pop that index.
2. The current day is the next warmer day for the popped index.
3. Calculate the waiting days using `currentIndex - previousIndex`.
4. Push today's index onto the stack.

**JavaScript solution**

```

function dailyTemperatures(temperatures) {
    const n = temperatures.length;
    const result = new Array(n).fill(0);
    const stack = [];

    for (let i = 0; i < n; i++) {

        while (
            stack.length > 0 &&
            temperatures[i] > temperatures[stack[stack.length - 1]]
        ) {
            const previousIndex = stack.pop();

            result[previousIndex] = i - previousIndex;
        }

        stack.push(i);
    }

    return result;
}

console.log(
    dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])
);
// [1, 1, 4, 2, 1, 1, 0, 0]

```

**Dry run:&#x20;**`[73, 74, 75, 71, 69, 72, 76, 73]`

The stack stores indices, not temperatures.

| Day index | Temperature | Action              | Result updated                   |
| --------- | ----------- | ------------------- | -------------------------------- |
| 0         | 73          | Push index 0        | None                             |
| 1         | 74          | Pop 0, push 1       | `result[0] = 1`                  |
| 2         | 75          | Pop 1, push 2       | `result[1] = 1`                  |
| 3         | 71          | Push 3              | None                             |
| 4         | 69          | Push 4              | None                             |
| 5         | 72          | Pop 4 and 3, push 5 | `result[4] = 1`, `result[3] = 2` |
| 6         | 76          | Pop 5 and 2, push 6 | `result[5] = 1`, `result[2] = 4` |
| 7         | 73          | Push 7              | None                             |

Indices 6 and 7 remain unresolved. Their result values stay `0`.

Final result:

```
[1, 1, 4, 2, 1, 1, 0, 0]
```

**Complexity**

- Time: O(n). Each index is pushed once and popped at most once.
- Auxiliary space: O(n) for the stack.
- Output space: O(n) for the result.

**Important distinction**

In Next Greater Element, we processed from right to left and stored values.

In Daily Temperatures, we process from left to right and store indices.

Why indices here?

Because the answer requires the distance between two days, which is:

```
currentIndex - previousIndex
```

### **Evaluate Reverse Polish Notation (Postfix Expression)**

**Problem**

You are given an arithmetic expression in postfix notation.

Evaluate the expression and return its result.

Supported operators:

- `+`
- `-`
- `*`
- `/`

For division, truncate the result toward zero.

**Examples**

```
Input: ["2", "1", "+", "3", "*"]
Output: 9

Input: ["4", "13", "5", "/", "+"]
Output: 6

Input: ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]
Output: 22
```

**Understand the first example**

Expression:

```
2 1 + 3 *
```

Step 1:

```
2 + 1 = 3
```

Step 2:

```
3 * 3 = 9
```

Answer: `9`.

**Approach: Use a stack**

1. Scan tokens from left to right.
2. If the token is a number, push it.
3. If the token is an operator:
   - Pop the second operand `b`.
   - Pop the first operand `a`.
   - Calculate `a operator b`.
   - Push the result.
4. The final stack element is the answer.

The order of popping matters for subtraction and division.

For example, in `8 2 -`:

- First pop gives `b = 2`.
- Second pop gives `a = 8`.
- Calculate `8 - 2 = 6`.

**JavaScript solution**

```

function evalRPN(tokens) {
    const stack = [];

    for (let token of tokens) {

        if (
            token === "+" ||
            token === "-" ||
            token === "*" ||
            token === "/"
        ) {
            const b = stack.pop();
            const a = stack.pop();

            let result;

            if (token === "+") {
                result = a + b;
            } else if (token === "-") {
                result = a - b;
            } else if (token === "*") {
                result = a * b;
            } else {
                result = Math.trunc(a / b);
            }

            stack.push(result);

        } else {
            stack.push(Number(token));
        }
    }

    return stack.pop();
}

console.log(evalRPN(["2", "1", "+", "3", "*"]));
// 9

console.log(evalRPN(["4", "13", "5", "/", "+"]));
// 6

```

**Dry run:&#x20;**`["4", "13", "5", "/", "+"]`

| Token  | Operation                          | Stack        |
| ------ | ---------------------------------- | ------------ |
| `"4"`  | Push 4                             | `[4]`        |
| `"13"` | Push 13                            | `[4, 13]`    |
| `"5"`  | Push 5                             | `[4, 13, 5]` |
| `"/"`  | Pop 5 and 13. Calculate 13 / 5 = 2 | `[4, 2]`     |
| `"+"`  | Pop 2 and 4. Calculate 4 + 2 = 6   | `[6]`        |

Final answer: `6`.

**Complexity**

- Time: O(n), where n is the number of tokens.
- Auxiliary space: O(n), for the stack.
- Output space: O(1), because we return one number.

**Important interview points**

1. Always pop `b` first and then `a`.
2. Calculate `a - b`, not `b - a`.
3. Calculate `a / b`, not `b / a`.
4. Use `Math.trunc()` for division toward zero.
5. Production code should validate malformed expressions and division by zero. The solution above assumes valid input.

## **Medium-level interview questions and answers**

### **Next Greater Element**

**Q1. Why do we process the array from right to left?**

Because we need to find the first greater element on the right.

Processing from right to left lets us maintain a stack of possible answers from the already-processed portion.

**Q2. Why do we pop elements smaller than or equal to the current element?**

They cannot be the next greater element for the current value.

For example, in `[4, 5, 2]`, when processing `4`, the value `2` is smaller and cannot be its answer. The closer, larger value `5` is the correct answer.

**Q3. What is a monotonic stack?**

A stack whose elements remain in a particular order.

Common types:

- Monotonic increasing stack: Values increase from bottom to top.
- Monotonic decreasing stack: Values decrease from bottom to top.

We use them to solve next greater, next smaller, stock span, and histogram problems.

### **Min Stack**

**Q4. Why do we maintain two stacks?**

The main stack stores all values.

The minimum stack remembers the minimum value at every level. This allows `getMin()` to return the minimum in O(1), without scanning the main stack.

**Q5. What happens when we push duplicate minimum values?**

The minimum stack stores duplicates too.

Example:

```
push(5);
push(2);
push(2);
push(8);
```

Main stack: `[5, 2, 2, 8]`

Minimum stack: `[5, 2, 2, 2]`

When we pop 8 and then one 2, the minimum remains 2.

### **Daily Temperatures**

**Q6. Why do we store indices instead of temperatures?**

Because we need to calculate the number of days between two temperatures.

We use:

```
currentIndex - previousIndex
```

**Q7. Why do we use&#x20;**`>`**&#x20;instead of&#x20;**`>=`**?**

The problem asks for a strictly warmer temperature.

Equal temperatures do not count.

For example, `[70, 70, 75]` gives `[2, 1, 0]`.

### **Evaluate Reverse Polish Notation**

**Q8. Why do we pop&#x20;**`b`**&#x20;before&#x20;**`a`**?**

Because the expression must preserve operand order.

For `8 2 -`:

```
b = stack.pop(); // 2
a = stack.pop(); // 8

a - b; // 6
```

Reversing the order would give `-6`, which is incorrect.

**Q9. Why do we use&#x20;**`Math.trunc()`**&#x20;instead of&#x20;**`Math.floor()`**?**

Because division must truncate toward zero.

```
Math.trunc(-7 / 2); // -3
Math.floor(-7 / 2); // -4
```

The required result is `-3`.

## **Complexity comparison**

| Problem                           | Time                    | Auxiliary space |
| --------------------------------- | ----------------------- | --------------- |
| Next Greater Element, brute force | O(n²)                   | O(1)            |
| Next Greater Element, optimized   | O(n)                    | O(n)            |
| Min Stack, each operation         | O(1) amortized for push | O(n) total      |
| Daily Temperatures, brute force   | O(n²)                   | O(1)            |
| Daily Temperatures, optimized     | O(n)                    | O(n)            |
| Evaluate RPN                      | O(n)                    | O(n)            |

## **Key lessons from these problems**

- Use a normal stack when you need to reverse order or match nested elements.
- Use a monotonic stack when you need the next greater or smaller element.
- Store indices when you need positions or distances.
- Maintain additional information in a second stack when you need O(1) minimum retrieval.
- Always preserve operand order when evaluating mathematical expressions.

## **Stack assessment - Hard problems**

We'll study two important problems:

1. Largest Rectangle in Histogram
2. Trapping Rain Water

Both use monotonic stacks. These are common interview problems because they test whether you understand how to maintain useful information in a stack.

### **Largest Rectangle in Histogram**

**Problem**

You are given an array representing the heights of histogram bars. Every bar has a width of 1.

Find the largest rectangular area that fits inside the histogram.

**Examples**

```
Input: [2, 1, 5, 6, 2, 3]
Output: 10

Input: [2, 4]
Output: 4

Input: [2, 2, 2]
Output: 6
```

For the first example, the largest rectangle uses the bars with heights 5 and 6.

- Minimum height = 5
- Width = 2
- Area = 5 × 2 = 10

**Approach 1: Brute force**

For every bar:

- Treat it as the minimum height of a rectangle.
- Expand left and right while bars are at least that height.
- Calculate the area.
- Keep the maximum.

**Brute-force JavaScript solution**

```

function largestRectangleArea(heights) {
    let maxArea = 0;

    for (let i = 0; i < heights.length; i++) {
        let minHeight = heights[i];

        for (let j = i; j < heights.length; j++) {
            minHeight = Math.min(minHeight, heights[j]);

            const width = j - i + 1;
            const area = minHeight * width;

            maxArea = Math.max(maxArea, area);
        }
    }

    return maxArea;
}

console.log(largestRectangleArea([2, 1, 5, 6, 2, 3]));
// 10

```

Why does this work?

For every starting index `i`, we extend the rectangle to the right. We keep track of the shortest bar in the current range because the rectangle cannot be taller than that bar.

Complexity:

- Time: O(n²).
- Auxiliary space: O(1).

**Approach 2: Optimized using a monotonic increasing stack**

We need to find the largest rectangle for each bar.

Think of each bar as the minimum height of a possible rectangle.

For a bar of height `h`, we need to find:

- The first bar smaller than `h` on the left.
- The first bar smaller than `h` on the right.

These smaller bars form the boundaries. The rectangle cannot extend beyond them.

The formula is:

Width = Right boundary - Left boundary - 1

Area = Height* Width

We use a monotonic increasing stack of indices.

**Algorithm**

1. Traverse the histogram from left to right.
2. Push the current index while its height is greater than or equal to the height at the stack's top.
3. When the current height is smaller, pop taller bars.
4. For each popped bar:
   - Its height is the rectangle height.
   - The current index is its right boundary.
   - The new stack top is its left boundary.
5. Calculate the area.
6. After processing all bars, use a virtual bar of height `0` to remove the remaining indices.

Why use a virtual bar?

It forces every remaining bar to be processed, including bars that never encountered a smaller bar on their right.

**Optimized JavaScript solution**

```

function largestRectangleArea(heights) {
    const stack = [];
    let maxArea = 0;

    for (let i = 0; i <= heights.length; i++) {

        // Virtual bar of height 0 at the end
        const currentHeight =
            i === heights.length ? 0 : heights[i];

        while (
            stack.length > 0 &&
            heights[stack[stack.length - 1]] > currentHeight
        ) {
            const topIndex = stack.pop();

            const height = heights[topIndex];

            const leftBoundary =
                stack.length === 0
                    ? -1
                    : stack[stack.length - 1];

            const width = i - leftBoundary - 1;

            const area = height * width;

            maxArea = Math.max(maxArea, area);
        }

        stack.push(i);
    }

    return maxArea;
}

console.log(largestRectangleArea([2, 1, 5, 6, 2, 3]));
// 10

```

**Dry run:&#x20;**`[2, 1, 5, 6, 2, 3]`

The stack stores indices. We use a virtual zero-height bar at index 6.

| Current index | Height | Action                | Area calculated                 |
| ------------- | ------ | --------------------- | ------------------------------- |
| 0             | 2      | Push index 0          | None                            |
| 1             | 1      | Pop 0, push 1         | 2 × 1 = 2                       |
| 2             | 5      | Push index 2          | None                            |
| 3             | 6      | Push index 3          | None                            |
| 4             | 2      | Pop 3, then 2. Push 4 | 6 × 1 = 6, 5 × 2 = 10           |
| 5             | 3      | Push index 5          | None                            |
| 6             | 0      | Pop 5, 4, 1           | 3 × 1 = 3, 2 × 4 = 8, 1 × 6 = 6 |

The maximum area is `10`.

**Understand the important calculation**

When index 2, with height 5, is popped at index 4:

- Right boundary = 4.
- Left boundary = 1.
- Width = 4 - 1 - 1 = 2.
- Area = 5 × 2 = 10.

Index 1 is the nearest smaller bar on the left. Index 4 is the first smaller bar on the right.

**Complexity**

- Time: O(n). Every index is pushed once and popped at most once.
- Auxiliary space: O(n) for the stack.
- Output space: O(1).

**Edge cases**

| Input             | Output |
| ----------------- | ------ |
| `[]`              | 0      |
| `[5]`             | 5      |
| `[2, 2, 2]`       | 6      |
| `[5, 4, 3, 2, 1]` | 9      |
| `[1, 2, 3, 4, 5]` | 9      |
| `[0, 0, 0]`       | 0      |

For `[5, 4, 3, 2, 1]`, the largest rectangle is height 3 and width 3, giving area 9.

### **Trapping Rain Water**

**Problem**

You are given an array representing the heights of vertical bars. Each bar has width 1.

Calculate how much rainwater the bars can trap after rainfall.

**Examples**

```
Input: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
Output: 6

Input: [4, 2, 0, 3, 2, 5]
Output: 9

Input: [1, 2, 3, 4]
Output: 0
```

**Understand the water calculation**

For each position, the water level depends on the tallest bar to its left and the tallest bar to its right.

The formula is:

Water at i = max(0,min(L_max,R_max)-h[i])

Where:

- L_max = tallest bar to the left, including the current position.
- R_max = tallest bar to the right, including the current position.
- h[i] = current bar height.

For example:

```
heights = [3, 0, 2]
```

At index 1:

- Left maximum = 3.
- Right maximum = 2.
- Current height = 0.
- Water = min(3, 2) - 0 = 2.

**Approach 1: Brute force**

For every position:

1. Find the maximum height to its left.
2. Find the maximum height to its right.
3. Calculate the trapped water.
4. Add it to the total.

**JavaScript solution**

```

function trap(height) {
    let totalWater = 0;

    for (let i = 0; i < height.length; i++) {
        let leftMax = 0;
        let rightMax = 0;

        // Find maximum height on the left
        for (let j = 0; j <= i; j++) {
            leftMax = Math.max(leftMax, height[j]);
        }

        // Find maximum height on the right
        for (let j = i; j < height.length; j++) {
            rightMax = Math.max(rightMax, height[j]);
        }

        const water =
            Math.min(leftMax, rightMax) - height[i];

        totalWater += water;
    }

    return totalWater;
}

console.log(
    trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])
);
// 6

```

Complexity:

- Time: O(n²).
- Auxiliary space: O(1).

**Approach 2: Optimized using a monotonic stack**

We use a stack to store indices of bars.

Process the array from left to right.

When the current bar is taller than the bar at the top of the stack, we have found a right boundary for a possible water container.

Steps:

1. While the stack is not empty and the current bar is taller than the bar at the top, pop the top index. This is the bottom of a possible water container.
2. If the stack becomes empty, there is no left boundary. Skip the calculation.
3. Otherwise:
   - The new stack top is the left boundary.
   - The current index is the right boundary.
   - Calculate the bounded height and width.
4. Add the trapped water.
5. Push the current index.

The formula is:

Width = Right - Left - 1

Bounded height = min(h[Left],h[Right])-h[Bottom]

Water = Width * Bounded height

**JavaScript solution**

```

function trap(height) {
    const stack = [];
    let totalWater = 0;

    for (let i = 0; i < height.length; i++) {

        while (
            stack.length > 0 &&
            height[i] > height[stack[stack.length - 1]]
        ) {
            const bottom = stack.pop();

            if (stack.length === 0) {
                break;
            }

            const left = stack[stack.length - 1];
            const right = i;

            const width = right - left - 1;

            const boundedHeight =
                Math.min(height[left], height[right])
                - height[bottom];

            totalWater += width * boundedHeight;
        }

        stack.push(i);
    }

    return totalWater;
}

console.log(
    trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])
);
// 6

```

**Dry run:&#x20;**`[3, 0, 2]`

| Index | Height | Action                                               | Water added |
| ----- | ------ | ---------------------------------------------------- | ----------- |
| 0     | 3      | Push index 0                                         | 0           |
| 1     | 0      | Push index 1                                         | 0           |
| 2     | 2      | Pop index 1. Left boundary is 0, right boundary is 2 | 2           |

Calculation at index 2:

- Bottom height = 0.
- Left height = 3.
- Right height = 2.
- Width = 2 - 0 - 1 = 1.
- Bounded height = min(3, 2) - 0 = 2.
- Water = 1 × 2 = 2.

Total trapped water = `2`.

**Complexity**

- Time: O(n). Every index is pushed and popped at most once.
- Auxiliary space: O(n) for the stack.
- Output space: O(1).

### **Trapping Rain Water: Another important solution using two pointers**

There is another solution worth learning. It uses O(n) time and O(1) auxiliary space.

This is often preferred in interviews when the interviewer asks for constant extra space.

**Approach**

Use two pointers:

- `left` starts at index 0.
- `right` starts at the last index.
- Maintain `leftMax` and `rightMax`.
- Process the side with the smaller current boundary.

Why process the smaller side?

If the left boundary is smaller than or equal to the right boundary, the left side determines the maximum water level at the current left position. The right boundary is already tall enough to contain that water.

The reverse applies when the right boundary is smaller.

**JavaScript solution**

```

function trap(height) {
    let left = 0;
    let right = height.length - 1;

    let leftMax = 0;
    let rightMax = 0;

    let totalWater = 0;

    while (left < right) {

        if (height[left] <= height[right]) {

            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                totalWater += leftMax - height[left];
            }

            left++;

        } else {

            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                totalWater += rightMax - height[right];
            }

            right--;
        }
    }

    return totalWater;
}

console.log(
    trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])
);
// 6

```

**Complexity**

- Time: O(n).
- Auxiliary space: O(1).

**Comparison of the three approaches**

| Approach        | Time  | Auxiliary space |
| --------------- | ----- | --------------- |
| Brute force     | O(n²) | O(1)            |
| Monotonic stack | O(n)  | O(n)            |
| Two pointers    | O(n)  | O(1)            |

Remember both optimized methods. The stack approach is useful for learning monotonic stacks. The two-pointer approach gives better auxiliary space.

## **Hard-level interview questions and answers**

### **Largest Rectangle in Histogram**

**Q1. Why do we use an increasing stack?**

We need to find the nearest smaller bar on both sides of each bar.

An increasing stack helps us identify those boundaries when a shorter bar appears.

**Q2. Why do we store indices instead of heights?**

We need indices to calculate rectangle width.

```
width = rightBoundary - leftBoundary - 1;
```

Storing only heights would not give us the positions of the boundaries.

**Q3. Why do we use a virtual zero-height bar?**

It forces all remaining bars in the stack to be processed.

Without it, some bars might never encounter a shorter bar on their right.

**Q4. Why do we subtract 1 when calculating width?**

The boundary bars themselves are smaller than the rectangle height. They cannot be included.

For example:

```
Left boundary = 1
Right boundary = 4

Width = 4 - 1 - 1 = 2
```

The rectangle occupies indices 2 and 3.

### **Trapping Rain Water**

**Q5. Why does the water level depend on the smaller boundary?**

Water spills over the shorter boundary first.

If the left boundary is 5 and the right boundary is 3, the water level cannot exceed 3.

Therefore:

```
waterLevel = Math.min(leftMax, rightMax);
```

**Q6. Why do we store indices in the stack approach?**

We need to calculate the width between the left boundary and right boundary.

Indices also help us access the corresponding heights.

**Q7. Why does the two-pointer solution use O(1) auxiliary space?**

It maintains only:

- Two pointers.
- Two maximum-height variables.
- One total-water variable.

It does not create another array or stack.

**Q8. Which approach should you choose in an interview?**

- Largest Rectangle in Histogram: Monotonic increasing stack.
- Trapping Rain Water: Two pointers for O(1) auxiliary space, or monotonic stack if the interviewer specifically asks for a stack solution.

## **Final comparison of hard problems**

| Problem                        | Main technique             | Time | Auxiliary space |
| ------------------------------ | -------------------------- | ---- | --------------- |
| Largest Rectangle in Histogram | Monotonic increasing stack | O(n) | O(n)            |
| Trapping Rain Water            | Monotonic stack            | O(n) | O(n)            |
| Trapping Rain Water            | Two pointers               | O(n) | O(1)            |

## **Final Stack Assessment**

### **Part 1: Easy**

**1. Implement a stack with&#x20;**`push`**,&#x20;**`pop`**,&#x20;**`peek`**, and&#x20;**`isEmpty`**.**

Answer

```
class Stack {
    constructor() {
        this.items = [];
    }

    push(value) {
        this.items.push(value);
    }

    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }
}

const s = new Stack();
s.push(10);
s.push(20);
s.push(30);

console.log(s.pop());  // 30
console.log(s.peek()); // 20
```

Time: O(1) amortized for push, O(1) for the other operations.

Space: O(n).

**2. Check whether brackets are valid.**

Input: `"({[]})"`

Output: `true`

Answer

```
function isValid(s) {
    const stack = [];
    const pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    for (const char of s) {
        if ("([{".includes(char)) {
            stack.push(char);
        } else {
            if (stack.length === 0) return false;

            if (stack.pop() !== pairs[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}
```

Time: O(n).

Space: O(n).

**3. Reverse a string using a stack.**

Input: `"STACK"`

Output: `"KCATS"`

Answer

```
function reverseString(str) {
    const stack = [];

    for (const char of str) {
        stack.push(char);
    }

    let result = "";

    while (stack.length > 0) {
        result += stack.pop();
    }

    return result;
}
```

Time: O(n).

Space: O(n).

### **Part 2: Medium**

**4. Find the next greater element.**

Input: `[4, 5, 2, 10, 8]`

Output: `[5, 10, 10, -1, -1]`

Answer

```
function nextGreater(arr) {
    const stack = [];
    const result = new Array(arr.length);

    for (let i = arr.length - 1; i >= 0; i--) {
        while (
            stack.length > 0 &&
            stack[stack.length - 1] <= arr[i]
        ) {
            stack.pop();
        }

        result[i] = stack.length === 0
            ? -1
            : stack[stack.length - 1];

        stack.push(arr[i]);
    }

    return result;
}
```

Time: O(n).

Space: O(n).

**5. Design a Min Stack.**

Operations:

```
push(7)
push(3)
push(5)
getMin()
pop()
getMin()
```

Output:

```
3
3
```

Answer

```
class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    push(value) {
        this.stack.push(value);

        const min = this.minStack.length === 0
            ? value
            : Math.min(
                value,
                this.minStack[this.minStack.length - 1]
            );

        this.minStack.push(min);
    }

    pop() {
        if (this.stack.length === 0) return null;

        this.minStack.pop();
        return this.stack.pop();
    }

    top() {
        return this.stack.length === 0
            ? null
            : this.stack[this.stack.length - 1];
    }

    getMin() {
        return this.minStack.length === 0
            ? null
            : this.minStack[this.minStack.length - 1];
    }
}
```

Every operation takes O(1) time, with amortized O(1) for push.

Space: O(n).

**6. Solve Daily Temperatures.**

Input: `[30, 40, 35, 50]`

Output: `[1, 2, 1, 0]`

Answer

```
function dailyTemperatures(arr) {
    const result = new Array(arr.length).fill(0);
    const stack = [];

    for (let i = 0; i < arr.length; i++) {
        while (
            stack.length > 0 &&
            arr[i] > arr[stack[stack.length - 1]]
        ) {
            const index = stack.pop();
            result[index] = i - index;
        }

        stack.push(i);
    }

    return result;
}
```

Time: O(n).

Space: O(n).

**7. Evaluate a postfix expression.**

Input: `["8", "2", "-", "3", "*"]`

Output: `18`

Answer

```
function evaluatePostfix(tokens) {
    const stack = [];

    for (const token of tokens) {
        if (["+", "-", "*", "/"].includes(token)) {
            const b = stack.pop();
            const a = stack.pop();

            let result;

            switch (token) {
                case "+":
                    result = a + b;
                    break;
                case "-":
                    result = a - b;
                    break;
                case "*":
                    result = a * b;
                    break;
                case "/":
                    result = Math.trunc(a / b);
                    break;
            }

            stack.push(result);
        } else {
            stack.push(Number(token));
        }
    }

    return stack.pop();
}
```

Evaluation:

```
8 2 - 3 *
8 - 2 = 6
6 * 3 = 18
```

Time: O(n).

Space: O(n).

### **Part 3: Hard**

**8. Find the largest rectangle in a histogram.**

Input: `[2, 1, 5, 6, 2, 3]`

Output: `10`

Answer

```
function largestRectangleArea(heights) {
    const stack = [];
    let maxArea = 0;

    for (let i = 0; i <= heights.length; i++) {
        const current = i === heights.length ? 0 : heights[i];

        while (
            stack.length > 0 &&
            heights[stack[stack.length - 1]] > current
        ) {
            const index = stack.pop();
            const height = heights[index];

            const left = stack.length === 0
                ? -1
                : stack[stack.length - 1];

            const width = i - left - 1;

            maxArea = Math.max(
                maxArea,
                height * width
            );
        }

        stack.push(i);
    }

    return maxArea;
}
```

Time: O(n).

Space: O(n).

**9. Calculate trapped rainwater using two pointers.**

Input: `[3, 0, 2, 0, 4]`

Output: `7`

Answer

```
function trap(height) {
    let left = 0;
    let right = height.length - 1;

    let leftMax = 0;
    let rightMax = 0;
    let water = 0;

    while (left < right) {
        if (height[left] <= height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }

            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }

            right--;
        }
    }

    return water;
}
```

Time: O(n).

Auxiliary space: O(1).

## **Part 4: Important interview theory**

**Q1. What is LIFO?**

Last In, First Out. The last inserted element is removed first.

**Q2. What is stack overflow?**

It occurs when a stack exceeds its available capacity. In recursion, excessive recursive calls can also cause a call stack overflow.

**Q3. What is stack underflow?**

Trying to remove an element from an empty stack.

**Q4. What is the difference between stack and queue?**

| Stack           | Queue               |
| --------------- | ------------------- |
| LIFO            | FIFO                |
| Insert at top   | Insert at rear      |
| Remove from top | Remove from front   |
| Push and pop    | Enqueue and dequeue |

**Q5. What is a monotonic stack?**

A stack that maintains elements in increasing or decreasing order. It helps solve next greater, next smaller, stock span, and histogram problems efficiently.

**Q6. Why is binary search not a stack problem?**

Binary search repeatedly eliminates half of a sorted search space. It uses the divide-and-conquer technique, not LIFO ordering.

**Q7. Name five real-world applications of stacks.**

- Function calls and recursion.
- Browser history.
- Undo and redo.
- Expression evaluation.
- Backtracking and depth-first search.

## **Part 5: Complexity revision**

| Operation or problem              | Time               | Space              |
| --------------------------------- | ------------------ | ------------------ |
| Push                              | O(1) amortized     | O(1) per insertion |
| Pop                               | O(1)               | O(1)               |
| Peek                              | O(1)               | O(1)               |
| Valid Parentheses                 | O(n)               | O(n)               |
| Next Greater Element              | O(n)               | O(n)               |
| Min Stack                         | O(1) per operation | O(n)               |
| Daily Temperatures                | O(n)               | O(n)               |
| Evaluate RPN                      | O(n)               | O(n)               |
| Largest Rectangle                 | O(n)               | O(n)               |
| Trapping Rain Water, two pointers | O(n)               | O(1)               |

# **Queues**

## **Part 1: Queue fundamentals**

### **What is a Queue?**

A Queue is a linear data structure that follows FIFO.

FIFO means First In, First Out.

The element inserted first is removed first.

Think of a queue at a ticket counter:

- The first person to arrive gets served first.
- The next person waits behind them.
- New people join at the back.
- People leave from the front.


Example:

```
Queue: [10, 20, 30]

Front = 10
Rear  = 30
```

If we remove an element, `10` leaves first.

```
Queue: [20, 30]
```

### **Important Queue Operations**

| Operation    | Meaning                          |
| ------------ | -------------------------------- |
| Enqueue      | Insert an element at the rear    |
| Dequeue      | Remove an element from the front |
| Front / Peek | View the front element           |
| Rear         | View the last element            |
| isEmpty      | Check whether queue is empty     |
| Size         | Return number of elements        |

Let's understand each operation.

**Enqueue**

Adds a new element at the rear.

```
Queue = [10, 20]

enqueue(30)

Queue = [10, 20, 30]
```

**Dequeue**

Removes the front element.

```
Queue = [10, 20, 30]

dequeue()

Queue = [20, 30]
```

**Peek**

Returns the front element without removing it.

```
Queue = [20, 30]

peek() // 20

Queue = [20, 30]
```

**isEmpty**

Returns `true` if the queue contains no elements.

```
Queue = []

isEmpty() // true
```

### **Stack vs Queue**

**Stack**

LIFO

Last inserted element leaves first.

**Queue**

FIFO

First inserted element leaves first.

| Feature    | Stack          | Queue           |
| ---------- | -------------- | --------------- |
| Principle  | LIFO           | FIFO            |
| Insert     | Push           | Enqueue         |
| Remove     | Pop            | Dequeue         |
| Access     | Top            | Front           |
| Common use | Function calls | Task scheduling |

### **Implement a Queue Using a JavaScript Array**

Let's start with a simple implementation.

```

class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(value) {
        this.items.push(value);
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items.shift();
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.peek());     // 10
console.log(queue.dequeue());  // 10
console.log(queue.peek());     // 20
console.log(queue.size());     // 2
console.log(queue.isEmpty());  // false

```

**Understand the implementation**

`constructor()` creates an empty array.

`enqueue()` uses `push()` to add an element at the end.

`dequeue()` uses `shift()` to remove the first element.

`peek()` reads index `0`.

`isEmpty()` checks whether the array length is zero.

`size()` returns the array length.

**Dry run**

| Operation   | Queue          | Output |
| ----------- | -------------- | ------ |
| Initial     | `[]`           |        |
| enqueue(10) | `[10]`         |        |
| enqueue(20) | `[10, 20]`     |        |
| enqueue(30) | `[10, 20, 30]` |        |
| peek()      | `[10, 20, 30]` | 10     |
| dequeue()   | `[20, 30]`     | 10     |
| dequeue()   | `[30]`         | 20     |
| size()      | `[30]`         | 1      |

### **Time and Space Complexity**

This implementation has one important drawback.

| Operation           | Time complexity |
| ------------------- | --------------- |
| Enqueue using push  | O(1) amortized  |
| Dequeue using shift | O(n)            |
| Peek                | O(1)            |
| isEmpty             | O(1)            |
| Size                | O(1)            |

Why is `shift()` O(n)?

When the first element is removed, the remaining elements need to be moved or reindexed to maintain the array's normal indexed layout.

For example:

```
[10, 20, 30, 40]
```

After removing `10`:

```
[20, 30, 40]
```

This requires work proportional to the number of remaining elements.

Space complexity: O(n), where n is the number of elements.

**Interview insight:** A simple array queue is easy to understand, but `shift()` is inefficient for large queues. We'll build a better implementation using a front pointer in the next part.

## **Real-world applications of queues**

1. CPU scheduling: Processes wait for their turn.
2. Printer queue: Documents print in order.
3. Network requests: Requests wait for processing.
4. Message queues: Systems exchange messages asynchronously.
5. Breadth-First Search: Graph nodes are explored level by level.
6. Customer service systems: Customers are served in arrival order.

## **Interview questions with answers**

**Q1. What is FIFO?**

First In, First Out. The first inserted element is the first removed element.

**Q2. What is the difference between enqueue and dequeue?**

Enqueue inserts an element at the rear. Dequeue removes an element from the front.

**Q3. Why is&#x20;**`shift()`**&#x20;inefficient for implementing a queue?**

Because removing the first array element requires reindexing the remaining elements. Its time complexity is O(n).

**Q4. What is queue underflow?**

Trying to remove an element from an empty queue.

**Q5. What is the difference between front and rear?**

- Front points to the next element to be removed.
- Rear points to the most recently inserted element.

**Q6. Can a queue contain duplicate values?**

Yes. A normal queue allows duplicates.

```
[10, 20, 10, 30]
```

This is a valid queue.

## **Knowledge check with answers**

1. Insert `5`, `10`, `15`. What does the first dequeue return?

   Answer: `5`.
2. What is the queue after enqueue 1, enqueue 2, dequeue, enqueue 3?

   Answer: `[2, 3]`.
3. What is the time complexity of `shift()`?

   Answer: O(n).
4. Does `peek()` remove an element?

   Answer: No.
5. Which principle does a queue follow?

   Answer: FIFO.

## **Queue Part 2: Efficient Queue Using a Front Pointer**

In Part 1, we used `push()` and `shift()`.

The problem is `shift()`.

When you remove the first element, JavaScript moves the remaining elements forward to fill the empty position. This takes O(n) time.

We will remove this inefficiency.

### **The front pointer approach**

Instead of physically removing an element, we will maintain an index called `frontIndex`.

- `frontIndex` points to the next element to remove.
- `enqueue()` adds an element to the end.
- `dequeue()` reads the front element and increments `frontIndex`.
- No shifting happens.

### **Implementation in JavaScript**

```

class Queue {
    constructor() {
        this.items = [];
        this.frontIndex = 0;
    }

    enqueue(value) {
        this.items.push(value);
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const value = this.items[this.frontIndex];
        this.frontIndex++;

        return value;
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items[this.frontIndex];
    }

    isEmpty() {
        return this.frontIndex >= this.items.length;
    }

    size() {
        return this.items.length - this.frontIndex;
    }
}

```

### **Dry run**

Let's execute these operations:

```
const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

queue.dequeue();
queue.enqueue(40);

console.log(queue.peek());
console.log(queue.size());
```

Initially, the queue is empty.

| Operation   | Internal array   | frontIndex | Queue contents |
| ----------- | ---------------- | ---------- | -------------- |
| enqueue(10) | [10]             | 0          | [10]           |
| enqueue(20) | [10, 20]         | 0          | [10, 20]       |
| enqueue(30) | [10, 20, 30]     | 0          | [10, 20, 30]   |
| dequeue()   | [10, 20, 30]     | 1          | [20, 30]       |
| enqueue(40) | [10, 20, 30, 40] | 1          | [20, 30, 40]   |

Notice something important.

The internal array still contains `10`. We did not physically delete it. We moved the front pointer from index 0 to index 1.

Therefore:

- `peek()` returns `20`.
- `size()` returns `4 - 1 = 3`.
- The logical queue contains `[20, 30, 40]`.

### **Time and space complexity**

| Operation | Time complexity |
| --------- | --------------- |
| enqueue   | O(1) amortized  |
| dequeue   | O(1)            |
| peek      | O(1)            |
| isEmpty   | O(1)            |
| size      | O(1)            |

Space complexity: O(n).

There is one limitation. Removed elements remain in the internal array. If you keep adding and removing elements, the array keeps growing even when the logical queue is small.

We need a better solution for long-running queues.

### **Interview questions**

1. Why is `dequeue()` O(1) in this implementation?
2. Why does the internal array still contain removed elements?
3. What does `frontIndex` represent?
4. If the internal array is `[10, 20, 30, 40]` and `frontIndex = 2`, what are the queue contents?
5. What is the limitation of this implementation?

**Answers**

1. It reads one array element and increments an index. No shifting occurs.
2. We only move the pointer. We do not physically delete elements.
3. It identifies the index of the next element to remove.
4. `[30, 40]`.
5. Consumed elements remain in memory, so the backing array keeps growing.

### **Circular Queue**

A circular queue solves the unused-space problem by reusing positions in the array.

We will implement it using `front`, `rear`, and `size`, with a fixed capacity. We will also dry-run wraparound operations and handle full and empty conditions.

## **Queue Part 3: Circular Queue**

A circular queue is an improved queue implementation. It reuses empty positions in a fixed-size array.

### **1. Why do we need a circular queue?**

Consider an array with a capacity of 5.

Initially:

```
Index:  0   1   2   3   4
       [10][20][30][40][50]
```

Suppose we dequeue three elements.

The logical queue becomes:

```
[40, 50]
```

But the first three array positions are empty.

If we use a normal front-pointer queue, new elements go to the end. Once the rear reaches index 4, the queue appears full, even though the first three positions are unused.

A circular queue solves this by allowing the rear pointer to return to index 0.

**Circular movement**

When the rear reaches the last index, it returns to the beginning if space is available.

### **How does circular movement work?**

The key formula is:

nextIndex = (currentIndex+1) mod capacity

Suppose capacity is 5.

| Current index | Calculation | Next index |
| ------------- | ----------- | ---------- |
| 0             | (0 + 1) % 5 | 1          |
| 1             | (1 + 1) % 5 | 2          |
| 2             | (2 + 1) % 5 | 3          |
| 3             | (3 + 1) % 5 | 4          |
| 4             | (4 + 1) % 5 | 0          |

The modulo operator `%` brings the index back to zero.

### **Circular queue implementation**

We will use four properties:

- `items`: stores elements.
- `front`: index of the first element.
- `rear`: index where the next element will be inserted.
- `size`: number of elements currently stored.

We will also use `capacity` to define the maximum number of elements.

```

class CircularQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.items = new Array(capacity);

        this.front = 0;
        this.rear = 0;
        this.size = 0;
    }

    enqueue(value) {
        if (this.isFull()) {
            return false;
        }

        this.items[this.rear] = value;

        this.rear = (this.rear + 1) % this.capacity;
        this.size++;

        return true;
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const value = this.items[this.front];

        this.items[this.front] = undefined;

        this.front = (this.front + 1) % this.capacity;
        this.size--;

        return value;
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items[this.front];
    }

    isEmpty() {
        return this.size === 0;
    }

    isFull() {
        return this.size === this.capacity;
    }

    getSize() {
        return this.size;
    }
}

```

### **Understand each operation**

**Enqueue**

```
this.items[this.rear] = value;
this.rear = (this.rear + 1) % this.capacity;
this.size++;
```

1. Check whether the queue is full.
2. Insert the value at the rear position.
3. Move rear to the next circular position.
4. Increase size.

**Dequeue**

```
const value = this.items[this.front];

this.items[this.front] = undefined;

this.front = (this.front + 1) % this.capacity;
this.size--;

return value;
```

1. Check whether the queue is empty.
2. Read the front element.
3. Clear its array position.
4. Move front to the next circular position.
5. Decrease size.
6. Return the removed value.

**Why do we use&#x20;**`size`**?**

We need to distinguish between a full queue and an empty queue.

Both `front` and `rear` can point to the same index in either situation.

The `size` variable makes the distinction simple:

- `size === 0`: empty.
- `size === capacity`: full.

### **Complete dry run**

Let's create a circular queue with capacity 5.

```
const queue = new CircularQueue(5);

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);
queue.enqueue(50);

queue.dequeue();
queue.dequeue();

queue.enqueue(60);
queue.enqueue(70);
```

Initial state:

| Property | Value |
| -------- | ----- |
| front    | 0     |
| rear     | 0     |
| size     | 0     |

After inserting five elements:

Array after five insertions

**10**

0

**20**

1

**30**

2

**40**

3

**50**

4

front = 0, rear = 0, size = 5. Queue is full.

Now dequeue twice.

- First dequeue removes `10`.
- Second dequeue removes `20`.
- `front` moves from 0 to 2.
- `size` becomes 3.

The array now looks like this:

**Empty**

0

**Empty**

1

**30**

2

**40**

3

**50**

4

Now enqueue `60`.

- Insert at index 0? No.
- Current rear is 0 because it wrapped around after the fifth insertion.
- Insert `60` at index 0.
- Rear moves to 1.

Enqueue `70`.

- Insert at index 1.
- Rear moves to 2.

Final array:

**60**

0

**70**

1

**30**

2

**40**

3

**50**

4

Logical queue: 30 → 40 → 50 → 60 → 70

The queue reused the empty positions without shifting elements.

### **Time and space complexity**

| Operation | Complexity |
| --------- | ---------- |
| enqueue   | O(1)       |
| dequeue   | O(1)       |
| peek      | O(1)       |
| isEmpty   | O(1)       |
| isFull    | O(1)       |

Space complexity: O(capacity).

The array has a fixed capacity. It does not grow automatically.

### **Important interview questions**

1. Why do we use modulo in a circular queue?
2. What happens when `rear` reaches the last index?
3. How do we identify a full circular queue?
4. How do we identify an empty circular queue?
5. Why do we maintain a separate `size` variable?
6. What happens when you enqueue into a full queue?
7. What happens when you dequeue from an empty queue?
8. How does a circular queue improve on the front-pointer queue?

**Key distinction:** A circular queue reuses array positions. A normal front-pointer queue leaves removed positions unused unless you implement additional cleanup.

### **Check your understanding**

**1. A circular queue has capacity 5 and rear = 4. What is the next rear index after insertion?**

4

5

0

1

**2. Capacity is 4 and size is 4. What happens when you enqueue another element?**

It overwrites the front

It returns false because the queue is full

It increases capacity

It shifts all elements

**3. front = 2, rear = 2, size = 0. Is the queue empty or full?**

Empty

Full

**4. What is the time complexity of dequeue in this circular queue?**

O(n)

O(log n)

O(1)

O(n²)

## **Circular Queue Quiz Answers**

1\. **Next rear index: 0**

Formula:

(4+1) mod 5=0

The rear wraps around to index 0.

2\. **Enqueue returns&#x20;**`false`**&#x20;because the queue is full.**

When `size === capacity`, the queue rejects another insertion.

3\. **The queue is empty.**

`size = 0` means empty. Equal `front` and `rear` values alone do not determine whether a queue is full or empty.

4\. **Time complexity: O(1).**

Dequeue reads one element, advances the front pointer and decreases the size. It does not shift elements.

## **Queue Part 4: Queue Using a Linked List**

So far, we implemented queues using arrays.

Now let's implement one using a linked list.

### **Why use a linked list?**

A normal array-based queue using `shift()` has an O(n) dequeue operation.

A front-pointer array queue has O(1) dequeue, but it retains removed elements.

A circular queue solves the space-reuse problem, but it has a fixed capacity.

A linked-list queue offers:

- O(1) enqueue.
- O(1) dequeue.
- Dynamic size.
- No shifting of elements.
- No fixed capacity.

### **Understand the structure**

Each node contains two things:

1. `data`: the stored value.
2. `next`: reference to the next node.

A queue maintains two pointers:

- `front`: points to the first node.
- `rear`: points to the last node.

Example:

Front

Rear

Front points to 10, rear points to 30. The last node points to null.

The first element is removed from the front. New elements are inserted at the rear.

### **Complete JavaScript implementation**

First, create the Node class.

```

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

```

Now create the Queue class.

```

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.size = 0;
    }

    // Insert an element at the rear
    enqueue(value) {
        const newNode = new Node(value);

        if (this.isEmpty()) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }

        this.size++;
    }

    // Remove an element from the front
    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const removedValue = this.front.data;

        this.front = this.front.next;

        if (this.front === null) {
            this.rear = null;
        }

        this.size--;

        return removedValue;
    }

    // Read the first element
    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.front.data;
    }

    isEmpty() {
        return this.front === null;
    }

    getSize() {
        return this.size;
    }

    display() {
        let current = this.front;
        const result = [];

        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }

        return result;
    }
}

```

### **Understand enqueue() step by step**

Suppose the queue contains:

```
10 → 20 → 30 → null
```

We want to insert `40`.

```
const newNode = new Node(40);
```

This creates:

```
40 → null
```

Next:

```
this.rear.next = newNode;
```

The current rear is node `30`.

We connect its `next` to the new node.

```
10 → 20 → 30 → 40 → null
```

Finally:

```
this.rear = newNode;
```

The rear pointer now points to node `40`.

The entire insertion takes O(1) time.

### **Understand dequeue() step by step**

Suppose:

```
10 → 20 → 30 → null
```

We want to remove `10`.

First:

```
const removedValue = this.front.data;
```

We save `10`.

Next:

```
this.front = this.front.next;
```

The front pointer moves to node `20`.

Now:

```
20 → 30 → null
```

We return the removed value, `10`.

The operation takes O(1) time.

### **Important edge case: Removing the last element**

Suppose the queue contains only one node:

```
front
  |
  v
  10 → null
  ^
  |
rear
```

We execute:

```
this.front = this.front.next;
```

Now `front` becomes `null`.

But `rear` still points to the old node unless we update it.

Therefore, we must execute:

```
if (this.front === null) {
    this.rear = null;
}
```

After this:

```
front = null
rear  = null
```

The queue is completely empty.

This is one of the most common linked-list queue interview mistakes.

### **Complete dry run**

```
const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.display());

queue.dequeue();

console.log(queue.display());

queue.enqueue(40);

console.log(queue.display());

console.log(queue.peek());
console.log(queue.getSize());
```

| Operation   | Queue        | Front | Rear |
| ----------- | ------------ | ----- | ---- |
| Initial     | Empty        | null  | null |
| enqueue(10) | 10           | 10    | 10   |
| enqueue(20) | 10 → 20      | 10    | 20   |
| enqueue(30) | 10 → 20 → 30 | 10    | 30   |
| dequeue()   | 20 → 30      | 20    | 30   |
| enqueue(40) | 20 → 30 → 40 | 20    | 40   |

Output:

```
[10, 20, 30]
[20, 30]
[20, 30, 40]
20
3
```

### **Time and space complexity**

| Operation | Time |
| --------- | ---- |
| enqueue   | O(1) |
| dequeue   | O(1) |
| peek      | O(1) |
| isEmpty   | O(1) |
| getSize   | O(1) |
| display   | O(n) |

Space complexity: O(n), because each element requires one node.

### **Array queue vs linked-list queue**

| Feature               | Circular array queue   | Linked-list queue                                    |
| --------------------- | ---------------------- | ---------------------------------------------------- |
| Enqueue               | O(1)                   | O(1)                                                 |
| Dequeue               | O(1)                   | O(1)                                                 |
| Capacity              | Fixed                  | Dynamic                                              |
| Memory allocation     | Preallocated array     | New node per element                                 |
| Extra pointer storage | No                     | Yes                                                  |
| Memory reuse          | Reuses array positions | Removed nodes become eligible for garbage collection |

### **Interview questions**

## **Queue Using a Linked List: All Answers**

1\. **Why do we maintain both&#x20;**`front`**&#x20;and&#x20;**`rear`**?**

- `front` identifies the first node, which we remove during dequeue.
- `rear` identifies the last node, where we insert during enqueue.
- Both pointers allow O(1) insertion and deletion.

2\. **Why is enqueue O(1)?**

We directly connect the new node using `rear.next` and update `rear`. We do not traverse the list.

3\. **Why is dequeue O(1)?**

We move `front` to `front.next`. No traversal or shifting is required.

4\. **What happens to rear when the last element is removed?**

We set `rear = null` because the queue becomes empty. `front` also becomes `null`.

5\. **What happens when we insert into an empty queue?**

Both `front` and `rear` point to the newly created node.

6\. **What is the purpose of size?**

It tracks the number of elements. We increment it during enqueue and decrement it during dequeue.

7\. **Why is display O(n)?**

We visit every node from `front` until we reach `null`.

8\. **What is the main disadvantage compared with a circular array queue?**

- Each element requires a separate node.
- Each node stores an additional `next` reference.
- Dynamic memory allocation adds overhead.
- A circular array often has better memory locality.


### **Knowledge-check**

**1. Which pointer moves during dequeue?**

rear

front

Both


**2. What must happen when the only node is removed?**

rear becomes null

rear moves to index 0

size increases


**3. What is the time complexity of enqueue?**

O(n)

O(log n)

O(1)


**4. Why is display O(n)?**

It creates a new node

It visits every node

It moves the rear pointer

### **Knowledge-check answers**

1\. **Which pointer moves during dequeue?**

`front` moves to the next node.

2\. **What must happen when the only node is removed?**

`rear` becomes `null`. Both pointers must be `null`.

3\. **What is the time complexity of enqueue?**

O(1).

4\. **Why is display O(n)?**

Because it visits every node.

All 12 questions answered

### **Important code concept to remember**

```
this.front = this.front.next;

if (this.front === null) {
    this.rear = null;
}
```

This handles the single-element deletion case. Remember this pointer update during linked-list queue interviews.

## **Queue Part 5: Deque (Double-Ended Queue)**

So far, our queues followed FIFO.

- Insert at the rear.
- Remove from the front.

A deque gives you more flexibility. You can insert and remove elements from both ends.

### **1. What is a deque?**

Deque stands for Double-Ended Queue.

It supports four main operations:

1. Insert at front.
2. Insert at rear.
3. Delete from front.
4. Delete from rear.

## **Double-Ended Queue**

Front

10

20

30

Rear

Insert / Delete

Front ↔

Insert / Delete

↔ Rear

### **2. Deque operations**

| Operation            | Meaning              |
| -------------------- | -------------------- |
| `insertFront(value)` | Add element at front |
| `insertRear(value)`  | Add element at rear  |
| `deleteFront()`      | Remove front element |
| `deleteRear()`       | Remove rear element  |
| `getFront()`         | Read front element   |
| `getRear()`          | Read rear element    |
| `isEmpty()`          | Check whether empty  |

### **3. Types of deque**

There are two restricted deque variations.

**Input-restricted deque**

- Insertion is allowed at only one end.
- Deletion is allowed at both ends.

**Output-restricted deque**

- Insertion is allowed at both ends.
- Deletion is allowed at only one end.

These variations appear in data structure theory and multiple-choice questions.

### **4. Implement deque using a circular array**

We will use a circular array because it supports O(1) operations at both ends.

The important formulas are:

Insert at front:

\\[ front=(front-1+capacity)\bmod capacity \\]

Insert at rear:

\\[ rear=(rear+1)\bmod capacity \\]

Delete at front:

\\[ front=(front+1)\bmod capacity \\]

Delete at rear:

\\[ rear=(rear-1+capacity)\bmod capacity \\]

We also maintain `size` to distinguish full and empty states.

```

class Deque {
    constructor(capacity) {
        this.capacity = capacity;
        this.items = new Array(capacity);

        this.front = 0;
        this.rear = 0;
        this.size = 0;
    }

    insertFront(value) {
        if (this.isFull()) return false;

        if (this.isEmpty()) {
            this.front = 0;
            this.rear = 0;
        } else {
            this.front =
                (this.front - 1 + this.capacity) % this.capacity;
        }

        this.items[this.front] = value;
        this.size++;

        return true;
    }

    insertRear(value) {
        if (this.isFull()) return false;

        if (this.isEmpty()) {
            this.front = 0;
            this.rear = 0;
        } else {
            this.rear =
                (this.rear + 1) % this.capacity;
        }

        this.items[this.rear] = value;
        this.size++;

        return true;
    }

    deleteFront() {
        if (this.isEmpty()) return null;

        const value = this.items[this.front];
        this.items[this.front] = undefined;

        if (this.size === 1) {
            this.front = 0;
            this.rear = 0;
        } else {
            this.front =
                (this.front + 1) % this.capacity;
        }

        this.size--;

        return value;
    }

    deleteRear() {
        if (this.isEmpty()) return null;

        const value = this.items[this.rear];
        this.items[this.rear] = undefined;

        if (this.size === 1) {
            this.front = 0;
            this.rear = 0;
        } else {
            this.rear =
                (this.rear - 1 + this.capacity) % this.capacity;
        }

        this.size--;

        return value;
    }

    getFront() {
        return this.isEmpty() ? null : this.items[this.front];
    }

    getRear() {
        return this.isEmpty() ? null : this.items[this.rear];
    }

    isEmpty() {
        return this.size === 0;
    }

    isFull() {
        return this.size === this.capacity;
    }
}

```

### **5. Dry run**

Let's execute these operations.

```
const deque = new Deque(5);

deque.insertRear(10);
deque.insertRear(20);
deque.insertFront(5);
deque.deleteRear();
deque.insertFront(1);
```

| Operation      | Logical deque |
| -------------- | ------------- |
| insertRear(10) | [10]          |
| insertRear(20) | [10, 20]      |
| insertFront(5) | [5, 10, 20]   |
| deleteRear()   | [5, 10]       |
| insertFront(1) | [1, 5, 10]    |

Final result:

```
Front → 1 → 5 → 10 ← Rear
```

All four insertion and deletion operations take O(1) time.

### **6. Where do we use deque?**

- Sliding window maximum and minimum problems.
- Palindrome checking.
- Scheduling algorithms.
- Maintaining elements from both ends efficiently.

One important interview problem is finding the maximum value in every window of size `k`. A deque solves it in O(n) time. We will study it during queue problem-solving.

## **Queue Part 6: Priority Queue**

### **What is a priority queue?**

A normal queue follows FIFO.

A priority queue removes elements according to their priority, not their insertion order.

Example: Hospital emergency department.

| Patient   | Priority |
| --------- | -------- |
| Patient A | 3        |
| Patient B | 1        |
| Patient C | 2        |

Assume a smaller number means higher priority.

Even though Patient A arrived first, Patient B gets served first because priority 1 is highest.

Removal order:

1. Patient B
2. Patient C
3. Patient A

If two elements have equal priority, FIFO order is often maintained by the implementation, but this depends on the design.

### **Priority queue vs normal queue**

| Feature        | Normal queue  | Priority queue             |
| -------------- | ------------- | -------------------------- |
| Removal order  | FIFO          | Highest or lowest priority |
| Insertion      | Rear          | Based on implementation    |
| Removal        | Front         | Highest-priority element   |
| Main principle | Arrival order | Priority                   |

### **What is a heap?**

A binary heap is a common way to implement a priority queue efficiently.

A heap is a complete binary tree that follows a heap property.

There are two main types.

**Min Heap**

The parent is smaller than or equal to its children.

```
        2
       / \
      5   8
     / \
    10  7
```

The smallest element is at the root.

**Max Heap**

The parent is greater than or equal to its children.

```
        90
       /  \
      70   60
     / \
    40  50
```

The largest element is at the root.

These examples show the heap property, not a requirement that sibling nodes be sorted.

### **Heap stored in an array**

A binary heap is commonly stored in an array.

For zero-based indexing:

For a node at index `i`:

Parent(i)=(i-1)/2

Left(i)=2i+1

Right(i)=2i+2

Example:

```
Array: [2, 5, 8, 10, 7]
```

Its tree representation:

```
        2
       / \
      5   8
     / \
    10  7
```

Index relationships:

| Index | Value | Parent index |
| ----- | ----- | ------------ |
| 0     | 2     | None         |
| 1     | 5     | 0            |
| 2     | 8     | 0            |
| 3     | 10    | 1            |
| 4     | 7     | 1            |

### **Priority queue complexity using a binary heap**

| Operation                | Complexity |
| ------------------------ | ---------- |
| Peek highest priority    | O(1)       |
| Insert                   | O(log n)   |
| Remove highest priority  | O(log n)   |
| Build heap from array    | O(n)       |
| Search arbitrary element | O(n)       |

Why is insertion O(log n)?

A newly inserted element starts at the bottom. It moves upward while it violates the heap property. The height of a complete binary tree is O(log n).

Why is removal O(log n)?

We remove the root, move the last element to the root, and move it down until the heap property is restored.

We will implement min heaps and max heaps in detail when we study heaps. For now, understand the relationship between priority queues and heaps.

### **Where do we use priority queues?**

- CPU scheduling.
- Network routing algorithms.
- Dijkstra's shortest-path algorithm.
- Event-driven simulations.
- Selecting the top K largest or smallest elements.

## **Queue interview questions**

1. What is a deque?
2. What is the difference between input-restricted and output-restricted deque?
3. Why is a circular array useful for implementing a deque?
4. What is a priority queue?
5. How does a priority queue differ from a FIFO queue?
6. What is a min heap?
7. What is a max heap?
8. Where is the highest-priority element stored in a min heap?
9. What is the time complexity of inserting into a binary heap?
10. What is the time complexity of removing the root from a binary heap?
11. Why is heap insertion O(log n)?
12. Can a priority queue contain duplicate priorities?

**Answers**

1. A double-ended queue allows insertion and deletion at both ends.
2. Input-restricted allows insertion at one end and deletion at both. Output-restricted allows insertion at both ends and deletion at one end.
3. It reuses empty array positions and supports efficient operations at both ends.
4. A queue that removes elements according to priority.
5. FIFO uses arrival order. A priority queue uses priority.
6. A complete binary tree where each parent is smaller than or equal to its children.
7. A complete binary tree where each parent is greater than or equal to its children.
8. At the root.
9. O(log n).
10. O(log n).
11. An inserted element moves upward through at most the height of the heap, which is O(log n).
12. Yes. Multiple elements can have the same priority.

## **Queue Part 7: Queue Coding Problems**

## **Problem 1: Generate Binary Numbers from 1 to N**

### **Problem statement**

Given an integer `N`, generate the binary representation of every number from `1` to `N`.

**Example**

Input:

```
N = 5;
```

Output:

```
["1", "10", "11", "100", "101"]
```

### **Understand the binary numbers**

| Decimal | Binary |
| ------- | ------ |
| 1       | 1      |
| 2       | 10     |
| 3       | 11     |
| 4       | 100    |
| 5       | 101    |
| 6       | 110    |
| 7       | 111    |
| 8       | 1000   |

The challenge is to generate these binary strings in order.

### **Brute-force approach**

Convert each decimal number individually using JavaScript's `toString(2)`.

```

function generateBinaryBruteForce(n) {
    const result = [];

    for (let i = 1; i <= n; i++) {
        result.push(i.toString(2));
    }

    return result;
}

console.log(generateBinaryBruteForce(5));

```

Output:

```
["1", "10", "11", "100", "101"]
```

This works, but it does not demonstrate how a queue generates the sequence.

### **Optimized approach using a queue**

Here is the important observation.

If we already have a binary number represented as a string, we can generate its next two children:

- Append `"0"`.
- Append `"1"`.

For example:

```
          1
        /   \
      10     11
     / \    / \
   100 101 110 111
```

This forms a binary tree.

We use BFS (Breadth-First Search) to visit its nodes level by level.

A queue is ideal because BFS follows FIFO.

**Algorithm**

1. Create an empty queue.
2. Insert `"1"`.
3. Remove the front element.
4. Add it to the result.
5. Generate two children by appending `"0"` and `"1"`.
6. Insert both children into the queue.
7. Repeat until we generate N numbers.

### **JavaScript implementation**

```

function generateBinary(n) {
    const queue = ["1"];
    const result = [];

    let front = 0;

    while (result.length < n) {
        const current = queue[front];
        front++;

        result.push(current);

        queue.push(current + "0");
        queue.push(current + "1");
    }

    return result;
}

console.log(generateBinary(5));

```

Output:

```
["1", "10", "11", "100", "101"]
```

We use a front index instead of `shift()` to avoid O(n) removal costs.

### **6. Dry run**

Input:

```
N = 5;
```

Initially:

```
Queue  = ["1"]
Result = []
```

| Step | Removed | Added to result       | Newly inserted |
| ---- | ------- | --------------------- | -------------- |
| 1    | 1       | [1]                   | 10, 11         |
| 2    | 10      | [1, 10]               | 100, 101       |
| 3    | 11      | [1, 10, 11]           | 110, 111       |
| 4    | 100     | [1, 10, 11, 100]      | 1000, 1001     |
| 5    | 101     | [1, 10, 11, 100, 101] | 1010, 1011     |

Final output:

```
["1", "10", "11", "100", "101"]
```

Notice that we generated numbers in the correct order without converting decimal numbers individually.

### **Complexity analysis**

Let N be the number of binary strings generated.

- We remove N elements from the queue.
- We generate two child strings for each element.
- Each generated string has at most O(log N) characters.

Therefore:

| Complexity      | Value      |
| --------------- | ---------- |
| Time            | O(N log N) |
| Auxiliary space | O(N log N) |
| Output space    | O(N log N) |

The strings themselves require O(log N) characters each. The queue and result together store O(N) strings.

### **Important interview questions**

**Q1. Why do we use a queue instead of a stack?**

Because we need to generate binary numbers level by level. A queue processes earlier-generated numbers first.

**Q2. Why do we append&#x20;**`"0"`**&#x20;and&#x20;**`"1"`**?**

Appending zero and one generates the two binary children of the current number.

**Q3. Why do we use strings instead of integers?**

Because we construct binary representations directly without repeatedly converting decimal values.

**Q4. What happens if N = 1?**

Output:

```
["1"]
```

**Q5. What is the time complexity?**

O(N log N), counting the cost of constructing and storing the strings.

## **Problem 2: Binary Tree Level Order Traversal (BFS)**

This is one of the most important queue applications in DSA interviews.

### **Problem statement**

Given the root of a binary tree, return its values level by level from left to right.

Example tree:

Root: 3. Children: 9 and 20. Children of 9: 15 and 7.

Input:

```
       3
      / \
     9   20
    / \
   15  7
```

Output:

```
[[3], [9, 20], [15, 7]]
```

### **Understand BFS**

BFS means Breadth-First Search.

It visits all nodes at the current level before moving to the next level.

For this tree:

```
Level 0:       3

Level 1:     9   20

Level 2:   15   7
```

Visit order:

```
3 → 9 → 20 → 15 → 7
```

### **Brute-force idea**

One possible approach is to calculate each node's depth and group nodes by depth.

However, this requires additional traversal or depth calculations.

We can solve the problem more directly using a queue.

### **Optimized BFS approach**

Algorithm:

1. Insert the root into the queue.
2. Find the number of nodes currently in the queue. This represents the current level's node count.
3. Remove exactly that many nodes.
4. Add their values to the current level.
5. Insert their left and right children.
6. Add the completed level to the result.
7. Repeat until the queue is empty.

### **JavaScript implementation**

```

function levelOrder(root) {
    if (root === null) {
        return [];
    }

    const queue = [root];
    const result = [];

    let front = 0;

    while (front < queue.length) {
        const levelSize = queue.length - front;
        const currentLevel = [];

        for (let i = 0; i < levelSize; i++) {
            const node = queue[front];
            front++;

            currentLevel.push(node.val);

            if (node.left !== null) {
                queue.push(node.left);
            }

            if (node.right !== null) {
                queue.push(node.right);
            }
        }

        result.push(currentLevel);
    }

    return result;
}

```

This code assumes each tree node has `val`, `left`, and `right` properties.

### **Dry run**

Initial queue:

```
[3]
```

First iteration:

- `levelSize = 1`
- Remove 3.
- Add 9 and 20.

```
Current level: [3]
Queue: [9, 20]
```

Second iteration:

- `levelSize = 2`
- Remove 9 and 20.
- Add 15 and 7 from node 9.

```
Current level: [9, 20]
Queue: [15, 7]
```

Third iteration:

- `levelSize = 2`
- Remove 15 and 7.
- Neither has children.

```
Current level: [15, 7]
Queue: []
```

Final result:

```
[[3], [9, 20], [15, 7]]
```

### **Why is&#x20;**`levelSize`**&#x20;important?**

This is the most important part of the implementation:

```
const levelSize = queue.length - front;
```

It records how many nodes belong to the current level.

Without this fixed value, newly inserted children might get processed during the same level.

We need to finish the current level before processing its children.

### **Complexity analysis**

Let N be the total number of nodes.

- Every node enters the queue once.
- Every node leaves the queue once.
- Each node's children are checked once.

Time complexity: O(N).

Auxiliary space: O(N) in the worst case for a wide tree.

Output space: O(N) for the returned level arrays.

## **Your practice tasks**

**1. For N = 4, what does generateBinary(4) return?**

[1, 10, 11, 100]

[1, 10, 100, 101]

[1, 11, 100, 110]



**2. For the tree below, what is its level order traversal? Root 1, children 2 and 3, node 2 has children 4 and 5.**

[1, 2, 3, 4, 5]

[1, 2, 4, 5, 3]

[4, 5, 2, 3, 1]



**3. Why do we store levelSize before processing a level?**

To sort the nodes

To process only the nodes belonging to the current level

To remove duplicate nodes

## **Queue Coding Problems: Practice Answers**

### **1. For N = 4, what does&#x20;**`generateBinary(4)`**&#x20;return?**

**Correct answer:&#x20;**`[1, 10, 11, 100]`

Dry run:

| Step | Removed | Result           |
| ---- | ------- | ---------------- |
| 1    | 1       | [1]              |
| 2    | 10      | [1, 10]          |
| 3    | 11      | [1, 10, 11]      |
| 4    | 100     | [1, 10, 11, 100] |

### **2. What is the level order traversal?**

Given:

```
       1
      / \
     2   3
    / \
   4   5
```

**Correct answer:&#x20;**`[1, 2, 3, 4, 5]`

BFS visits nodes level by level:

- Level 0: `[1]`
- Level 1: `[2, 3]`
- Level 2: `[4, 5]`

### **3. Why do we store&#x20;**`levelSize`**&#x20;before processing a level?**

**Correct answer: To process only the nodes belonging to the current level.**

Example:

```
const levelSize = queue.length - front;
```

This stores the number of nodes waiting at the beginning of the current level.

Children added during processing belong to the next level. They must not be processed in the current iteration.

## **Queue Part 8: Sliding Window Maximum Using a Deque**

### **Problem statement**

You are given an array and an integer `k`.

Find the maximum element in every contiguous subarray (window) of size `k`.

**Example**

```
const nums = [1, 3, -1, -3, 5, 3, 6, 7];
const k = 3;
```

Output:

```
[3, 3, 5, 5, 6, 7]
```

### **Understand the sliding window**

A window is a group of consecutive elements.

For `k = 3`, our windows are:

Window 1

1

**3**

-1

-3

5

3

6

7

Maximum = 3

Window 2

1

**3**

-1

-3

5

3

6

7

Maximum = 3

Window 3

1

3

-1

-3

**5**

3

6

7

Maximum = 5

Each new window moves one position to the right.

The complete window sequence:

| Window | Elements    | Maximum |
| ------ | ----------- | ------- |
| 1      | [1, 3, -1]  | 3       |
| 2      | [3, -1, -3] | 3       |
| 3      | [-1, -3, 5] | 5       |
| 4      | [-3, 5, 3]  | 5       |
| 5      | [5, 3, 6]   | 6       |
| 6      | [3, 6, 7]   | 7       |

Final answer: `[3, 3, 5, 5, 6, 7]`

### **Brute-force approach**

For every window:

1. Start at index `i`.
2. Examine the next `k` elements.
3. Find the maximum.
4. Move the window one position forward.
5. Repeat.

JavaScript implementation:

```

function maxSlidingWindowBrute(nums, k) {
    const result = [];

    for (let i = 0; i <= nums.length - k; i++) {
        let maximum = nums[i];

        for (let j = i; j < i + k; j++) {
            if (nums[j] > maximum) {
                maximum = nums[j];
            }
        }

        result.push(maximum);
    }

    return result;
}

console.log(
    maxSlidingWindowBrute([1, 3, -1, -3, 5, 3, 6, 7], 3)
);

```

Output:

```
[3, 3, 5, 5, 6, 7]
```

**Complexity**

- Number of windows: N - K + 1.
- Elements checked per window: K.
- Time: O((N - K + 1) × K), which is O(NK).
- Auxiliary space: O(1), excluding the output.

This becomes inefficient when the array is large.

### **Optimized approach using a deque**

We need to avoid repeatedly checking all elements in every window.

Here is the key observation:

Suppose we have these values:

```
[3, 5, 6]
```

If `6` is inside the current window, do we need to keep `3` and `5` as possible maximums?

No.

- 6 is larger than 5.
- 6 is larger than 3.
- 6 is also newer than both.
- Therefore, 6 will remain in the window at least as long as those earlier elements.

So, 3 and 5 are no longer useful as maximum candidates.

This gives us the main rule:

**Remove smaller elements from the rear whenever a larger element arrives.**

We maintain a monotonic decreasing deque of array indices.

### **What is a monotonic decreasing deque?**

A deque is monotonic decreasing when its values remain in decreasing order from front to rear.

Example:

```
Front → 9 → 7 → 4 → 2 ← Rear
```

The largest value is always at the front.

We store indices instead of values because we need to know when an element leaves the current window.

Three important rules:

1. Remove indices from the front if they are outside the current window.
2. Remove indices from the rear while their values are smaller than or equal to the current value.
3. Add the current index at the rear.

Once the first complete window is formed, the front index identifies its maximum.

### **Optimized JavaScript implementation**

```

function maxSlidingWindow(nums, k) {
    const deque = [];
    const result = [];

    let front = 0;

    for (let i = 0; i < nums.length; i++) {

        // Rule 1: Remove indices outside the window
        while (
            front < deque.length &&
            deque[front] <= i - k
        ) {
            front++;
        }

        // Rule 2: Remove smaller or equal values
        while (
            deque.length > front &&
            nums[deque[deque.length - 1]] <= nums[i]
        ) {
            deque.pop();
        }

        // Rule 3: Add current index
        deque.push(i);

        // Record maximum once the first window is complete
        if (i >= k - 1) {
            result.push(nums[deque[front]]);
        }
    }

    return result;
}

console.log(
    maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)
);

```

Output:

```
[3, 3, 5, 5, 6, 7]
```

We use an array with a `front` pointer to avoid the O(n) cost of JavaScript's `shift()`.

### **Understand the three rules**

**Rule 1: Remove expired indices**

```
while (front < deque.length && deque[front] <= i - k) {
    front++;
}
```

The current window starts at:

\\[ i-k+1 \\]

Any index smaller than this is outside the window.

Therefore, we remove it from the front.

**Rule 2: Remove smaller values**

```
while (
    deque.length > front &&
    nums[deque[deque.length - 1]] <= nums[i]
) {
    deque.pop();
}
```

We compare the current value with the value at the rear index.

If the rear value is smaller than or equal to the current value, remove it.

Why?

The current value is larger or equal and appears later. The earlier value will never become the maximum while the current value remains in the window.

**Rule 3: Insert the current index**

```
deque.push(i);
```

Now the deque contains the useful candidates for the current and future windows.

**Record the maximum**

```
if (i >= k - 1) {
    result.push(nums[deque[front]]);
}
```

The first complete window ends at index `k - 1`.

After this point, the front of the deque gives us the maximum for each window.

### **Complete dry run**

Input:

```
nums = [1, 3, -1, -3, 5, 3, 6, 7];
k = 3;
```

We store indices in the deque.

| i | nums[i] | Action                     | Deque values | Maximum   |
| - | ------- | -------------------------- | ------------ | --------- |
| 0 | 1       | Insert index 0             | [1]          | Not ready |
| 1 | 3       | Remove 1, insert 3         | [3]          | Not ready |
| 2 | -1      | Insert -1                  | [3, -1]      | 3         |
| 3 | -3      | Insert -3                  | [3, -1, -3]  | 3         |
| 4 | 5       | Remove -3, -1, 3. Insert 5 | [5]          | 5         |
| 5 | 3       | Insert 3                   | [5, 3]       | 5         |
| 6 | 6       | Remove 3, 5. Insert 6      | [6]          | 6         |
| 7 | 7       | Remove 6. Insert 7         | [7]          | 7         |

Final output

```
[3, 3, 5, 5, 6, 7]
```

Let's understand the important transitions.

**At index 4, value = 5**

Before insertion:

```
Deque values: [3, -1, -3]
```

Compare 5 with the rear:

- 5 is greater than -3. Remove -3.
- 5 is greater than -1. Remove -1.
- 5 is greater than 3. Remove 3.

Insert 5.

```
Deque values: [5]
```

Now 5 is the maximum.

**At index 6, value = 6**

Before insertion:

```
Deque values: [5, 3]
```

Remove both because 6 is greater.

Insert 6.

```
Deque values: [6]
```

The maximum is now 6.

### **Complexity analysis**

# **O(N)**

**Optimized time complexity**\
Each index enters the deque once and leaves it at most once.

Even though we use `while` loops inside the `for` loop, the total number of deque operations is O(N).

# **O(K)**

**Auxiliary space complexity**

At most K useful indices belong to the current window.

Comparison:

| Approach    | Time  | Auxiliary space |
| ----------- | ----- | --------------- |
| Brute force | O(NK) | O(1)            |
| Deque       | O(N)  | O(K)            |

### **Common interview follow-up questions**

**Q1. Why do we store indices instead of values?**

We need indices to identify elements outside the current window.

**Q2. Why do we remove smaller elements from the rear?**

A newer, larger element makes an older, smaller element useless as a future maximum candidate.

**Q3. Why is the deque decreasing?**

We remove smaller values whenever a larger value arrives. Therefore, values from front to rear remain decreasing.

**Q4. Why do we use&#x20;**`<=`**&#x20;instead of&#x20;**`<`**?**

When two values are equal, the newer index stays. It expires later than the older index.

**Q5. Why is the maximum always at the front?**

Because the deque maintains decreasing value order.

**Q6. Why is the optimized solution O(N), even with nested while loops?**

Each index is inserted once and removed at most once. The total operations across the entire algorithm are linear.

**Q7. What happens when K = 1?**

Every element is its own window.

Output equals the input array.

**Q8. What happens when K = N?**

There is only one window. The result contains the maximum of the entire array.

## **Practice questions**

**1. Input: [4, 2, 12, 3, 8], k = 2. What is the output?**

[4, 12, 12, 8]

[4, 2, 12, 8]

[4, 12, 3, 8]



**2. Why do we store indices in the deque?**

To sort the array

To identify expired elements

To count duplicates



**3. What is the optimized time complexity?**

O(N²)

O(NK)

O(N)

## **Sliding Window Maximum: Practice Answers**

### **1. Input:&#x20;**`[4, 2, 12, 3, 8]`**, K = 2**

Correct answer: [4, 12, 12, 8]

Dry run:

| Window  | Maximum |
| ------- | ------- |
| [4, 2]  | 4       |
| [2, 12] | 12      |
| [12, 3] | 12      |
| [3, 8]  | 8       |

Output:

```
[4, 12, 12, 8]
```

### **2. Why do we store indices in the deque?**

Correct answer: To identify expired elements.

An index tells us whether an element has moved outside the current window.

For example, if the current index is 5 and K = 3, the window starts at index 3.

Any index smaller than 3 is expired and must be removed.

### **3. What is the optimized time complexity?**

Correct answer: O(N)

Each index:

- Enters the deque once.
- Leaves the deque at most once.

Therefore, the total number of deque operations is O(N).

## **Queue Part 9: Breadth-First Search (BFS) in Graphs**

BFS is one of the most common graph traversal algorithms.

You already learned BFS with binary trees. Now we will extend the same concept to graphs.

### **What is a graph?**

A graph is a data structure made up of:

- Vertices (nodes): individual elements.
- Edges: connections between vertices.

Example:

Six vertices connected by edges. This example is an undirected graph.

Here:

- A, B, C, D, E, F are vertices.
- Lines connecting them are edges.

### **Types of graphs**

**Undirected graph**

Edges work in both directions.

If A connects to B, you can travel from A to B and B to A.

```
A ─── B
```

**Directed graph**

Edges have a direction.

```
A ───→ B
```

You can travel from A to B, but not necessarily from B to A.

**Weighted graph**

Each edge has a weight or cost.

```
A ──5── B
```

The weight might represent distance, time, or price.

**Unweighted graph**

Edges have no numerical weight.

### **How do we represent a graph in JavaScript?**

Two common methods are:

1. Adjacency matrix.
2. Adjacency list.

Let's understand both.

#### **A. Adjacency matrix**

A 2D array represents connections.

Suppose we have:

```
A ─── B
|     |
D ─── C
```

Connections:

- A connects to B and D.
- B connects to A and C.
- C connects to B and D.
- D connects to A and C.

Assign indices:

```
A = 0
B = 1
C = 2
D = 3
```

Adjacency matrix:

```
const graph = [
    [0, 1, 0, 1],
    [1, 0, 1, 0],
    [0, 1, 0, 1],
    [1, 0, 1, 0]
];
```

A value of `1` means an edge exists. A value of `0` means no edge exists.

For example:

```
graph[0][1] // 1, A connects to B
graph[0][2] // 0, A does not connect to C
```

#### **B. Adjacency list**

Each vertex stores a list of its neighboring vertices.

```
const graph = {
    A: ["B", "D"],
    B: ["A", "C"],
    C: ["B", "D"],
    D: ["A", "C"]
};
```

For example:

```
graph["A"]
```

Output:

```
["B", "D"]
```

This means A connects to B and D.

**Which representation should you use?**

| Feature         | Adjacency matrix | Adjacency list      |
| --------------- | ---------------- | ------------------- |
| Space           | O(V²)            | O(V + E)            |
| Check edge      | O(1)             | O(degree of vertex) |
| Find neighbors  | O(V)             | O(degree of vertex) |
| Best suited for | Dense graphs     | Sparse graphs       |

V = number of vertices.

E = number of edges.

For most coding interview graph problems, adjacency lists are common.

### **What is BFS?**

BFS stands for Breadth-First Search.

It explores a graph level by level, starting from a selected vertex.

It uses a queue because a queue follows FIFO.

Consider this graph:

```
        A
       / \
      B   C
     / \   \
    D   E   F
```

Starting vertex: A.

BFS visits:

```
A → B → C → D → E → F
```

The traversal happens in levels:

| Level | Vertices |
| ----- | -------- |
| 0     | A        |
| 1     | B, C     |
| 2     | D, E, F  |

### **Why do we need a visited set?**

This is extremely important.

Consider a graph with a cycle:

```
A ─── B
|     |
D ─── C
```

Suppose we start from A.

- A connects to B and D.
- B connects back to A.
- D also connects back to A.

Without tracking visited vertices, the algorithm might keep revisiting nodes.

We use a `Set` to remember which vertices we have already visited.

```
const visited = new Set();

visited.add("A");
```

Before visiting a neighbor, check:

```
if (!visited.has(neighbor)) {
    visited.add(neighbor);
}
```

Important: Mark a vertex visited when you enqueue it, not when you dequeue it. This prevents the same vertex from entering the queue multiple times.

### **BFS algorithm step by step**

1. Create an empty queue.
2. Create an empty visited set.
3. Add the starting vertex to both.
4. Remove the front vertex from the queue.
5. Process that vertex.
6. Visit all its unvisited neighbors.
7. Mark each neighbor visited and enqueue it.
8. Repeat until the queue is empty.

### **JavaScript implementation**

We will use an adjacency list.

```

function bfs(graph, start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    let front = 0;

    visited.add(start);

    while (front < queue.length) {
        const current = queue[front];
        front++;

        result.push(current);

        for (const neighbor of graph[current]) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }

    return result;
}

const graph = {
    A: ["B", "C"],
    B: ["A", "D", "E"],
    C: ["A", "F"],
    D: ["B"],
    E: ["B"],
    F: ["C"]
};

console.log(bfs(graph, "A"));

```

Output:

```
["A", "B", "C", "D", "E", "F"]
```

### **Complete dry run**

Starting vertex: A.

Initial state:

```
Queue:   [A]
Visited: {A}
Result:  []
```

**Step 1: Remove A**

A's neighbors are B and C.

Both are unvisited. Mark and enqueue them.

```
Queue:   [B, C]
Visited: {A, B, C}
Result:  [A]
```

**Step 2: Remove B**

B's neighbors are A, D and E.

- A is already visited.
- D is unvisited.
- E is unvisited.

```
Queue:   [C, D, E]
Visited: {A, B, C, D, E}
Result:  [A, B]
```

**Step 3: Remove C**

C's neighbors are A and F.

- A is already visited.
- F is unvisited.

```
Queue:   [D, E, F]
Visited: {A, B, C, D, E, F}
Result:  [A, B, C]
```

**Step 4: Remove D**

D connects to B. B is already visited.

```
Queue:   [E, F]
Result:  [A, B, C, D]
```

**Step 5: Remove E**

E connects to B. B is already visited.

```
Queue:   [F]
Result:  [A, B, C, D, E]
```

**Step 6: Remove F**

F connects to C. C is already visited.

```
Queue:   []
Result:  [A, B, C, D, E, F]
```

The queue is empty. BFS is complete.

### **Time and space complexity**

For an adjacency-list representation:

- Every vertex is visited at most once.
- Every edge is examined at most twice in an undirected graph.

Therefore:

O(V+E)

| Resource              | Complexity |
| --------------------- | ---------- |
| Time                  | O(V + E)   |
| Visited set           | O(V)       |
| Queue                 | O(V)       |
| Total auxiliary space | O(V)       |

For an adjacency matrix, BFS takes O(V²) time because we scan an entire row to find each vertex's neighbors.

## **Important application: Shortest path in an unweighted graph**

### **Problem statement**

Given an unweighted graph, a starting vertex and a destination vertex, find the shortest path between them.

Example:

```
        A
       / \
      B   C
     /     \
    D       E
     \     /
       F
```

Find the shortest path from A to F.

Possible paths:

- A → B → D → F = 3 edges.
- A → C → E → F = 3 edges.

Both are shortest paths.

BFS finds a shortest path in an unweighted graph because it explores vertices in increasing order of distance from the starting vertex.

### **BFS to find shortest distances**

We maintain a `distance` Map.

- Starting vertex has distance 0.
- Its unvisited neighbors have distance 1.
- Their unvisited neighbors have distance 2.
- Continue until all reachable vertices are processed.

```

function shortestDistances(graph, start) {
    const distance = new Map();
    const queue = [start];

    let front = 0;

    distance.set(start, 0);

    while (front < queue.length) {
        const current = queue[front];
        front++;

        for (const neighbor of graph[current]) {
            if (!distance.has(neighbor)) {
                distance.set(
                    neighbor,
                    distance.get(current) + 1
                );

                queue.push(neighbor);
            }
        }
    }

    return distance;
}

const graph = {
    A: ["B", "C"],
    B: ["A", "D"],
    C: ["A", "E"],
    D: ["B", "F"],
    E: ["C", "F"],
    F: ["D", "E"]
};

const distances = shortestDistances(graph, "A");

console.log([...distances]);
console.log(distances.get("F"));

```

Output:

```
[
    ["A", 0],
    ["B", 1],
    ["C", 1],
    ["D", 2],
    ["E", 2],
    ["F", 3]
]

3
```

The shortest distance from A to F is 3 edges.

### **Reconstruct the actual shortest path**

Sometimes the interviewer asks for the path, not just the distance.

For this, maintain a `parent` Map.

Whenever we first discover a vertex, record which vertex discovered it.

For example:

```
parent[B] = A
parent[D] = B
parent[F] = D
```

We can reconstruct the path by moving backwards from F:

```
F → D → B → A
```

Reverse it:

```
A → B → D → F
```

Implementation:

```

function shortestPath(graph, start, target) {
    const visited = new Set([start]);
    const parent = new Map();

    const queue = [start];
    let front = 0;

    while (front < queue.length) {
        const current = queue[front];
        front++;

        if (current === target) {
            break;
        }

        for (const neighbor of graph[current]) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                parent.set(neighbor, current);
                queue.push(neighbor);
            }
        }
    }

    if (!visited.has(target)) {
        return null;
    }

    const path = [];
    let current = target;

    while (current !== undefined) {
        path.push(current);
        current = parent.get(current);
    }

    path.reverse();

    return path;
}

```

Usage:

```
console.log(shortestPath(graph, "A", "F"));
```

Possible output:

```
["A", "B", "D", "F"]
```

There are two shortest paths in this example. BFS returns one based on the order of neighbors in the adjacency list.

**Complexity:** O(V + E) time and O(V) auxiliary space.

### **Important BFS limitation**

BFS finds shortest paths by number of edges in an unweighted graph.

It does not generally find the minimum total cost in a weighted graph.

For example:

```
A ──2── B ──2── D
 \              /
  └────10──────┘
```

- A → D directly costs 10.
- A → B → D costs 4.

BFS considers the direct route shorter because it uses fewer edges. But its total cost is higher.

For non-negative weighted graphs, Dijkstra's algorithm is a common solution.

## **Disconnected graphs**

Consider:

```
A ─── B ─── C

D ─── E
```

If BFS starts at A, it visits only:

```
A → B → C
```

It does not reach D or E.

This is because the graph has two disconnected components.

To traverse every vertex, run BFS from every unvisited vertex.

```

function bfsAll(graph) {
    const visited = new Set();
    const result = [];

    for (const vertex of Object.keys(graph)) {
        if (visited.has(vertex)) {
            continue;
        }

        const queue = [vertex];
        let front = 0;

        visited.add(vertex);

        while (front < queue.length) {
            const current = queue[front];
            front++;

            result.push(current);

            for (const neighbor of graph[current]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
    }

    return result;
}

```

This visits every connected component.

Time complexity remains O(V + E), assuming an adjacency list.

## **BFS interview questions and answers**

**Q1. Which data structure does BFS use?**

Queue. BFS follows FIFO.

**Q2. Which data structure does DFS commonly use?**

Stack, either explicitly or through recursion.

**Q3. Why do we need a visited set?**

To prevent revisiting vertices, especially when graphs contain cycles.

**Q4. When should we mark a vertex as visited?**

When inserting it into the queue. This prevents duplicate queue entries.

**Q5. What is BFS time complexity using an adjacency list?**

O(V + E).

**Q6. What is BFS time complexity using an adjacency matrix?**

O(V²).

**Q7. Does BFS find the shortest path?**

Yes, in an unweighted graph, measured by the number of edges.

**Q8. Does BFS find the minimum-cost path in a weighted graph?**

Not generally. Dijkstra's algorithm handles graphs with non-negative edge weights.

**Q9. What happens when a graph is disconnected?**

A BFS starting from one vertex visits only its connected component. Run BFS from each unvisited vertex to cover the entire graph.

**Q10. What is the difference between BFS and DFS?**

| BFS                                        | DFS                                                   |
| ------------------------------------------ | ----------------------------------------------------- |
| Explores level by level                    | Explores deeply before backtracking                   |
| Uses queue                                 | Uses stack or recursion                               |
| Finds shortest paths in unweighted graphs  | Does not guarantee shortest paths                     |
| Often requires more memory for wide graphs | Often requires memory proportional to traversal depth |

## **Practice questions**

**1. Which data structure does BFS use?**

Stack

Queue

Heap

Linked list


**2. Why do we mark a vertex visited when enqueueing it?**

To sort vertices

To prevent duplicate queue entries

To reduce graph edges


**3. What is BFS time complexity with an adjacency list?**

O(V²)

O(V + E)

O(log V)

O(E²)


**4. Which algorithm finds shortest paths in an unweighted graph?**

DFS

Binary Search

BFS

Selection Sort


**5. A graph has two disconnected components. What is needed to visit every vertex?**

Run BFS only once

Run BFS from each unvisited vertex

Remove all cycles

## **BFS practice answers**

1\. **Queue**\
BFS follows First In, First Out (FIFO).

2\. **To prevent duplicate queue entries**\
Mark a vertex visited when enqueueing it. This prevents another vertex from adding it again.

3\. **O(V + E)**\
With an adjacency list, BFS visits each vertex and examines each edge.

4\. **BFS**\
BFS finds the shortest path in an unweighted graph by exploring level by level.

5\. **Run BFS from each unvisited vertex**\
A disconnected graph has separate components. One BFS cannot reach all components.

## **Queue Part 10: Depth-First Search (DFS)**

BFS explores a graph level by level.

DFS explores one path as deeply as possible before backtracking.

DFS stands for Depth-First Search.

The main difference is the data structure:

- BFS uses a queue.
- DFS uses a stack or recursion.

### **Understand DFS with an example**

Consider this graph:

```
        A
       / \
      B   C
     / \   \
    D   E   F
```

Starting from A, one possible DFS traversal is:

```
A → B → D → E → C → F
```

How does it work?

1. Start at A.
2. Visit B.
3. Visit D.
4. D has no unvisited neighbors. Backtrack to B.
5. Visit E.
6. Backtrack to A.
7. Visit C.
8. Visit F.

The traversal order depends on the order of neighbors in the adjacency list.

### **DFS using recursion**

Recursion uses the JavaScript call stack.

```

function dfs(graph, start) {
    const visited = new Set();
    const result = [];

    function traverse(vertex) {
        visited.add(vertex);
        result.push(vertex);

        for (const neighbor of graph[vertex]) {
            if (!visited.has(neighbor)) {
                traverse(neighbor);
            }
        }
    }

    traverse(start);

    return result;
}

const graph = {
    A: ["B", "C"],
    B: ["A", "D", "E"],
    C: ["A", "F"],
    D: ["B"],
    E: ["B"],
    F: ["C"]
};

console.log(dfs(graph, "A"));

```

Output:

```
["A", "B", "D", "E", "C", "F"]
```

### **Dry run**

Initial state:

```
Visited: {}
Result:  []
```

Call `traverse("A")`:

- Mark A visited.
- Add A to result.
- First neighbor is B.

Call `traverse("B")`:

- Mark B visited.
- Add B to result.
- First unvisited neighbor is D.

Call `traverse("D")`:

- Mark D visited.
- Add D to result.
- D has no unvisited neighbors.
- Return to B.

Back at B:

- Next neighbor is E.
- E is unvisited.

Call `traverse("E")`:

- Mark E visited.
- Add E to result.
- E has no unvisited neighbors.
- Return to B, then A.

Back at A:

- Next neighbor is C.
- C is unvisited.

Call `traverse("C")`:

- Mark C visited.
- Add C to result.
- Its unvisited neighbor is F.

Call `traverse("F")`:

- Mark F visited.
- Add F to result.
- Return.

Final result:

```
["A", "B", "D", "E", "C", "F"]
```

### **How recursion uses the call stack**

This is important for understanding DFS.

During the traversal, function calls build up like this:

```
traverse(A)
    traverse(B)
        traverse(D)
```

When D finishes, its function call is removed.

Execution returns to B:

```
traverse(A)
    traverse(B)
        traverse(E)
```

When E finishes, execution returns to A.

This is called backtracking.

The call stack follows LIFO, Last In, First Out.

### **DFS using an explicit stack**

You can implement DFS without recursion by creating your own stack.

```

function dfsIterative(graph, start) {
    const visited = new Set();
    const stack = [start];
    const result = [];

    while (stack.length > 0) {
        const current = stack.pop();

        if (visited.has(current)) {
            continue;
        }

        visited.add(current);
        result.push(current);

        for (let i = graph[current].length - 1; i >= 0; i--) {
            const neighbor = graph[current][i];

            if (!visited.has(neighbor)) {
                stack.push(neighbor);
            }
        }
    }

    return result;
}

```

We push neighbors in reverse order so the first neighbor in the adjacency list is processed first.

For our example, the result is:

```
["A", "B", "D", "E", "C", "F"]
```

Notice an important difference:

- Recursive DFS marks a vertex visited when entering its function.
- This iterative version marks it visited when popping it from the stack.

For graphs with multiple paths to the same vertex, duplicate entries might temporarily enter the stack. The visited check prevents processing them more than once.

### **BFS vs DFS**

| Feature                  | BFS                   | DFS                    |
| ------------------------ | --------------------- | ---------------------- |
| Full form                | Breadth-First Search  | Depth-First Search     |
| Data structure           | Queue                 | Stack                  |
| Exploration              | Level by level        | Deep path first        |
| Shortest unweighted path | Yes                   | No guarantee           |
| Backtracking             | Not its main approach | Core part of traversal |
| Implementation           | Usually iterative     | Recursive or iterative |
| Time, adjacency list     | O(V + E)              | O(V + E)               |
| Auxiliary space          | O(V)                  | O(V)                   |

### **DFS applications**

DFS is useful for:

1. Detecting cycles in graphs.
2. Finding connected components.
3. Maze and path exploration.
4. Topological sorting in directed acyclic graphs.
5. Detecting paths between vertices.
6. Solving backtracking problems.
7. Exploring files and folders.

### **Important interview problem: Count connected components**

Problem:

Given an undirected graph, count how many disconnected groups exist.

Example:

```
A ─── B       D ─── E

      G ─── H
```

There are three connected components:

```
Component 1: A, B
Component 2: D, E
Component 3: G, H
```

Answer: `3`

Implementation:

```

function countComponents(graph) {
    const visited = new Set();
    let count = 0;

    function dfs(vertex) {
        visited.add(vertex);

        for (const neighbor of graph[vertex]) {
            if (!visited.has(neighbor)) {
                dfs(neighbor);
            }
        }
    }

    for (const vertex of Object.keys(graph)) {
        if (!visited.has(vertex)) {
            count++;
            dfs(vertex);
        }
    }

    return count;
}

const graph = {
    A: ["B"],
    B: ["A"],
    D: ["E"],
    E: ["D"],
    G: ["H"],
    H: ["G"]
};

console.log(countComponents(graph));

```

Output:

```
3
```

Why does this work?

- Start at A. DFS visits A and B. Count becomes 1.
- D is unvisited. DFS visits D and E. Count becomes 2.
- G is unvisited. DFS visits G and H. Count becomes 3.
- Every vertex is now visited.

Time complexity: O(V + E).

Auxiliary space: O(V) for the visited set and recursion stack.

### **Important warning about recursive DFS**

JavaScript has a limited call-stack size.

For a very deep graph, recursive DFS might throw:

```
RangeError: Maximum call stack size exceeded
```

For large graphs, iterative DFS with an explicit stack is often safer.

### **Interview questions**

**1. Why does DFS use a stack?**

DFS follows LIFO (Last In, First Out).

It explores the most recently discovered vertex first, allowing it to go deeper before returning to earlier vertices.

**2. What is backtracking?**

Backtracking means returning to an earlier point after exploring the current path.

Example:

```
A → B → D
```

If D has no unvisited neighbors, DFS returns to B and explores another path.

**3. Can DFS find a shortest path in an unweighted graph?**

DFS does not guarantee the shortest path.

BFS guarantees the shortest path in an unweighted graph because it explores vertices level by level.

**4. What happens if you remove the visited set?**

DFS might repeatedly visit the same vertices.

In graphs with cycles, this can cause infinite recursion or repeated processing.

**5. What is the time complexity of DFS using an adjacency list?**

O(V + E).

- V = number of vertices.
- E = number of edges.

Each vertex and edge is examined a bounded number of times.

**6. What is the difference between recursive and iterative DFS?**

- Recursive DFS uses JavaScript's call stack automatically.
- Iterative DFS uses an explicitly created stack.
- Both take O(V + E) time with an adjacency list.
- Iterative DFS avoids deep JavaScript recursion and its call-stack limit.

**7. How do you count connected components?**

1. Create an empty visited set.
2. Iterate through every vertex.
3. If a vertex is unvisited, increase the component count.
4. Run DFS or BFS from that vertex.
5. Continue until every vertex is visited.

Each new traversal identifies one connected component.

**8. Why might recursive DFS fail on a very deep graph?**

JavaScript has a limited call-stack size.

Too many nested recursive calls can produce:

```
RangeError: Maximum call stack size exceeded
```

Use iterative DFS with an explicit stack for very deep graphs.

## **Practice quiz**

**1. Which data structure does DFS use?**

Queue

Stack

Priority queue

Deque


**2. What is backtracking?**

Moving to the next array index

Returning to an earlier vertex after exploring a path

Sorting graph vertices


**3. Does DFS guarantee the shortest path in an unweighted graph?**

Yes

No


**4. What is DFS time complexity with an adjacency list?**

O(V + E)

O(V²)

O(log V)


**5. Why might recursive DFS fail on a very deep graph?**

Queue overflow

Call stack overflow

Array sorting failure

## **DFS practice quiz answers**

| Question                                 | Correct answer                 | Explanation                                         |
| ---------------------------------------- | ------------------------------ | --------------------------------------------------- |
| 1. Which data structure does DFS use?    | Stack                          | Follows LIFO ordering.                              |
| 2. What is backtracking?                 | Returning to an earlier vertex | Happens after exploring a path.                     |
| 3. Does DFS guarantee the shortest path? | No                             | BFS guarantees shortest paths in unweighted graphs. |
| 4. DFS complexity with adjacency list?   | O(V + E)                       | Visits vertices and examines edges.                 |
| 5. Why might recursive DFS fail?         | Call stack overflow            | Too many nested function calls.                     |

## **Queue Part 11: Cycle Detection in Graphs**

Cycle detection is a common graph interview topic.

A cycle exists when you can start at a vertex, follow edges, and return to the same vertex.

### **What is a cycle?**

Consider this undirected graph:

```
A ─── B
|     |
D ─── C
```

A possible cycle is:

```
A → B → C → D → A
```

Now consider:

```
A ─── B ─── C
```

There is no cycle. This graph is a straight path.

### **Detect a cycle in an undirected graph using DFS**

We use two things:

- `visited`: tracks vertices already explored.
- `parent`: tracks the vertex from which we reached the current vertex.

Why do we need the parent?

Consider:

```
A ─── B
```

Starting from A:

1. Visit A.
2. Move to B.
3. From B, we see A again.

Does this mean there is a cycle?

No. A is simply the parent of B.

So the rule is:

A visited neighbor indicates a cycle only when that neighbor is not the current vertex's parent.

### **JavaScript implementation**

```

function hasCycle(graph) {
    const visited = new Set();

    function dfs(current, parent) {
        visited.add(current);

        for (const neighbor of graph[current]) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor, current)) {
                    return true;
                }
            } else if (neighbor !== parent) {
                return true;
            }
        }

        return false;
    }

    for (const vertex of Object.keys(graph)) {
        if (!visited.has(vertex)) {
            if (dfs(vertex, null)) {
                return true;
            }
        }
    }

    return false;
}

```

Test 1, graph with a cycle:

```
const graph1 = {
    A: ["B", "D"],
    B: ["A", "C"],
    C: ["B", "D"],
    D: ["A", "C"]
};

console.log(hasCycle(graph1)); // true
```

Test 2, graph without a cycle:

```
const graph2 = {
    A: ["B"],
    B: ["A", "C"],
    C: ["B"]
};

console.log(hasCycle(graph2)); // false
```

### **Dry run**

For graph 1:

```
A ─── B
|     |
D ─── C
```

Start at A.

- Visit A. Parent is null.
- Move to B. Parent is A.
- Move to C. Parent is B.
- Move to D. Parent is C.
- D sees A. A is already visited.
- A is not D's parent, which is C.

Therefore, a cycle exists.

Return `true`.

### **Complexity**

| Measure               | Complexity      |
| --------------------- | --------------- |
| Time                  | O(V + E)        |
| Visited set           | O(V)            |
| Recursion stack       | O(V) worst case |
| Total auxiliary space | O(V)            |

This implementation assumes a simple undirected graph without parallel edges or self-loops.

### **Cycle detection in a directed graph**

Directed graphs need a different approach.

Consider:

```
A ──→ B
↑     |
|     ↓
D ←── C
```

There is a directed cycle:

```
A → B → C → D → A
```

For directed graphs, we use three states:

| State | Meaning                  |
| ----- | ------------------------ |
| 0     | Not visited              |
| 1     | Currently being explored |
| 2     | Completely explored      |

A cycle exists when DFS encounters a vertex in state 1.

This is called a back edge.

**JavaScript implementation**

```

function hasDirectedCycle(graph) {
    const state = {};

    function dfs(vertex) {
        state[vertex] = 1;

        for (const neighbor of graph[vertex]) {
            if (state[neighbor] === 1) {
                return true;
            }

            if (state[neighbor] !== 2) {
                if (dfs(neighbor)) {
                    return true;
                }
            }
        }

        state[vertex] = 2;
        return false;
    }

    for (const vertex of Object.keys(graph)) {
        if (!state[vertex]) {
            if (dfs(vertex)) {
                return true;
            }
        }
    }

    return false;
}

const graph = {
    A: ["B"],
    B: ["C"],
    C: ["D"],
    D: ["A"]
};

console.log(hasDirectedCycle(graph)); // true

```

Why do we need three states?

Suppose A points to B and C, and both point to D.

```
    A
   / \
  B   C
   \ /
    D
```

This graph has no cycle.

D might already be completely explored when DFS reaches it through another path. Encountering a completely explored vertex does not indicate a cycle.

Only encountering a vertex currently being explored indicates a cycle.

Time complexity: O(V + E).

Auxiliary space: O(V).

## **Queue Part 12: Topological Sorting**

### **What is topological sorting?**

Topological sorting arranges vertices of a directed graph in a linear order.

For every directed edge:

```
A → B
```

A must appear before B in the ordering.

Topological sorting is possible only for a Directed Acyclic Graph (DAG).

DAG means:

- Directed: edges have directions.
- Acyclic: no directed cycles.

### **Real-world example**

Suppose you are completing a software project.

Some tasks depend on other tasks.

```
Learn HTML → Learn CSS → Build a webpage
```

You must learn HTML before CSS, and CSS before building the webpage.

A valid topological ordering is:

```
HTML → CSS → Build webpage
```

Another example is course scheduling.

You must complete prerequisite courses before advanced courses.

### **Topological sorting using DFS**

We use a stack.

Steps:

1. Start DFS from an unvisited vertex.
2. Visit all its unvisited neighbors.
3. After exploring all neighbors, push the current vertex onto the stack.
4. Repeat for all unvisited vertices.
5. Reverse the finishing order by popping the stack.

Why push after visiting neighbors?

Because a vertex must appear before the vertices that depend on it in the final ordering.

**JavaScript implementation**

```

function topologicalSort(graph) {
    const visited = new Set();
    const stack = [];

    function dfs(vertex) {
        visited.add(vertex);

        for (const neighbor of graph[vertex]) {
            if (!visited.has(neighbor)) {
                dfs(neighbor);
            }
        }

        stack.push(vertex);
    }

    for (const vertex of Object.keys(graph)) {
        if (!visited.has(vertex)) {
            dfs(vertex);
        }
    }

    return stack.reverse();
}

const graph = {
    A: ["C"],
    B: ["C", "D"],
    C: ["E"],
    D: ["F"],
    E: ["F"],
    F: []
};

console.log(topologicalSort(graph));

```

One valid output:

```
["B", "D", "A", "C", "E", "F"]
```

There can be multiple valid topological orderings.

Important: This basic DFS implementation assumes the graph is a DAG. It does not detect cycles. A production or interview solution should detect cycles before returning an ordering.

### **Topological sorting using Kahn's algorithm**

There is another popular method. It uses a queue.

This connects directly to the queue topic.

First, understand indegree.

Indegree means the number of incoming edges to a vertex.

Example:

```
A ──→ C
B ──→ C
C ──→ D
```

| Vertex | Indegree |
| ------ | -------- |
| A      | 0        |
| B      | 0        |
| C      | 2        |
| D      | 1        |

Algorithm:

1. Calculate the indegree of every vertex.
2. Add all vertices with indegree 0 to a queue.
3. Remove one vertex and add it to the result.
4. Reduce the indegree of each neighbor by 1.
5. If a neighbor's indegree becomes 0, enqueue it.
6. Repeat until the queue is empty.
7. If the result contains fewer than V vertices, the graph has a cycle.

**JavaScript implementation**

```

function topologicalSortKahn(graph) {
    const indegree = {};

    for (const vertex of Object.keys(graph)) {
        indegree[vertex] = 0;
    }

    for (const vertex of Object.keys(graph)) {
        for (const neighbor of graph[vertex]) {
            indegree[neighbor]++;
        }
    }

    const queue = [];
    let front = 0;

    for (const vertex of Object.keys(graph)) {
        if (indegree[vertex] === 0) {
            queue.push(vertex);
        }
    }

    const result = [];

    while (front < queue.length) {
        const current = queue[front++];
        result.push(current);

        for (const neighbor of graph[current]) {
            indegree[neighbor]--;

            if (indegree[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }

    if (result.length !== Object.keys(graph).length) {
        return null; // Cycle exists
    }

    return result;
}

const graph = {
    A: ["C"],
    B: ["C", "D"],
    C: ["E"],
    D: ["F"],
    E: ["F"],
    F: []
};

console.log(topologicalSortKahn(graph));

```

One possible output:

```
["A", "B", "C", "D", "E", "F"]
```

### **DFS vs Kahn's algorithm**

| Feature         | DFS method                    | Kahn's method     |
| --------------- | ----------------------------- | ----------------- |
| Main structure  | Stack                         | Queue             |
| Main concept    | Finishing order               | Indegree          |
| Cycle detection | Requires extra state tracking | Result size check |
| Time            | O(V + E)                      | O(V + E)          |
| Auxiliary space | O(V)                          | O(V)              |

Both methods produce a valid topological ordering when the graph is a DAG.

## **Interview questions**

**1. What is a cycle in a graph?**

A cycle is a path that starts and ends at the same vertex by following graph edges.

Example:

```
A → B → C → A
```

**2. Why does undirected cycle detection need a parent variable?**

In an undirected graph, every edge works in both directions.

When DFS moves from A to B, B can see A as an already visited neighbor.

This is not a cycle. A is B's parent.

We ignore the parent edge. If B finds another visited neighbor that is not its parent, a cycle exists.

**3. How is cycle detection different for directed and undirected graphs?**

- Undirected graph: Track visited vertices and their parents.
- Directed graph: Track three states, unvisited, currently exploring, and completely explored.

In a directed graph, finding a vertex currently being explored indicates a cycle.

**4. What do the three DFS states mean in directed cycle detection?**

| State | Meaning                  |
| ----- | ------------------------ |
| 0     | Not visited              |
| 1     | Currently being explored |
| 2     | Completely explored      |

An edge to a state 1 vertex indicates a directed cycle.

**5. What is a DAG?**

DAG stands for Directed Acyclic Graph.

It is a directed graph without any directed cycles.

**6. What is topological sorting?**

Topological sorting arranges vertices in a linear order.

For every directed edge A → B, A must appear before B.

It is possible only for DAGs.

**7. Can an undirected graph have a topological ordering?**

Standard topological sorting applies to directed acyclic graphs, not undirected graphs.

An undirected edge does not specify which vertex must come first.

**8. What is indegree?**

Indegree is the number of incoming edges to a vertex.

Example:

```
A → C
B → C
```

C has indegree 2 because two edges enter C.

**9. What is Kahn's algorithm?**

Kahn's algorithm is a BFS-based method for topological sorting.

Steps:

1. Calculate the indegree of every vertex.
2. Add all zero-indegree vertices to a queue.
3. Remove a vertex and add it to the result.
4. Decrease the indegree of its neighbors.
5. Enqueue neighbors whose indegree becomes zero.
6. Repeat until the queue is empty.

**10. How does Kahn's algorithm detect a cycle?**

Compare the number of vertices in the result with the total number of vertices.

- If both are equal, no cycle exists.
- If fewer vertices are processed, a cycle exists.

## **Practice quiz**

**1. A graph contains A → B → C → A. What does it contain?**

A tree

A directed cycle

A disconnected component


**2. Why do we use a parent variable in undirected cycle detection?**

To count vertices

To ignore the edge back to the previous vertex

To calculate indegree


**3. What is a DAG?**

Directed Acyclic Graph

Double Array Graph

Directed Adjacent Grid


**4. Which data structure does Kahn's algorithm use?**

Stack

Queue

Heap


**5. In Kahn's algorithm, what does an indegree of zero mean?**

The vertex has no outgoing edges

The vertex has no incoming edges

The vertex is part of a cycle


**6. What does it mean if Kahn's algorithm processes fewer than V vertices?**

The graph is sorted

The graph contains a cycle

The graph has no edges

## **Practice quiz answers**

| No. | Correct answer                              | Explanation                                                                 |
| --- | ------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | A directed cycle                            | A → B → C → A returns to A.                                                 |
| 2   | Ignore the edge back to the previous vertex | The parent edge is not a cycle.                                             |
| 3   | Directed Acyclic Graph                      | A DAG has no directed cycles.                                               |
| 4   | Queue                                       | Kahn's algorithm processes zero-indegree vertices using FIFO.               |
| 5   | The vertex has no incoming edges            | Its indegree is zero.                                                       |
| 6   | The graph contains a cycle                  | Some vertices cannot be processed because their indegrees never reach zero. |

## **Queue Part 13: Graph Coding Problems**

## **Problem 1: Number of Islands**

### **Problem statement**

You are given a 2D grid containing:

- `"1"` means land.
- `"0"` means water.

An island is a group of connected land cells.

Cells connect horizontally or vertically. Diagonal connections do not count.

Return the total number of islands.

Example:

```
const grid = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
];
```

Grid visualization:

```
1  1  0  0  0
1  1  0  0  0
0  0  1  0  0
0  0  0  1  1
```

There are three separate islands.

**Expected output: 3**

### **How do we approach this?**

Think of every land cell as a graph vertex.

Connected land cells are connected graph vertices.

We need to count connected components.

The algorithm:

1. Traverse every cell in the grid.
2. If the cell is water, skip it.
3. If it is unvisited land, increase the island count.
4. Run BFS from that cell.
5. Mark all connected land cells as visited.
6. Continue scanning the grid.

Why run BFS?

Because BFS explores all land cells belonging to the same island.

### **Four directions**

For each cell, check its four neighbors:

```
        UP
         |
LEFT — CURRENT — RIGHT
         |
       DOWN
```

Direction offsets:

```
const directions = [
    [-1, 0], // Up
    [1, 0],  // Down
    [0, -1], // Left
    [0, 1]   // Right
];
```

If the current position is `(row, col)`, the neighbor position is:

```
newRow = row + direction[0];
newCol = col + direction[1];
```

Check whether the neighbor:

- Is inside the grid.
- Contains land.
- Has not already been visited.

### **BFS implementation**

We will use a separate visited matrix so the original grid stays unchanged.

```

function numIslands(grid) {
    const rows = grid.length;

    if (rows === 0) return 0;

    const cols = grid[0].length;

    const visited = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );

    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    let count = 0;

    function bfs(startRow, startCol) {
        const queue = [[startRow, startCol]];
        let front = 0;

        visited[startRow][startCol] = true;

        while (front < queue.length) {
            const [row, col] = queue[front];
            front++;

            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    grid[newRow][newCol] === "1" &&
                    !visited[newRow][newCol]
                ) {
                    visited[newRow][newCol] = true;

                    queue.push([newRow, newCol]);
                }
            }
        }
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (
                grid[r][c] === "1" &&
                !visited[r][c]
            ) {
                count++;
                bfs(r, c);
            }
        }
    }

    return count;
}

const grid = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
];

console.log(numIslands(grid)); // 3

```

### **Dry run**

Initially:

```
Count = 0
```

The outer loops scan the grid from left to right, top to bottom.

**First island**

At position `(0,0)`, we find land.

- Increase count to 1.
- Start BFS.
- BFS visits `(0,0)`, `(0,1)`, `(1,0)`, `(1,1)`.
- All connected land cells are now visited.

**Second island**

Continue scanning.

At position `(2,2)`, we find unvisited land.

- Increase count to 2.
- Start BFS.
- BFS visits only `(2,2)`.

**Third island**

At position `(3,3)`, we find unvisited land.

- Increase count to 3.
- Start BFS.
- BFS visits `(3,3)` and `(3,4)`.

Final result:

```
3
```

### **Complexity analysis**

Let:

- R = number of rows.
- C = number of columns.

| Measure               | Complexity          |
| --------------------- | ------------------- |
| Time                  | O(R × C)            |
| Visited matrix        | O(R × C)            |
| Queue                 | O(R × C) worst case |
| Total auxiliary space | O(R × C)            |

Why is time O(R × C)?

Every cell is examined during the grid traversal. Each land cell is marked visited and enqueued at most once.

### **Can we solve it using DFS?**

Yes. Instead of a queue, use recursion to explore connected land cells.

```

function numIslandsDFS(grid) {
    const rows = grid.length;

    if (rows === 0) return 0;

    const cols = grid[0].length;
    let count = 0;

    function dfs(r, c) {
        if (
            r < 0 || r >= rows ||
            c < 0 || c >= cols ||
            grid[r][c] !== "1"
        ) {
            return;
        }

        // Mark visited by changing land to water.
        grid[r][c] = "0";

        dfs(r - 1, c);
        dfs(r + 1, c);
        dfs(r, c - 1);
        dfs(r, c + 1);
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === "1") {
                count++;
                dfs(r, c);
            }
        }
    }

    return count;
}

```

This version modifies the original grid.

The BFS version used a separate visited matrix and preserved the input.

Both have O(R × C) time complexity. Recursive DFS has up to O(R × C) call-stack space in the worst case.

## **Problem 2: Rotten Oranges**

### **Problem statement**

You are given a grid containing:

- `0` = Empty cell.
- `1` = Fresh orange.
- `2` = Rotten orange.

Every minute, a rotten orange makes its adjacent fresh oranges rotten.

Only four directions count:

- Up.
- Down.
- Left.
- Right.

Return the minimum number of minutes required to rot all oranges.

If some fresh oranges can never become rotten, return `-1`.

### **Example**

```
const grid = [
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 1]
];
```

Initial grid:

```
2  1  1
1  1  0
0  1  1
```

Minute 0:

```
2  1  1
1  1  0
0  1  1
```

Minute 1:

```
2  2  1
2  1  0
0  1  1
```

Minute 2:

```
2  2  2
2  2  0
0  1  1
```

Minute 3:

```
2  2  2
2  2  0
0  2  1
```

Minute 4:

```
2  2  2
2  2  0
0  2  2
```

**Expected output: 4 minutes**

### **What makes this problem different?**

In Number of Islands, we start BFS from one unvisited land cell at a time.

In Rotten Oranges, we start BFS from every rotten orange simultaneously.

This technique is called multi-source BFS.

Why?

All rotten oranges spread rot during the same minute. We must process them together, not one entire infection at a time.

### **Multi-source BFS implementation**

```

function orangesRotting(grid) {
    const rows = grid.length;

    if (rows === 0) return 0;

    const cols = grid[0].length;
    const queue = [];

    let front = 0;
    let fresh = 0;
    let minutes = 0;

    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    // Find all rotten and fresh oranges.
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) {
                queue.push([r, c]);
            } else if (grid[r][c] === 1) {
                fresh++;
            }
        }
    }

    // No fresh oranges to rot.
    if (fresh === 0) return 0;

    // Process one minute at a time.
    while (front < queue.length) {
        const levelSize = queue.length - front;
        let rottedThisMinute = false;

        for (let i = 0; i < levelSize; i++) {
            const [row, col] = queue[front++];

            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    grid[newRow][newCol] === 1
                ) {
                    grid[newRow][newCol] = 2;

                    fresh--;
                    rottedThisMinute = true;

                    queue.push([newRow, newCol]);
                }
            }
        }

        if (rottedThisMinute) {
            minutes++;
        }
    }

    return fresh === 0 ? minutes : -1;
}

const grid = [
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 1]
];

console.log(orangesRotting(grid)); // 4

```

### **Understand the important logic**

**A. Why do we initially add every rotten orange to the queue?**

Because all rotten oranges spread infection simultaneously.

**B. Why do we count fresh oranges?**

We need to know whether any fresh oranges remain after BFS finishes.

**C. Why do we use&#x20;**`levelSize`**?**

```
const levelSize = queue.length - front;
```

This records how many oranges are scheduled for processing in the current minute.

We process exactly those oranges before moving to the next minute.

**D. Why do we mark a fresh orange as rotten immediately?**

```
grid[newRow][newCol] = 2;
```

This prevents another rotten orange from adding the same cell to the queue.

### **Complexity analysis**

Let R be the number of rows and C the number of columns.

| Measure               | Complexity |
| --------------------- | ---------- |
| Time                  | O(R × C)   |
| Queue space           | O(R × C)   |
| Total auxiliary space | O(R × C)   |

Each cell enters the queue at most once.

### **Important edge cases**

| Input situation                        | Expected output            |
| -------------------------------------- | -------------------------- |
| No oranges                             | 0                          |
| Only rotten oranges                    | 0                          |
| Only fresh oranges                     | -1                         |
| All oranges already rotten             | 0                          |
| Fresh orange surrounded by empty cells | -1                         |
| All fresh oranges eventually rot       | Number of minutes required |

## **Number of Islands vs Rotten Oranges**

| Feature          | Number of Islands              | Rotten Oranges     |
| ---------------- | ------------------------------ | ------------------ |
| Algorithm        | BFS or DFS                     | Multi-source BFS   |
| Starting points  | Each unvisited land cell       | All rotten oranges |
| Main goal        | Count connected groups         | Find minimum time  |
| Visited tracking | Separate matrix or modify grid | Modify grid        |
| Level processing | Not required                   | Required           |
| Complexity       | O(R × C)                       | O(R × C)           |

## **Interview questions**

**Q1. What is multi-source BFS?**

Multi-source BFS starts traversal from multiple starting vertices or cells simultaneously.

In Rotten Oranges, all initially rotten oranges enter the queue before BFS begins.

**Q2. Why do we add all rotten oranges to the queue initially?**

Because all rotten oranges spread infection during the same minute. Processing them together gives the correct minimum time.

**Q3. Why do we use&#x20;**`levelSize`**&#x20;in Rotten Oranges?**

```
const levelSize = queue.length - front;
```

It records how many cells belong to the current BFS level.

We process those cells before processing newly infected cells. Each level represents one minute of spreading.

**Q4. Why do we mark a cell visited immediately when adding it to the queue?**

To prevent duplicate queue entries.

In Rotten Oranges, we change the fresh orange to rotten immediately:

```
grid[newRow][newCol] = 2;
```

**Q5. What happens if some fresh oranges remain after BFS?**

Return `-1`.

It means some fresh oranges are unreachable from every initially rotten orange.

**Q6. Can Number of Islands be solved using DFS?**

Yes.

DFS explores all connected land cells recursively. Each time we find an unvisited land cell, we increase the island count and start DFS.

Both BFS and DFS take O(R × C) time.

**Q7. Why do we check only four directions in these problems?**

Because the problem defines connectivity through horizontal and vertical neighbors.

Diagonal connections do not count.

**Q8. What is the time complexity of Number of Islands?**

O(R × C).

- R = number of rows.
- C = number of columns.

Every cell is examined, and every land cell is visited at most once.

**Q9. What is the difference between BFS and multi-source BFS?**

- Standard BFS starts from one source vertex.
- Multi-source BFS starts from multiple source vertices simultaneously.

Both use a queue and process vertices level by level.

**Q10. Why is BFS suitable for finding the minimum minutes in Rotten Oranges?**

Each BFS level represents one minute.

BFS processes cells in increasing order of their distance from the initial rotten oranges. Therefore, it calculates the minimum time required to reach each fresh orange.

## **Practice quiz**

**1. How many islands exist in the example grid?**

1

2

3

4


**2. Which technique solves Rotten Oranges efficiently?**

Binary Search

Multi-source BFS

Merge Sort

Selection Sort


**3. Why do we use levelSize?**

To sort the queue

To process one minute's spread at a time

To count columns


**4. What should Rotten Oranges return if fresh oranges remain unreachable?**

0

1

-1

2


**5. What is the time complexity for a grid with R rows and C columns?**

O(R + C)

O(R × C)

O(R² × C²)

O(log R)


## **Practice quiz answers**

**Q1. How many islands exist in the example grid?**

Answer: 3.

There are three separate connected groups of land cells.

**Q2. Which technique solves Rotten Oranges efficiently?**

Answer: Multi-source BFS.

All initially rotten oranges start spreading simultaneously.

**Q3. Why do we use&#x20;**`levelSize`**?**

Answer: To process one minute's spread at a time.

It separates the current level from newly infected cells.

**Q4. What should Rotten Oranges return if fresh oranges remain unreachable?**

Answer: `-1`.

Some fresh oranges never become rotten.

**Q5. What is the time complexity for a grid with R rows and C columns?**

Answer: O(R × C).

Each cell is examined and enters the queue at most once.

## **Queue Part 14: Flood Fill Algorithm**

Flood Fill is a common graph and grid problem. It uses BFS or DFS to visit all connected cells that share the same starting color.

### **Understand the problem**

You receive:

- A 2D image represented by a grid.
- A starting cell `(sr, sc)`.
- A new color.

Change the starting cell and every connected cell with the same original color to the new color.

Only horizontal and vertical neighbors count. Diagonal cells do not count.

Example:

Before:

```
1 1 1
1 1 0
1 0 1
```

Start at `(1, 1)`. New color = `2`.

After:

```
2 2 2
2 2 0
2 0 1
```

The bottom-right `1` remains unchanged. It is not connected to the starting cell through matching horizontal or vertical neighbors.

### **BFS approach**

Use a queue to visit connected cells.

Steps:

1. Store the starting cell's original color.
2. If the original color already equals the new color, return the grid.
3. Change the starting cell to the new color.
4. Add its position to the queue.
5. Remove cells from the queue one by one.
6. Check their four neighbors.
7. If a neighbor has the original color, recolor it and add it to the queue.
8. Stop when the queue is empty.

### **JavaScript solution using BFS**

```

function floodFill(image, sr, sc, newColor) {
    const rows = image.length;
    const cols = image[0].length;

    const originalColor = image[sr][sc];

    // No change is needed
    if (originalColor === newColor) {
        return image;
    }

    const queue = [[sr, sc]];
    let front = 0;

    // Recolor immediately to mark this cell as visited
    image[sr][sc] = newColor;

    const directions = [
        [-1, 0], // up
        [1, 0],  // down
        [0, -1], // left
        [0, 1]   // right
    ];

    while (front < queue.length) {
        const [row, col] = queue[front];
        front++;

        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;

            // Check grid boundaries
            if (
                newRow >= 0 &&
                newRow < rows &&
                newCol >= 0 &&
                newCol < cols &&
                image[newRow][newCol] === originalColor
            ) {
                image[newRow][newCol] = newColor;
                queue.push([newRow, newCol]);
            }
        }
    }

    return image;
}

const image = [
    [1, 1, 1],
    [1, 1, 0],
    [1, 0, 1]
];

console.log(floodFill(image, 1, 1, 2));

```

Output:

```
[
  [2, 2, 2],
  [2, 2, 0],
  [2, 0, 1]
]
```

We change each cell to the new color as soon as we enqueue it. This prevents the same cell from entering the queue multiple times.

### **Dry run**

Starting cell: `(1, 1)`

Original color: `1`

New color: `2`

| Step | Cell processed | Action      |
| ---- | -------------- | ----------- |
| 1    | `(1,1)`        | Change to 2 |
| 2    | `(0,1)`        | Change to 2 |
| 3    | `(1,0)`        | Change to 2 |
| 4    | `(0,0)`        | Change to 2 |
| 5    | `(0,2)`        | Change to 2 |
| 6    | `(2,0)`        | Change to 2 |

The queue eventually becomes empty. All connected cells have been recolored.

### **Complexity analysis**

Let `R` be the number of rows and `C` be the number of columns.

- Time complexity: `O(R × C)` in the worst case. Every cell is visited at most once, and each cell checks four directions.
- Auxiliary space: `O(R × C)` in the worst case for the queue.
- The input grid is modified directly. We do not create another grid.

### **DFS alternative**

You can solve the same problem using recursion.

```

function floodFillDFS(image, sr, sc, newColor) {
    const rows = image.length;
    const cols = image[0].length;
    const originalColor = image[sr][sc];

    if (originalColor === newColor) {
        return image;
    }

    function dfs(row, col) {
        // Stop if outside the grid
        if (
            row < 0 || row >= rows ||
            col < 0 || col >= cols
        ) {
            return;
        }

        // Stop if the cell has a different color
        if (image[row][col] !== originalColor) {
            return;
        }

        image[row][col] = newColor;

        dfs(row - 1, col); // up
        dfs(row + 1, col); // down
        dfs(row, col - 1); // left
        dfs(row, col + 1); // right
    }

    dfs(sr, sc);

    return image;
}

```

DFS also takes `O(R × C)` time. Its recursion stack takes up to `O(R × C)` space in the worst case. For a very large grid, recursive DFS risks a call-stack overflow. BFS avoids that particular recursion limit.

### **Interview questions with answers**

**Q1. Why do we check whether the original color equals the new color?**

Answer: If both colors are equal, recoloring does not change anything. Without this check, the algorithm might keep treating already processed cells as unvisited and repeatedly enqueue them.

**Q2. Why do we recolor a cell when adding it to the queue, rather than when removing it?**

Answer: Recoloring immediately marks it as visited. Otherwise, two neighboring cells might both enqueue the same cell before it gets processed.

**Q3. Why do we check only four directions?**

Answer: The standard Flood Fill problem defines connectivity through up, down, left and right. Diagonal cells are not connected unless the problem explicitly says otherwise.

**Q4. Can we use a separate visited matrix?**

Answer: Yes. A separate matrix records visited cells while leaving the original grid unchanged. It requires another `O(R × C)` space. Recoloring the input grid avoids that extra matrix.

**Q5. When would you choose BFS over DFS?**

Answer: Both work for Flood Fill. BFS avoids recursion-depth problems. DFS often has simpler recursive code. For large grids in JavaScript, iterative BFS or iterative DFS is safer than deep recursion.

## **Queue Part 15: Shortest Path in a Binary Matrix**

This problem uses BFS to find the shortest path from the top-left cell to the bottom-right cell.

### **Understand the problem**

You receive a square grid:

- `0` means the cell is open.
- `1` means the cell is blocked.
- You start at the top-left cell.
- You must reach the bottom-right cell.
- You can move in eight directions: horizontal, vertical and diagonal.

Return the shortest path length, measured by the number of cells in the path. Return `-1` if no valid path exists.

Example:

```
0 1
1 0
```

Output:

```
2
```

You can move diagonally from `(0,0)` to `(1,1)`. Both cells are open, so the path length is 2.

### **Why BFS?**

BFS explores cells level by level.

- Level 1: Starting cell.
- Level 2: Cells one move away.
- Level 3: Cells two moves away.

The first time BFS reaches the destination, it has found the shortest path because every move has equal cost.

### **JavaScript solution**

```

function shortestPathBinaryMatrix(grid) {
    const n = grid.length;

    // Start or destination is blocked
    if (n === 0 || grid[0][0] === 1 || grid[n - 1][n - 1] === 1) {
        return -1;
    }

    if (n === 1) {
        return 1;
    }

    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1]
    ];

    const queue = [[0, 0, 1]];
    let front = 0;

    // Mark starting cell as visited
    grid[0][0] = 1;

    while (front < queue.length) {
        const [row, col, distance] = queue[front];
        front++;

        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;

            if (
                newRow >= 0 &&
                newRow < n &&
                newCol >= 0 &&
                newCol < n &&
                grid[newRow][newCol] === 0
            ) {
                // Destination reached
                if (newRow === n - 1 && newCol === n - 1) {
                    return distance + 1;
                }

                // Mark visited and add to queue
                grid[newRow][newCol] = 1;
                queue.push([newRow, newCol, distance + 1]);
            }
        }
    }

    return -1;
}

const grid = [
    [0, 0, 0],
    [1, 1, 0],
    [1, 1, 0]
];

console.log(shortestPathBinaryMatrix(grid)); // 4

```

This implementation modifies the grid to mark visited cells. If you need to preserve the input, use a separate visited matrix.

### **Dry run**

Input:

```
0 0 0
1 1 0
1 1 0
```

Start at `(0,0)` with distance `1`.

One shortest route is:

```
(0,0) → (0,1) → (1,2) → (2,2)
```

Output: 4

The path contains four cells, so the answer is 4.

### **Complexity**

For an `N × N` grid:

- Time: `O(N²)`. Each cell is visited at most once and checks eight directions.
- Auxiliary space: `O(N²)` for the queue in the worst case.

### **Interview questions with answers**

**Q1. Why is BFS preferred over DFS for shortest path in this problem?**

Answer: BFS explores paths in increasing order of distance. The first time it reaches the destination, it has found the shortest path. DFS does not guarantee this.

**Q2. Why do we mark a cell as visited when adding it to the queue?**

Answer: This prevents other cells from adding the same cell again. It avoids duplicate processing.

**Q3. Why are there eight directions instead of four?**

Answer: This specific problem allows diagonal movement. Always follow the movement rules in the problem statement.

**Q4. What happens if the starting cell is blocked?**

Answer: No valid path exists. Return `-1`.

**Q5. What if the grid contains only one cell?**

Answer: If that cell is open, the shortest path length is `1`, because the starting cell is also the destination.

## **Queue Part 16: Cycle Detection in a 2D Grid**

This problem asks whether a grid contains a cycle formed by adjacent cells with the same character.

### **Understand the problem**

Example:

```
a a a
a b a
a a a
```

The `a` cells form a cycle around the center `b`.

A cycle must:

- Contain at least four cells.
- Use horizontal or vertical movement.
- Visit cells with the same character.
- Return to an already visited cell without immediately going back to its parent.

### **BFS approach**

For each unvisited cell:

1. Start BFS from that cell.
2. Store its row, column and parent position.
3. Visit adjacent cells with the same character.
4. If you reach an already visited matching cell that is not the current cell's parent, a cycle exists.

Why check the parent?

Suppose you move from cell A to cell B. When processing B, you will see A again. That is normal. It is not a cycle. A cycle exists only when you find a visited matching neighbor other than the parent.

### **JavaScript solution**

```

function containsCycle(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    const visited = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );

    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (visited[r][c]) continue;

            const queue = [[r, c, -1, -1]];
            let front = 0;

            visited[r][c] = true;

            while (front < queue.length) {
                const [row, col, parentRow, parentCol] =
                    queue[front++];

                for (const [dr, dc] of directions) {
                    const nr = row + dr;
                    const nc = col + dc;

                    if (
                        nr < 0 || nr >= rows ||
                        nc < 0 || nc >= cols ||
                        grid[nr][nc] !== grid[row][col]
                    ) {
                        continue;
                    }

                    // Ignore the edge back to the parent
                    if (nr === parentRow && nc === parentCol) {
                        continue;
                    }

                    if (visited[nr][nc]) {
                        return true;
                    }

                    visited[nr][nc] = true;
                    queue.push([nr, nc, row, col]);
                }
            }
        }
    }

    return false;
}

const grid = [
    ["a", "a", "a"],
    ["a", "b", "a"],
    ["a", "a", "a"]
];

console.log(containsCycle(grid)); // true

```

### **Complexity**

Let `R` be the number of rows and `C` the number of columns.

- Time: `O(R × C)`.
- Auxiliary space: `O(R × C)` for the visited matrix and queue.

Each cell enters the BFS queue at most once.

### **Interview questions with answers**

**Q1. Why do we need a parent check?**

Answer: In an undirected grid, every connection works in both directions. When moving from A to B, B sees A as a neighbor. Without the parent check, every normal connection would look like a cycle.

**Q2. Why do we need a visited matrix?**

Answer: It prevents processing the same cell repeatedly and helps identify a connection to an already explored cell.

**Q3. Why must all cells in the cycle have the same character?**

Answer: That is part of this problem's definition of a valid cycle. A connection to a different character does not belong to the same cycle.

**Q4. Why do we start BFS from every unvisited cell?**

Answer: The grid might contain multiple disconnected regions. Starting from every unvisited cell ensures we examine all of them.

## **Queue Part 17: Word Ladder**

Word Ladder is a classic BFS interview problem. It applies shortest-path thinking to words instead of grid cells.

### **Understand the problem**

You receive:

- `beginWord`
- `endWord`
- A list called `wordList`

You must transform the beginning word into the ending word.

Rules:

- Change exactly one character per step.
- Every intermediate word must exist in `wordList`.
- All words have the same length.

Example:

```
beginWord = "hit"
endWord   = "cog"

wordList = [
    "hot", "dot", "dog",
    "lot", "log", "cog"
]
```

One valid transformation is:

```
hit → hot → dot → dog → cog
```

Output:

```
5
```

The answer counts all words in the sequence, including the beginning and ending words.

### **Why BFS?**

Think of each word as a graph node.

Two words have an edge between them if they differ by exactly one character.

For example:

```
hit → hot
hot → dot
hot → lot
dot → dog
lot → log
dog → cog
log → cog
```

BFS explores transformations one step at a time. The first time it reaches `endWord`, it has found the shortest transformation sequence.

### **JavaScript solution using character replacement**

```

function ladderLength(beginWord, endWord, wordList) {
    const wordSet = new Set(wordList);

    if (!wordSet.has(endWord)) {
        return 0;
    }

    const queue = [[beginWord, 1]];
    let front = 0;

    // Prevent revisiting the starting word
    wordSet.delete(beginWord);

    while (front < queue.length) {
        const [word, steps] = queue[front++];

        if (word === endWord) {
            return steps;
        }

        for (let i = 0; i < word.length; i++) {
            for (let code = 97; code <= 122; code++) {
                const char = String.fromCharCode(code);

                if (char === word[i]) continue;

                const nextWord =
                    word.slice(0, i) +
                    char +
                    word.slice(i + 1);

                if (wordSet.has(nextWord)) {
                    wordSet.delete(nextWord);
                    queue.push([nextWord, steps + 1]);
                }
            }
        }
    }

    return 0;
}

const result = ladderLength(
    "hit",
    "cog",
    ["hot", "dot", "dog", "lot", "log", "cog"]
);

console.log(result); // 5

```

### **Dry run**

Initial queue:

```
[["hit", 1]]
```

Process `"hit"`:

- `"hot"` is in the dictionary.
- Add `"hot"` with 2 steps.

Queue:

```
[["hot", 2]]
```

Process `"hot"`:

- `"dot"` is valid.
- `"lot"` is valid.

Queue:

```
[["dot", 3], ["lot", 3]]
```

Process `"dot"`:

\- `"dog"` is valid.

Queue:

```
[["lot", 3], ["dog", 4]]
```

Process `"lot"`:

\- `"log"` is valid.

Queue:

```
[["dog", 4], ["log", 4]]
```

Process `"dog"`:

\- `"cog"` is valid.

Queue:

```
[["log", 4], ["cog", 5]]
```

Process `"cog"`:

- Destination reached.
- Return `5`.

### **Complexity analysis**

Let:

- `N` = number of words in the dictionary.
- `L` = number of characters in each word.
- `26` = number of lowercase English letters.

For each word, we try up to `26 × L` character replacements. Each replacement constructs a new string, which takes `O(L)` time.

Therefore:

- Time: `O(N × L² × 26)`, commonly written as `O(26NL²)`.
- Auxiliary space: `O(N × L)` for the queue and dictionary storage, including stored strings.

The factor 26 is constant for a fixed English alphabet.

### **Interview questions with answers**

**Q1. Why is BFS better than DFS for Word Ladder?**

Answer: We need the shortest transformation sequence. BFS explores all sequences with one transformation before exploring sequences with two transformations. DFS does not guarantee the shortest sequence.

**Q2. Why do we use a Set instead of an array for the dictionary?**

Answer: `Set.has()` and `Set.delete()` have typical average `O(1)` lookup and removal. Searching an array takes `O(N)` time.

**Q3. Why remove a word from the Set when adding it to the queue?**

Answer: This marks the word as visited. It prevents the same word from entering the queue repeatedly through different transformation paths.

**Q4. What happens if the ending word is absent from the dictionary?**

Answer: Return `0`. The problem requires every transformed word, including the ending word, to belong to the dictionary.

**Q5. Does the answer count transformations or words?**

Answer: It counts words in the sequence. For example, `hit → hot → dot → dog → cog` has four transformations but five words. The answer is `5`.

**Q6. Can there be multiple shortest transformation sequences?**

Answer: Yes. BFS still returns their common shortest length. If the problem asks for every shortest sequence, we need to store additional parent information and reconstruct all valid paths.

## **Quick comparison of these four problems**

| Problem                        | Main technique        | Time complexity |
| ------------------------------ | --------------------- | --------------- |
| Flood Fill                     | BFS / DFS             | O(R × C)        |
| Shortest Path in Binary Matrix | BFS                   | O(N²)           |
| Cycle Detection in Grid        | BFS + parent tracking | O(R × C)        |
| Word Ladder                    | BFS + Set             | O(26NL²)        |

### **Key interview concept**

Recognize the pattern:

- Need to visit connected cells? Use BFS or DFS.
- Need the shortest path in an unweighted graph? Use BFS.
- Need to detect a cycle? Track visited nodes and parents, or use graph states depending on the graph.
- Need the shortest sequence of transformations? Model each valid state as a graph node and use BFS.

## **Queue Part 18: Open the Lock**

This is an important BFS problem because it teaches you how to search through different states, not only arrays, grids or graphs.

### **Understand the problem**

You have a lock with four wheels.

Each wheel contains digits from `0` to `9`.

The initial lock combination is:

```
0000
```

You need to reach a target combination.

In one move, you can rotate exactly one wheel:

- Forward: `0 → 1`, `1 → 2`, ..., `9 → 0`.
- Backward: `0 → 9`, `9 → 8`, ..., `1 → 0`.

Some combinations are deadends. You cannot enter them.

Return the minimum number of moves needed to reach the target. Return `-1` if it is impossible.

Example:

```
deadends = ["0201", "0101", "0102", "1212", "2002"];
target = "0202";
```

Output:

```
6
```

### **Why BFS?**

Treat each four-digit combination as a node.

From each combination, you can generate eight neighboring combinations:

- Four forward rotations.
- Four backward rotations.

Every rotation costs exactly one move.

BFS explores combinations in increasing order of moves. Therefore, the first time it reaches the target, it has found the minimum number of moves.

### **JavaScript solution**

```

function openLock(deadends, target) {
    const deadSet = new Set(deadends);

    const start = "0000";

    if (deadSet.has(start)) {
        return -1;
    }

    if (target === start) {
        return 0;
    }

    const queue = [[start, 0]];
    let front = 0;

    const visited = new Set([start]);

    while (front < queue.length) {
        const [combination, moves] = queue[front++];

        for (let i = 0; i < 4; i++) {
            const digit = Number(combination[i]);

            // Rotate forward and backward
            const nextDigits = [
                (digit + 1) % 10,
                (digit + 9) % 10
            ];

            for (const nextDigit of nextDigits) {
                const nextCombination =
                    combination.slice(0, i) +
                    nextDigit +
                    combination.slice(i + 1);

                if (
                    deadSet.has(nextCombination) ||
                    visited.has(nextCombination)
                ) {
                    continue;
                }

                if (nextCombination === target) {
                    return moves + 1;
                }

                visited.add(nextCombination);
                queue.push([nextCombination, moves + 1]);
            }
        }
    }

    return -1;
}

console.log(
    openLock(
        ["0201", "0101", "0102", "1212", "2002"],
        "0202"
    )
); // 6

```

### **Understand the rotation formulas**

Suppose the current digit is `0`.

Forward:

```
(0 + 1) % 10
// 1
```

Backward:

```
(0 + 9) % 10
// 9
```

Suppose the current digit is `9`.

Forward:

```
(9 + 1) % 10
// 0
```

Backward:

```
(9 + 9) % 10
// 8
```

The modulo operation handles the circular rotation.

### **Dry run with a smaller example**

Assume:

```
deadends = ["0001"];
target = "0002";
```

Starting combination:

```
0000
```

Possible first moves include:

```
1000
9000
0100
0900
0010
0090
0001  ← deadend, skip
0009
```

Next, BFS explores the valid combinations at distance 1.

From `0000`, rotating the last wheel forward gives `0001`, but it is blocked.

Rotating the last wheel backward gives `0009`.

From `0009`, rotate the last wheel forward:

```
0009 → 0000
```

Or backward:

```
0009 → 0008
```

BFS eventually reaches `0002` through:

```
0000 → 0009 → 0008 → ... 
```

The actual shortest route is:

```
0000 → 0009 → 0008 → 0007 → 0006 → 0005
...
```

But this route is not shortest. Since `0001` is blocked, the shortest route to `0002` is:

```
0000 → 0009 → 0008 → 0007 → 0006 → 0005
```

This does not reach `0002` efficiently. A better route is to rotate the last wheel forward twice, but the first step is blocked. So the lock must reach `0002` by changing another wheel and returning, or by going around the digit cycle.

For the actual algorithm, BFS examines all valid states and returns the first shortest route it finds.

### **Complexity analysis**

There are:

10^4 = 10,000

Possible lock combinations.

Each combination has at most 8 neighboring combinations.

- Time: `O(10⁴ × 8)`, effectively `O(10⁴)`.
- Auxiliary space: `O(10⁴)` for the queue and visited set.

The number of states is fixed because the lock always has four wheels.

### **Interview questions with answers**

**Q1. Why do we use BFS instead of DFS?**

Answer: Every rotation costs one move. BFS explores states in increasing move count, so it finds the minimum number of moves. DFS does not guarantee the shortest route.

**Q2. Why do we need both a deadend Set and a visited Set?**

Answer:

- `deadSet` stores forbidden combinations.
- `visited` stores combinations already explored.

They solve two different problems.

**Q3. Why are there eight possible moves from each state?**

Answer: There are four wheels. Each wheel has two possible rotations, forward and backward. Therefore, `4 × 2 = 8` moves.

**Q4. Why do we mark a state visited when adding it to the queue?**

Answer: It prevents the same state from entering the queue through different paths.

**Q5. What if the target is&#x20;**`0000`**?**

Answer: Return `0`, provided the starting combination is not a deadend. We are already at the target.

**Q6. What if&#x20;**`0000`**&#x20;is a deadend?**

Answer: Return `-1`. The lock cannot make its first move.

## **Queue Part 19: Bidirectional BFS**

This is an optimization of ordinary BFS. It is especially useful for shortest-path problems where you know both the starting state and the destination.

### **Understand the idea**

Ordinary BFS starts from one side:

```
Start → → → → → Target
```

Bidirectional BFS searches from both sides:

```
Start → → ← ← Target
```

- Search forward from the starting state.
- Search backward from the target.
- Stop when the two searches meet.

This often reduces the number of explored states significantly.

### **Why is it faster?**

Assume:

- Each state has approximately `b` neighbors.
- The shortest path has length `d`.

Ordinary BFS might explore roughly:

O(b^d)

Bidirectional BFS explores roughly:

O(b^(d/2))

This is a simplified estimate. Actual performance depends on the graph and how the two searches expand.

### **JavaScript example**

Find the shortest path in an undirected graph using bidirectional BFS.

```

function bidirectionalBFS(graph, start, target) {
    if (start === target) {
        return 0;
    }

    let front = new Set([start]);
    let back = new Set([target]);

    const visited = new Set([start, target]);

    let distance = 0;

    while (front.size > 0 && back.size > 0) {
        // Expand the smaller side
        if (front.size > back.size) {
            [front, back] = [back, front];
        }

        const nextLevel = new Set();

        for (const node of front) {
            for (const neighbor of graph[node] || []) {
                if (back.has(neighbor)) {
                    return distance + 1;
                }

                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    nextLevel.add(neighbor);
                }
            }
        }

        front = nextLevel;
        distance++;
    }

    return -1;
}

const graph = {
    A: ["B", "C"],
    B: ["A", "D"],
    C: ["A", "E"],
    D: ["B", "F"],
    E: ["C", "F"],
    F: ["D", "E"]
};

console.log(bidirectionalBFS(graph, "A", "F"));

```

Output:

```
3
```

One shortest path is:

```
A → B → D → F
```

It contains three edges.

### **Important implementation detail**

Why do we expand the smaller set?

Suppose one search frontier contains 100 nodes and the other contains 5 nodes.

Expanding the smaller frontier usually requires less work.

This does not change the shortest-path result. It improves efficiency.

### **Complexity**

For a general graph, bidirectional BFS can still require `O(V + E)` time and `O(V)` space in the worst case.

For graphs with approximately uniform branching, its search effort is often much lower than ordinary BFS.

### **Interview questions with answers**

**Q1. When should you consider bidirectional BFS?**

Answer: When the graph is undirected or its reverse edges are available, and both the starting state and target state are known.

**Q2. Why does bidirectional BFS reduce exploration?**

Answer: Instead of exploring the entire path depth from one side, it explores approximately half the path depth from both sides.

**Q3. Why expand the smaller frontier?**

Answer: It reduces the number of nodes processed at each step and often improves practical performance.

**Q4. Can you use bidirectional BFS for every graph?**

Answer: No. You need a way to search backward from the target. For directed graphs, reverse edges must be available or constructed.

**Q5. Is bidirectional BFS always faster?**

Answer: No. For small graphs or short paths, managing two searches adds overhead. It is most useful when the search space is large and the two directions meet efficiently.

### **What you have learned**

You now have these BFS patterns:

| Pattern           | Example                  |
| ----------------- | ------------------------ |
| Basic BFS         | Graph traversal          |
| Level-order BFS   | Binary tree traversal    |
| Multi-source BFS  | Rotten Oranges           |
| Grid BFS          | Number of Islands        |
| Shortest-path BFS | Binary Matrix            |
| State-space BFS   | Open the Lock            |
| Bidirectional BFS | Word Ladder optimization |

## **Queue Part 20: 0-1 BFS**

0-1 BFS is a shortest-path algorithm used when every edge has a weight of either `0` or `1`.

It is an important interview topic because ordinary BFS and Dijkstra's algorithm solve related problems, but 0-1 BFS offers a more efficient solution for this specific case.

### **Understand the problem**

Consider this directed graph:

```
       0
   A ------> B
   |         |
  1|         |1
   ↓         ↓
   C ------> D
       0
```

Edges:

- A → B has weight 0.
- A → C has weight 1.
- B → D has weight 1.
- C → D has weight 0.

Find the shortest distance from A to every other vertex.

Possible paths to D:

```
A → B → D
Cost = 0 + 1 = 1

A → C → D
Cost = 1 + 0 = 1
```

Shortest distance to D is `1`.

### **Why ordinary BFS is not enough**

Ordinary BFS assumes every edge has equal cost.

But here:

- Some edges cost 0.
- Some edges cost 1.

A path with more edges might have a lower total cost than a path with fewer edges.

We need to account for edge weights.

### **What is a deque?**

A deque means Double-Ended Queue.

You can insert and remove elements at both ends.

For 0-1 BFS:

- If an edge has weight `0`, insert the neighboring vertex at the front.
- If an edge has weight `1`, insert it at the back.

This ensures that lower-cost paths receive priority.

**0-1 BFS rule**

Weight 0

Insert at the front of deque.

Weight 1

Insert at the back of deque.

### **JavaScript implementation**

We will use an array with a front pointer and a rear pointer to implement the deque.

```

function zeroOneBFS(graph, start, vertices) {
    const dist = Array(vertices).fill(Infinity);

    const deque = new Array(vertices * 2 + 1);
    let front = vertices;
    let back = vertices;

    dist[start] = 0;
    deque[front] = start;

    while (front <= back) {
        const node = deque[front];
        front++;

        for (const [neighbor, weight] of graph[node]) {
            const newDistance = dist[node] + weight;

            if (newDistance < dist[neighbor]) {
                dist[neighbor] = newDistance;

                if (weight === 0) {
                    front--;
                    deque[front] = neighbor;
                } else {
                    back++;
                    deque[back] = neighbor;
                }
            }
        }
    }

    return dist;
}

const graph = [
    [[1, 0], [2, 1]], // A
    [[3, 1]],         // B
    [[3, 0]],         // C
    []                // D
];

console.log(zeroOneBFS(graph, 0, 4));

```

Output:

```
[0, 0, 1, 1]
```

Meaning:

| Vertex | Shortest distance from A |
| ------ | ------------------------ |
| A      | 0                        |
| B      | 0                        |
| C      | 1                        |
| D      | 1                        |

### **Understand the code**

`dist` stores the shortest known distance to each vertex.

```
const dist = Array(vertices).fill(Infinity);
```

Initially, we don't know the distance to any vertex.

```
dist[start] = 0;
```

Distance from the starting vertex to itself is zero.

Next:

```
const newDistance = dist[node] + weight;
```

Calculate the cost of reaching the neighbor through the current node.

Then:

```
if (newDistance < dist[neighbor])
```

Update only if we found a cheaper path.

Finally:

```
if (weight === 0) {
    front--;
    deque[front] = neighbor;
} else {
    back++;
    deque[back] = neighbor;
}
```

- Weight 0 goes to the front.
- Weight 1 goes to the back.

This is the central idea of 0-1 BFS.

### **Complexity analysis**

For a graph with V vertices and E edges:

- Time complexity: `O(V + E)`.
- Auxiliary space: `O(V)` for the distance array and deque.

Each edge is examined when its source vertex is processed. With the standard deque ordering and relaxation approach, the algorithm achieves linear complexity.

### **Compare BFS, 0-1 BFS and Dijkstra**

| Algorithm | Edge weights         | Data structure     |
| --------- | -------------------- | ------------------ |
| BFS       | All edges equal      | Queue              |
| 0-1 BFS   | Only 0 or 1          | Deque              |
| Dijkstra  | Non-negative weights | Min-priority queue |

Remember:

- All edges have equal cost? Use BFS.
- Edge weights are only 0 or 1? Use 0-1 BFS.
- Edge weights are arbitrary non-negative values? Use Dijkstra.

### **Interview questions with answers**

**Q1. Why do we insert weight-0 edges at the front?**

Answer: A zero-weight edge does not increase the current path cost. Processing it first helps explore cheaper paths before more expensive ones.

**Q2. Why do we insert weight-1 edges at the back?**

Answer: A weight-1 edge increases the path cost by one. It should be processed after the currently available zero-cost extensions.

**Q3. Can 0-1 BFS handle an edge with weight 2?**

Answer: No. Its ordering rule works specifically for weights 0 and 1. Use Dijkstra's algorithm for arbitrary non-negative weights.

**Q4. Why do we use distance relaxation?**

Answer: A vertex might be reached through multiple paths. We update its distance only when a newly discovered path has a lower cost.

**Q5. Is 0-1 BFS faster than Dijkstra?**

Answer: For graphs whose edge weights are only 0 and 1, 0-1 BFS runs in `O(V + E)`. Dijkstra typically takes `O((V + E) log V)` with a binary heap.

**Q6. What happens when all edges have weight 1?**

Answer: The problem becomes an ordinary unweighted shortest-path problem. Standard BFS is sufficient.

## **Queue Part 21: Minimum Knight Moves**

This problem applies BFS to chessboard movement.

### **Understand the problem**

A knight moves in an L-shape:

- Two squares horizontally and one vertically.
- Two squares vertically and one horizontally.

From a position `(x, y)`, its eight possible moves are:

```
(+2,+1)  (+2,-1)
(-2,+1)  (-2,-1)

(+1,+2)  (+1,-2)
(-1,+2)  (-1,-2)
```

Find the minimum number of moves required to reach a target position.

Example:

```
Start  = (0, 0)
Target = (5, 5)
```

Output:

```
4
```

### **BFS approach**

Treat every chessboard position as a graph vertex.

Each possible knight move creates an edge.

Every move has equal cost, so BFS finds the minimum number of moves.

### **JavaScript solution**

This version searches an unrestricted chessboard using a bounded search area. It works for the standard problem with integer coordinates and uses symmetry to search only non-negative coordinates.

```

function minKnightMoves(targetX, targetY) {
    targetX = Math.abs(targetX);
    targetY = Math.abs(targetY);

    const directions = [
        [2, 1], [2, -1],
        [-2, 1], [-2, -1],
        [1, 2], [1, -2],
        [-1, 2], [-1, -2]
    ];

    const queue = [[0, 0, 0]];
    let front = 0;

    const visited = new Set(["0,0"]);

    while (front < queue.length) {
        const [x, y, moves] = queue[front++];

        if (x === targetX && y === targetY) {
            return moves;
        }

        for (const [dx, dy] of directions) {
            const nx = x + dx;
            const ny = y + dy;

            // Limit unnecessary exploration
            if (nx < -2 || ny < -2) {
                continue;
            }

            const key = `${nx},${ny}`;

            if (!visited.has(key)) {
                visited.add(key);
                queue.push([nx, ny, moves + 1]);
            }
        }
    }

    return -1;
}

console.log(minKnightMoves(5, 5)); // 4

```

The `-2` boundary allows the search to use positions just outside the non-negative quadrant when those positions help reach a target near an axis. This implementation relies on the coordinate symmetry of the standard unrestricted-board problem.

### **Dry run**

Start:

```
(0, 0)
```

One shortest path to `(5,5)` is:

```
(0,0)
   ↓
(2,1)
   ↓
(4,2)
   ↓
(3,4)
   ↓
(5,5)
```

Total moves:

```
4
```

### **Complexity**

For an unrestricted board, the number of explored positions depends on the target distance. This BFS approach has quadratic-scale exploration in the target coordinates.

- Time: `O(D²)` in a typical bounded region, where `D = max(|targetX|, |targetY|)`.
- Space: `O(D²)` for the visited set and queue.

For very large coordinates, mathematical or bidirectional approaches are more efficient.

### **Interview questions with answers**

**Q1. Why is BFS suitable for knight movement?**

Answer: Every knight move has equal cost. BFS explores positions in increasing number of moves and finds the minimum.

**Q2. Why are there eight possible moves?**

Answer: A knight can move two squares along one axis and one square along the other. There are eight combinations of signs and axis choices.

**Q3. Why do we use a Set for visited positions?**

Answer: It prevents repeatedly exploring the same coordinate.

**Q4. Can DFS find the minimum knight moves?**

Answer: DFS can explore paths, but it does not guarantee the shortest path without additional exhaustive comparison. BFS is the natural choice.

## **Queue Part 22: Queue Topic Revision**

You have now covered the major queue and graph traversal patterns.

| Topic                  | Main concept                       |
| ---------------------- | ---------------------------------- |
| Basic Queue            | FIFO                               |
| Circular Queue         | Reuse fixed-size array             |
| Linked-list Queue      | Dynamic queue                      |
| Deque                  | Insert/remove at both ends         |
| Priority Queue         | Process by priority                |
| Binary Tree BFS        | Level-order traversal              |
| Sliding Window Maximum | Monotonic deque                    |
| Graph BFS              | Visit connected vertices           |
| DFS                    | Explore deeply before backtracking |
| Cycle Detection        | Identify cycles                    |
| Topological Sort       | Order dependencies                 |
| Number of Islands      | Connected components in a grid     |
| Rotten Oranges         | Multi-source BFS                   |
| Word Ladder            | Shortest transformation sequence   |
| Open the Lock          | State-space BFS                    |
| Bidirectional BFS      | Search from both ends              |
| 0-1 BFS                | Shortest path with weights 0 and 1 |
| Knight Moves           | Shortest path on a chessboard      |

### **Important interview questions with answers**

**Q1. What is the difference between a queue and a deque?**

Answer: A normal queue inserts at the rear and removes from the front. A deque supports insertion and removal at both ends.

**Q2. What is the difference between BFS and DFS?**

Answer: BFS explores level by level using a queue. DFS explores deeply using recursion or a stack.

**Q3. Which algorithm finds the shortest path in an unweighted graph?**

Answer: BFS.

**Q4. Which algorithm finds shortest paths when edge weights are 0 or 1?**

Answer: 0-1 BFS using a deque.

**Q5. Which algorithm finds shortest paths with arbitrary non-negative edge weights?**

Answer: Dijkstra's algorithm.

**Q6. What is multi-source BFS?**

Answer: It starts BFS from multiple initial vertices simultaneously. Rotten Oranges is a common example.

**Q7. Why do we mark nodes visited when enqueueing them?**

Answer: To prevent duplicate queue entries and repeated processing.

**Q8. What is a monotonic deque?**

Answer: A deque that maintains elements in increasing or decreasing order. Sliding Window Maximum uses a decreasing deque.

## **Queue Part 23: Implement a Priority Queue Using a Binary Heap**

You have learned what a priority queue and a heap are. Now let's implement one.

A priority queue removes elements according to priority, not insertion order.

We'll build a Min Priority Queue using a Min Heap.

### **Understand a Min Heap**

A Min Heap is a complete binary tree where every parent is smaller than or equal to its children.

Example:

```
          5
        /   \
       10    8
      / \   /
     20 15 12
```

The smallest element is always at the root.

A heap is usually stored in an array:

```
[5, 10, 8, 20, 15, 12]
```

For an element at index `i`, using zero-based indexing:

- Parent: `Math.floor((i - 1) / 2)`
- Left child: `2 * i + 1`
- Right child: `2 * i + 2`

### **Operations and complexity**

| Operation              | Time     |
| ---------------------- | -------- |
| Insert                 | O(log n) |
| Remove minimum         | O(log n) |
| Peek minimum           | O(1)     |
| Check empty            | O(1)     |
| Search arbitrary value | O(n)     |

### **Insert operation**

Suppose the heap is:

```
[5, 10, 8, 20, 15]
```

Insert `3`.

Step 1. Add it to the end.

```
[5, 10, 8, 20, 15, 3]
```

Step 2. Compare it with its parent.

Its parent is `8`.

Since `3 < 8`, swap them.

```
[5, 10, 3, 20, 15, 8]
```

Step 3. Compare `3` with its new parent, `5`.

Since `3 < 5`, swap again.

```
[3, 10, 5, 20, 15, 8]
```

The heap property is restored.

This process is called heapify up, or sift up.

### **Remove minimum operation**

Start with:

```
[3, 10, 5, 20, 15, 8]
```

We need to remove the minimum, which is `3`.

Step 1. Save the root value.

```
Removed = 3
```

Step 2. Move the last element to the root.

```
[8, 10, 5, 20, 15]
```

Step 3. Compare `8` with its children, `10` and `5`.

The smaller child is `5`. Swap them.

```
[5, 10, 8, 20, 15]
```

The heap property is restored.

This process is called heapify down, or sift down.

### **Complete JavaScript implementation**

```

class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Return parent index
    parent(i) {
        return Math.floor((i - 1) / 2);
    }

    // Return left child index
    left(i) {
        return 2 * i + 1;
    }

    // Return right child index
    right(i) {
        return 2 * i + 2;
    }

    // Swap two elements
    swap(i, j) {
        [this.heap[i], this.heap[j]] =
            [this.heap[j], this.heap[i]];
    }

    // Insert a value
    insert(value) {
        this.heap.push(value);

        let current = this.heap.length - 1;

        // Heapify up
        while (
            current > 0 &&
            this.heap[current] < this.heap[this.parent(current)]
        ) {
            const parentIndex = this.parent(current);

            this.swap(current, parentIndex);
            current = parentIndex;
        }
    }

    // Return minimum without removing it
    peek() {
        if (this.heap.length === 0) {
            return null;
        }

        return this.heap[0];
    }

    // Remove minimum
    extractMin() {
        if (this.heap.length === 0) {
            return null;
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const minimum = this.heap[0];

        this.heap[0] = this.heap.pop();

        // Heapify down
        let current = 0;

        while (true) {
            const leftIndex = this.left(current);
            const rightIndex = this.right(current);

            let smallest = current;

            if (
                leftIndex < this.heap.length &&
                this.heap[leftIndex] < this.heap[smallest]
            ) {
                smallest = leftIndex;
            }

            if (
                rightIndex < this.heap.length &&
                this.heap[rightIndex] < this.heap[smallest]
            ) {
                smallest = rightIndex;
            }

            if (smallest === current) {
                break;
            }

            this.swap(current, smallest);
            current = smallest;
        }

        return minimum;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    size() {
        return this.heap.length;
    }
}

// Test
const minHeap = new MinHeap();

minHeap.insert(10);
minHeap.insert(5);
minHeap.insert(20);
minHeap.insert(3);
minHeap.insert(8);

console.log(minHeap.heap);
console.log(minHeap.peek());       // 3
console.log(minHeap.extractMin()); // 3
console.log(minHeap.extractMin()); // 5
console.log(minHeap.heap);

```

Output:

```
[3, 5, 8, 10, 20]
3
3
5
[8, 10, 20]
```

The exact internal heap arrangement depends on insertion order, but it must always satisfy the Min Heap property.

### **Understand the most important code**

**Why do we insert at the end?**

A heap must remain a complete binary tree. Adding a new element at the end preserves its shape. We then move it upward until the heap property is restored.

**Why do we remove the root?**

The root always contains the minimum value in a Min Heap. Therefore, removing the root gives us the highest-priority element.

**Why do we compare both children during heapify down?**

We must swap with the smaller child. Otherwise, the parent might become larger than one of its children, violating the Min Heap property.

**Why is insertion O(log n)?**

A complete binary tree with `n` elements has height approximately `log₂ n`. An inserted element moves upward by at most the tree height.

**Why is extraction O(log n)?**

The replacement root moves downward by at most the tree height.

### **Min Heap versus Max Heap**

| Operation   | Min Heap          | Max Heap          |
| ----------- | ----------------- | ----------------- |
| Root        | Minimum           | Maximum           |
| Parent rule | Parent ≤ children | Parent ≥ children |
| Insert      | O(log n)          | O(log n)          |
| Remove root | O(log n)          | O(log n)          |
| Peek        | O(1)              | O(1)              |

To convert the implementation into a Max Heap, reverse the comparisons:

```
this.heap[current] > this.heap[parentIndex]
```

And during heapify down, select the largest child instead of the smallest.

### **Verify the implementation's dry run**

For the exact insertion sequence in the code:

```
insert(10);
insert(5);
insert(20);
insert(3);
insert(8);
```

The heap becomes:

```
[3, 5, 20, 10, 8]
```

Then:

| Operation              | Returned value | Heap                |
| ---------------------- | -------------- | ------------------- |
| Insert 10, 5, 20, 3, 8 |                | `[3, 5, 20, 10, 8]` |
| Peek                   | 3              | `[3, 5, 20, 10, 8]` |
| Extract minimum        | 3              | `[5, 8, 20, 10]`    |
| Extract minimum        | 5              | `[8, 10, 20]`       |

The correct console output is:

```
[3, 5, 20, 10, 8]
3
3
5
[8, 10, 20]
```

### **Interview questions with answers**

**Q1. Is a heap a sorted array?**

Answer: No. A heap only guarantees the parent-child ordering rule. It does not guarantee that all elements are sorted.

**Q2. How do you find an arbitrary value in a heap?**

Answer: Search through the array. The worst-case time complexity is `O(n)` because the heap property does not tell us which subtree contains an arbitrary value.

**Q3. What is heapify up?**

Answer: After insertion, compare the new element with its parent. Swap while the new element violates the heap property. Continue until the root or a valid position is reached.

**Q4. What is heapify down?**

Answer: After removing the root, move the last element to the root. Compare it with its children and swap with the appropriate child until the heap property is restored.

**Q5. What is the difference between a heap and a binary search tree?**

Answer:

- A heap maintains parent-child priority ordering.
- A binary search tree maintains left-subtree values smaller than the node and right-subtree values larger than the node, under the usual unique-key rule.
- A heap gives O(1) access to its minimum or maximum. A balanced BST supports ordered searching in O(log n).

**Q6. What is the complexity of building a heap from an existing array?**

Answer: `O(n)` using bottom-up heap construction. Inserting each element individually takes `O(n log n)` in the worst case.

## **Queue Part 24: Common Heap Interview Problems**

### **Problem 1: Find the Kth Largest Element**

Given an array, find the Kth largest element.

Example:

```
nums = [3, 2, 1, 5, 6, 4];
k = 2;
```

Output:

```
5
```

Sorted descending:

```
[6, 5, 4, 3, 2, 1]
```

The second-largest element is `5`.

#### **Brute force approach**

Sort the array in descending order.

```
function findKthLargest(nums, k) {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}
```

- Time: `O(n log n)`
- Auxiliary space: Depends on the sorting implementation.

#### **Optimized approach using Min Heap**

Maintain a Min Heap containing only the largest `k` elements.

Steps:

1. Insert each number into the Min Heap.
2. If heap size exceeds `k`, remove the minimum.
3. After processing all numbers, the heap contains the largest `k` elements.
4. The root is the Kth largest element.

```
function findKthLargest(nums, k) {
    const heap = new MinHeap();

    for (const num of nums) {
        heap.insert(num);

        if (heap.size() > k) {
            heap.extractMin();
        }
    }

    return heap.peek();
}

console.log(
    findKthLargest([3, 2, 1, 5, 6, 4], 2)
); // 5
```

Here, `MinHeap` is the class implemented in Part 23.

Complexity:

- Time: `O(n log k)`.
- Auxiliary space: `O(k)`.

This is useful when `k` is much smaller than `n`.

### **Problem 2: Find the K Most Frequent Elements**

Given an array, return the `k` most frequent elements.

Example:

```
nums = [1, 1, 1, 2, 2, 3];
k = 2;
```

Output:

```
[1, 2]
```

#### **Approach**

1. Count the frequency of each number using a Map.
2. Insert `[number, frequency]` pairs into a Min Heap.
3. Keep only `k` elements.
4. Extract the remaining elements.

For this problem, we need a heap ordered by frequency. Here is a complete implementation using a custom Min Heap.

```

function topKFrequent(nums, k) {
    const frequency = new Map();

    for (const num of nums) {
        frequency.set(
            num,
            (frequency.get(num) || 0) + 1
        );
    }

    // Min Heap of [number, frequency]
    const heap = [];

    function push(item) {
        heap.push(item);

        let i = heap.length - 1;

        while (i > 0) {
            const p = Math.floor((i - 1) / 2);

            if (heap[p][1] <= heap[i][1]) {
                break;
            }

            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    }

    function pop() {
        if (heap.length === 0) return null;

        const result = heap[0];
        const last = heap.pop();

        if (heap.length > 0) {
            heap[0] = last;

            let i = 0;

            while (true) {
                const left = 2 * i + 1;
                const right = 2 * i + 2;
                let smallest = i;

                if (
                    left < heap.length &&
                    heap[left][1] < heap[smallest][1]
                ) {
                    smallest = left;
                }

                if (
                    right < heap.length &&
                    heap[right][1] < heap[smallest][1]
                ) {
                    smallest = right;
                }

                if (smallest === i) break;

                [heap[i], heap[smallest]] =
                    [heap[smallest], heap[i]];

                i = smallest;
            }
        }

        return result;
    }

    for (const [num, count] of frequency) {
        push([num, count]);

        if (heap.length > k) {
            pop();
        }
    }

    return heap.map(item => item[0]);
}

console.log(
    topKFrequent([1, 1, 1, 2, 2, 3], 2)
); // [1, 2]

```

Complexity:

Let `n` be the number of array elements and `m` the number of distinct elements.

- Frequency counting: `O(n)`.
- Heap operations: `O(m log k)`.
- Auxiliary space: `O(m + k)`.

The output order is not guaranteed to be sorted by frequency.

### **Problem 3: Merge K Sorted Arrays**

Given multiple sorted arrays, merge them into one sorted array.

Example:

```
[
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9]
]
```

Output:

```
[1, 2, 3, 4, 5, 6, 7, 8, 9]
```

A Min Heap helps us repeatedly select the smallest available element.

Approach:

1. Insert the first element of every array into the heap.
2. Extract the minimum.
3. Add it to the result.
4. Insert the next element from the array that supplied the minimum.
5. Repeat until the heap is empty.

Complexity:

- Let `N` be the total number of elements and `K` the number of arrays.
- Time: `O(N log K)`.
- Auxiliary space: `O(K)` for the heap, excluding output.

This pattern is useful in external sorting, merging data streams and combining sorted datasets.

## **Hashing, Hash Maps and Hash Sets**

### **Part 1: Understanding Hashing**

Before learning `Map` and `Set`, you need to understand hashing.

### **What is hashing?**

Hashing is a technique that converts a key into a numerical value using a hash function.

This numerical value helps determine where data should be stored in a hash table.

Example:

Suppose you want to store employee information.

```
{
    id: 101,
    name: "Rahul",
    department: "IT"
}
```

You want to retrieve an employee using their ID.

Instead of searching every employee one by one, a hash table uses a hash function to calculate where the employee's data belongs.

### **What is a hash function?**

A hash function takes an input key and produces a hash value.

For example, imagine this simple hash function:

```
function hash(key) {
    return key % 10;
}
```

If the key is `101`:

```
101 % 10 = 1
```

The calculated index is `1`.

If the key is `105`:

```
105 % 10 = 5
```

The calculated index is `5`.

The hash function helps locate the storage position.

**Example hash table**

Hash function: key % 10

Index 0

## **—**

Index 1

## **101**

Index 2

## **—**

Index 3

## **—**

Index 4

## **—**

Index 5

## **105**

Index 6

## **—**

Index 7

## **—**

Index 8

## **—**

Index 9

## **—**

101 is stored at index 1. 105 is stored at index 5.

This is a simplified example to explain the concept. Real hash functions use more sophisticated calculations.

### **What is a hash table?**

A hash table is a data structure that stores information using keys and values.

Example:

| Key | Value |
| --- | ----- |
| 101 | Rahul |
| 102 | Priya |
| 103 | Amit  |

You can retrieve a value using its key.

```
employees.get(101);
```

Output:

```
Rahul
```

### **What is a hash collision?**

A collision occurs when two different keys produce the same hash table index.

Using our simple hash function:

```
function hash(key) {
    return key % 10;
}
```

Consider:

```
101 % 10 = 1
111 % 10 = 1
121 % 10 = 1
```

All three keys map to index `1`.

This is called a hash collision.

Collisions are normal in hash tables. A good hash table must handle them correctly.

### **How are collisions handled?**

Two common techniques are:

**A. Separate Chaining**

Each table position stores a collection of entries.

Example:

```
Index 1 → 101, 111, 121
Index 2 → 102
Index 3 → 103
```

When multiple keys map to the same index, they are stored in the same bucket.

**B. Open Addressing**

If the calculated position is occupied, the hash table searches for another available position.

One common technique is linear probing.

Example:

```
Index 1 → 101
Index 2 → 111
Index 3 → 121
```

If index 1 is occupied, check index 2, then index 3, until an available position is found.

### **Hash table operations and complexity**

| Operation | Average time | Worst case |
| --------- | ------------ | ---------- |
| Insert    | O(1)         | O(n)       |
| Search    | O(1)         | O(n)       |
| Delete    | O(1)         | O(n)       |

Why is the worst case `O(n)`?

If many keys collide into the same bucket, searching might require checking many entries.

Why is the average case `O(1)`?

A well-designed hash table distributes keys across buckets, so operations usually examine only a small number of entries.

### **Interview questions with answers**

**Q1. What is hashing?**

Answer: Hashing converts a key into a hash value using a hash function. This helps store and retrieve data efficiently.

**Q2. What is a hash function?**

Answer: A hash function takes a key as input and calculates a value used to determine its storage location.

**Q3. What is a collision?**

Answer: A collision occurs when two different keys map to the same hash table position.

**Q4. Can collisions be completely avoided?**

Answer: Not in a fixed-size hash table when the possible key space is larger than the available positions. Collision handling is therefore essential.

**Q5. What is separate chaining?**

Answer: It handles collisions by storing multiple entries in the same bucket, commonly using a linked list or another collection.

**Q6. What is linear probing?**

Answer: It is an open-addressing technique. When a position is occupied, the hash table checks the next position until it finds an available one.

**Q7. Why are hash table operations usually O(1)?**

Answer: A good hash function distributes keys effectively, allowing the table to locate entries without scanning the entire collection.

## **Hashing Part 2: JavaScript Map**

Now let's understand `Map`, one of the most important JavaScript data structures for coding interviews.

### **What is a Map?**

A `Map` is a JavaScript data structure that stores data in key-value pairs.

Each key is unique.

Example:

```
const employees = new Map();

employees.set(101, "Rahul");
employees.set(102, "Priya");
employees.set(103, "Amit");

console.log(employees);
```

Conceptually:

```
101 → Rahul
102 → Priya
103 → Amit
```

Here:

- `101`, `102`, `103` are keys.
- `"Rahul"`, `"Priya"`, `"Amit"` are values.

### **Important Map methods**

Let's learn each method with examples.

**A. set()**

Adds a new key-value pair or updates an existing key.

```
const map = new Map();

map.set("name", "Rahul");
map.set("age", 25);

console.log(map);
```

**B. get()**

Retrieves the value associated with a key.

```
console.log(map.get("name"));
```

Output:

```
Rahul
```

If the key does not exist, `get()` returns `undefined`.

**C. has()**

Checks whether a key exists.

```
console.log(map.has("age"));       // true
console.log(map.has("salary"));    // false
```

**D. delete()**

Removes an entry using its key.

```
map.delete("age");

console.log(map.has("age")); // false
```

**E. size**

Returns the number of entries.

```
console.log(map.size);
```

**F. clear()**

Removes every entry.

```
map.clear();

console.log(map.size); // 0
```

### **Duplicate keys in Map**

A Map does not allow duplicate keys.

If you insert the same key again, its value gets updated.

```
const employee = new Map();

employee.set(101, "Rahul");
employee.set(101, "Priya");

console.log(employee.get(101));
```

Output:

```
Priya
```

The Map still contains only one entry.

### **Different data types as keys**

One important advantage of Map is that its keys can have different data types.

```
const map = new Map();

map.set(1, "Number key");
map.set("1", "String key");
map.set(true, "Boolean key");

console.log(map.get(1));
console.log(map.get("1"));
console.log(map.get(true));
```

Output:

```
Number key
String key
Boolean key
```

The number `1` and string `"1"` are different keys.

### **Objects as Map keys**

Map also supports objects as keys.

```
const map = new Map();

const user1 = { id: 101 };
const user2 = { id: 101 };

map.set(user1, "Rahul");
map.set(user2, "Priya");

console.log(map.size);      // 2
console.log(map.get(user1)); // Rahul
console.log(map.get(user2)); // Priya
```

Why does the size equal 2?

Because `user1` and `user2` are two different object references.

Even though their properties are identical, they are separate objects.

Map compares object keys by reference identity, not by comparing their properties.

### **Iterating through a Map**

There are several ways to iterate over a Map.

**Method 1: for...of**

```
const employees = new Map([
    [101, "Rahul"],
    [102, "Priya"],
    [103, "Amit"]
]);

for (const [id, name] of employees) {
    console.log(id, name);
}
```

Output:

```
101 Rahul
102 Priya
103 Amit
```

**Method 2: keys()**

```
for (const id of employees.keys()) {
    console.log(id);
}
```

**Method 3: values()**

```
for (const name of employees.values()) {
    console.log(name);
}
```

**Method 4: forEach()**

```
employees.forEach((value, key) => {
    console.log(key, value);
});
```

Important: Map's `forEach()` callback receives the value first and the key second.

### **Map complexity**

| Operation | Average time |
| --------- | ------------ |
| set()     | O(1)         |
| get()     | O(1)         |
| has()     | O(1)         |
| delete()  | O(1)         |
| Iteration | O(n)         |
| clear()   | O(n)         |

These are typical average performance expectations. The ECMAScript specification requires average access times to be sublinear, not specifically O(1).

### **Map vs Object**

Both can store key-value pairs, but they have important differences.

| Feature                      | Map                      | Object                     |
| ---------------------------- | ------------------------ | -------------------------- |
| Keys                         | Any value                | Strings and Symbols        |
| Key uniqueness               | Yes                      | Yes                        |
| Size property                | `map.size`               | No direct size property    |
| Iteration                    | Directly iterable        | Not directly iterable      |
| Insertion order              | Preserved                | Special ordering rules     |
| Prototype                    | No inherited object keys | Has a prototype by default |
| Frequent additions/deletions | Designed for this use    | Also supports them         |

When should you use Map?

- When keys are not limited to strings or symbols.
- When you need frequent additions and deletions.
- When you need easy iteration.
- When you need a reliable entry count using `size`.

When should you use an Object?

- When representing a structured record.
- When defining an employee, product or user.
- When your keys are known property names.

### **Interview questions with answers**

**Q1. What is a Map in JavaScript?**

Answer: Map is a built-in data structure that stores unique keys and their associated values. It preserves insertion order and supports keys of any type.

**Q2. What happens when you insert an existing key?**

Answer: The existing value is replaced. The Map size does not increase.

**Q3. Can two objects with identical properties be separate Map keys?**

Answer: Yes. Objects are compared by reference identity.

**Q4. What does&#x20;**`get()`**&#x20;return when a key is missing?**

Answer: `undefined`.

**Q5. How do you check whether a key exists?**

Answer: Use `map.has(key)`.

**Q6. Does Map preserve insertion order?**

Answer: Yes. Iteration follows the order in which keys were first inserted. Updating an existing key does not move it to the end.

**Q7. Can Map contain an&#x20;**`undefined`**&#x20;value?**

Answer: Yes.

```
const map = new Map();

map.set("salary", undefined);

console.log(map.has("salary")); // true
console.log(map.get("salary")); // undefined
```

This is why `has()` is useful when you need to distinguish a missing key from a key whose value is `undefined`.

**Q8. What is the difference between&#x20;**`map.delete(key)`**&#x20;and&#x20;**`map.clear()`**?**

Answer:

- `delete(key)` removes one entry.
- `clear()` removes all entries.

### **Practical coding example: Employee frequency**

Suppose you receive employee department names and need to count employees in each department.

Input:

```
const departments = [
    "IT",
    "HR",
    "IT",
    "Finance",
    "HR",
    "IT"
];
```

Solution:

```

function countDepartments(departments) {
    const frequency = new Map();

    for (const department of departments) {
        frequency.set(
            department,
            (frequency.get(department) || 0) + 1
        );
    }

    return frequency;
}

const result = countDepartments([
    "IT",
    "HR",
    "IT",
    "Finance",
    "HR",
    "IT"
]);

console.log(result);

```

Output:

```
IT       → 3
HR       → 2
Finance  → 1
```

Dry run:

| Department | Previous count | New count |
| ---------- | -------------- | --------- |
| IT         | 0              | 1         |
| HR         | 0              | 1         |
| IT         | 1              | 2         |
| Finance    | 0              | 1         |
| HR         | 1              | 2         |
| IT         | 2              | 3         |

Complexity:

- Time: O(n).
- Auxiliary space: O(d), where `d` is the number of distinct departments.

The expression:

```
frequency.get(department) || 0
```

means:

- Get the existing count.
- If no truthy count exists, use zero.
- Add one.

## **Hashing Part 3: JavaScript Set**

### **What is a Set?**

A `Set` is a JavaScript data structure that stores unique values.

It does not allow duplicate values.

Example:

```
const numbers = new Set();

numbers.add(10);
numbers.add(20);
numbers.add(30);
numbers.add(10);

console.log(numbers);
```

Output:

```
Set(3) {10, 20, 30}
```

We added `10` twice, but Set stored it only once.

### **Important Set methods**

**A. add()**

Adds a value to the Set.

```
const set = new Set();

set.add(10);
set.add(20);
set.add(30);
```

**B. has()**

Checks whether a value exists.

```
console.log(set.has(20)); // true
console.log(set.has(50)); // false
```

**C. delete()**

Removes a particular value.

```
set.delete(20);

console.log(set.has(20)); // false
```

**D. size**

Returns the number of unique values.

```
console.log(set.size); // 2
```

**E. clear()**

Removes all values.

```
set.clear();

console.log(set.size); // 0
```

### **Creating a Set from an array**

This is one of the most common interview techniques.

```
const numbers = [10, 20, 10, 30, 20, 40];

const uniqueNumbers = new Set(numbers);

console.log(uniqueNumbers);
```

Output:

```
Set(4) {10, 20, 30, 40}
```

Convert the Set back into an array:

```
const result = [...uniqueNumbers];

console.log(result);
```

Output:

```
[10, 20, 30, 40]
```

You can also write:

```
const result = Array.from(new Set(numbers));
```

Both approaches remove duplicates while preserving the first occurrence order.

### **Iterating through a Set**

**Using for...of**

```
const fruits = new Set(["Apple", "Banana", "Mango"]);

for (const fruit of fruits) {
    console.log(fruit);
}
```

**Using forEach()**

```
fruits.forEach((fruit) => {
    console.log(fruit);
});
```

Set preserves insertion order during iteration.

### **How does Set identify duplicates?**

Set uses SameValueZero equality.

For common primitive values:

```
const set = new Set();

set.add(10);
set.add(10);

set.add("hello");
set.add("hello");

console.log(set.size); // 2
```

Important cases:

```
const values = new Set();

values.add(NaN);
values.add(NaN);

console.log(values.size); // 1
```

`NaN` is treated as equal to itself for Set membership.

For objects, Set compares references:

```
const set = new Set();

set.add({ id: 1 });
set.add({ id: 1 });

console.log(set.size); // 2
```

These are two different object references, so both are stored.

### **Set complexity**

| Operation | Average time |
| --------- | ------------ |
| add()     | O(1)         |
| has()     | O(1)         |
| delete()  | O(1)         |
| Iteration | O(n)         |
| clear()   | O(n)         |

These are typical average performance expectations. JavaScript specifies sublinear average access time for Set, not a strict O(1) guarantee.

### **Map vs Set**

| Feature               | Map             | Set               |
| --------------------- | --------------- | ----------------- |
| Stores                | Key-value pairs | Unique values     |
| Duplicate keys/values | Keys are unique | Values are unique |
| Add data              | `set()`         | `add()`           |
| Retrieve data         | `get()`         | No get method     |
| Check existence       | `has()`         | `has()`           |
| Delete                | `delete()`      | `delete()`        |
| Count                 | `size`          | `size`            |

Remember:

- Use Map when you need to associate a value with a key.
- Use Set when you need to track unique values.

## **Interview coding problems**

### **Problem 1: Remove duplicates from an array**

Input:

```
[1, 2, 2, 3, 4, 4, 5]
```

Expected output:

```
[1, 2, 3, 4, 5]
```

Brute-force approach:

Check every element against the elements already collected.

This takes O(n²) time in a straightforward implementation.

Optimized approach using Set:

```
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
```

Output:

```
[1, 2, 3, 4, 5]
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n), including the Set. Output also requires O(n).

### **Problem 2: Find whether an array contains duplicates**

Input:

```
[10, 20, 30, 20, 40]
```

Output:

```
true
```

Approach:

- Create an empty Set.
- Visit each element.
- If the Set already contains the element, return `true`.
- Otherwise, add the element.
- If the loop finishes, return `false`.

```
function containsDuplicate(arr) {
    const seen = new Set();

    for (const num of arr) {
        if (seen.has(num)) {
            return true;
        }

        seen.add(num);
    }

    return false;
}

console.log(containsDuplicate([10, 20, 30, 20, 40]));
console.log(containsDuplicate([10, 20, 30, 40]));
```

Output:

```
true
false
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

### **Problem 3: Find the intersection of two arrays**

Intersection means values present in both arrays.

Input:

```
const arr1 = [1, 2, 2, 3, 4];
const arr2 = [2, 3, 5, 6];
```

Expected output:

```
[2, 3]
```

Solution:

```
function intersection(arr1, arr2) {
    const set1 = new Set(arr1);
    const result = new Set();

    for (const num of arr2) {
        if (set1.has(num)) {
            result.add(num);
        }
    }

    return [...result];
}

console.log(intersection(
    [1, 2, 2, 3, 4],
    [2, 3, 5, 6]
));
```

Output:

```
[2, 3]
```

Why use a second Set?

Because the result should contain each common value only once.

Complexity:

- Time: O(n + m) expected.
- Auxiliary space: O(n + m), including the result Set.

### **Problem 4: Check whether two arrays contain the same unique values**

Input:

```
const arr1 = [1, 2, 3, 3];
const arr2 = [3, 2, 1];
```

Output:

```
true
```

Solution:

```
function sameUniqueValues(arr1, arr2) {
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);

    if (set1.size !== set2.size) {
        return false;
    }

    for (const value of set1) {
        if (!set2.has(value)) {
            return false;
        }
    }

    return true;
}

console.log(sameUniqueValues(
    [1, 2, 3, 3],
    [3, 2, 1]
));
```

Output:

```
true
```

Complexity:

- Time: O(n + m) expected.
- Auxiliary space: O(n + m).

Note: This checks unique-value membership, not frequency. For example, `[1, 1, 2]` and `[1, 2, 2]` would also return `true`.

## **Interview questions with answers**

**Q1. What is a Set?**

Answer: A Set is a collection of unique values. It does not store duplicate values.

**Q2. How do you remove duplicates from an array?**

Answer: Convert the array into a Set and spread it back into an array.

```
const unique = [...new Set(arr)];
```

**Q3. Does Set preserve insertion order?**

Answer: Yes. It preserves the order in which unique values were first added.

**Q4. Can Set store different data types?**

Answer: Yes. It supports numbers, strings, booleans, objects, arrays, functions and other values.

**Q5. What is the difference between&#x20;**`delete()`**&#x20;and&#x20;**`clear()`**?**

Answer: `delete()` removes one value. `clear()` removes every value.

**Q6. Can a Set contain two objects with identical properties?**

Answer: Yes, if they are different object references.

**Q7. When should you use Set instead of Map?**

Answer: Use Set when you need to track unique values or quickly check whether a value has already appeared.

**Q8. What is the average lookup complexity of Set?**

Answer: Typically O(1). The JavaScript specification requires sublinear average access time.

## **Map or Set? Choose the right one**

| Problem                                | Best choice |
| -------------------------------------- | ----------- |
| Count character frequencies            | Map         |
| Count department employees             | Map         |
| Find duplicate numbers                 | Set         |
| Remove duplicate values                | Set         |
| Find two numbers with a target sum     | Map         |
| Check whether a value exists           | Set         |
| Store employee ID and employee details | Map         |

## **Hashing Part 4: Important Interview Patterns**

Now we'll use Map and Set to solve common coding interview problems.

These patterns are important because they help replace repeated searching with efficient lookups.

### **Frequency counting using Map**

Frequency counting means calculating how many times each element appears.

Example:

```
const arr = [1, 2, 2, 3, 1, 2, 4];
```

Expected result:

```
1 → 2 times
2 → 3 times
3 → 1 time
4 → 1 time
```

**Solution**

```

function countFrequency(arr) {
    const frequency = new Map();

    for (const num of arr) {
        frequency.set(
            num,
            (frequency.get(num) || 0) + 1
        );
    }

    return frequency;
}

const result = countFrequency([1, 2, 2, 3, 1, 2, 4]);

console.log(result);

```

**Dry run**

| Current number | Map after processing       |
| -------------- | -------------------------- |
| 1              | 1 → 1                      |
| 2              | 1 → 1, 2 → 1               |
| 2              | 1 → 1, 2 → 2               |
| 3              | 1 → 1, 2 → 2, 3 → 1        |
| 1              | 1 → 2, 2 → 2, 3 → 1        |
| 2              | 1 → 2, 2 → 3, 3 → 1        |
| 4              | 1 → 2, 2 → 3, 3 → 1, 4 → 1 |

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct elements.

### **Two Sum using Map**

Important interview problem

Problem:

Given an array of numbers and a target, return the indices of two numbers whose sum equals the target.

Input:

```
nums = [2, 7, 11, 15];
target = 9;
```

Output:

```
[0, 1]
```

Because:

```
nums[0] + nums[1]
2 + 7 = 9
```

**Approach 1: Brute force**

Check every possible pair.

```

function twoSumBrute(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}

```

Complexity:

- Time: O(n²).
- Auxiliary space: O(1).

**Approach 2: Optimized using Map**

Instead of searching for the second number repeatedly, calculate the number you need.

Formula:

needed = target - currentNumber

For each number:

1. Calculate `needed`.
2. Check whether `needed` exists in Map.
3. If it exists, return both indices.
4. Otherwise, store the current number and its index.

```

function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];

        if (map.has(needed)) {
            return [map.get(needed), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));

```

Output:

```
[0, 1]
```

**Dry run**

| Index | Number | Needed | Map before checking | Action                 |
| ----- | ------ | ------ | ------------------- | ---------------------- |
| 0     | 2      | 7      | Empty               | Store 2 → 0            |
| 1     | 7      | 2      | 2 → 0               | Found 2, return [0, 1] |

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

Important: We check the Map before inserting the current number. This prevents using the same element twice.

### **First non-repeating character**

Problem:

Find the first character that appears exactly once.

Input:

```
"swiss"
```

Output:

```
w
```

Frequency:

```
s → 3
w → 1
i → 1
```

Both `w` and `i` appear once, but `w` occurs first.

**Solution**

```

function firstUniqueCharacter(str) {
    const frequency = new Map();

    // First pass: count characters
    for (const char of str) {
        frequency.set(
            char,
            (frequency.get(char) || 0) + 1
        );
    }

    // Second pass: find first character with count 1
    for (const char of str) {
        if (frequency.get(char) === 1) {
            return char;
        }
    }

    return null;
}

console.log(firstUniqueCharacter("swiss"));

```

Output:

```
w
```

Why two loops?

- First loop counts every character.
- Second loop preserves the original order and finds the first character with frequency 1.

Complexity:

- Time: O(n).
- Auxiliary space: O(d), where d is the number of distinct characters.

### **Group Anagrams**

Common interview problem

Problem:

Group words that contain the same characters in different orders.

Input:

```
["eat", "tea", "tan", "ate", "nat", "bat"]
```

Expected output:

```
[
    ["eat", "tea", "ate"],
    ["tan", "nat"],
    ["bat"]
]
```

Why are `eat`, `tea` and `ate` anagrams?

They contain the same characters with the same frequencies.

**Approach**

Sort the characters in each word.

```
eat → aet
tea → aet
ate → aet

tan → ant
nat → ant

bat → abt
```

Words with the same sorted form belong in the same group.

**Solution**

```

function groupAnagrams(words) {
    const map = new Map();

    for (const word of words) {
        const key = word
            .split("")
            .sort()
            .join("");

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(word);
    }

    return [...map.values()];
}

console.log(
    groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
);

```

**Dry run**

| Word | Sorted key | Group         |
| ---- | ---------- | ------------- |
| eat  | aet        | eat           |
| tea  | aet        | eat, tea      |
| tan  | ant        | tan           |
| ate  | aet        | eat, tea, ate |
| nat  | ant        | tan, nat      |
| bat  | abt        | bat           |

Complexity:

Let:

- n = number of words.
- k = maximum word length.

Sorting each word takes O(k log k).

Total time: O(n × k log k).

Space: O(n × k) for the stored groups and keys.

### **Longest Consecutive Sequence**

Important Google-style DSA problem

Problem:

Find the length of the longest sequence of consecutive integers.

Input:

```
[100, 4, 200, 1, 3, 2]
```

Output:

```
4
```

Because the longest consecutive sequence is:

```
1, 2, 3, 4
```

Notice that these numbers do not need to appear next to each other in the original array.

**Brute-force approach**

For every number, keep checking whether the next consecutive number exists in the array.

Using `includes()` repeatedly takes O(n²) time in the worst case.

**Optimized approach using Set**

1. Store all numbers in a Set.
2. For each number, check whether its previous number exists.
3. If the previous number exists, skip it. This number is not the start of a sequence.
4. If the previous number does not exist, start counting consecutive numbers.
5. Update the maximum length.

**Solution**

```

function longestConsecutive(nums) {
    const set = new Set(nums);
    let longest = 0;

    for (const num of set) {
        // Only start counting at the beginning
        // of a consecutive sequence.
        if (!set.has(num - 1)) {
            let current = num;
            let count = 1;

            while (set.has(current + 1)) {
                current++;
                count++;
            }

            longest = Math.max(longest, count);
        }
    }

    return longest;
}

console.log(
    longestConsecutive([100, 4, 200, 1, 3, 2])
);

```

Output:

```
4
```

**Dry run**

Set contains:

```
{100, 4, 200, 1, 3, 2}
```

| Number | Previous number exists? | Action              |
| ------ | ----------------------- | ------------------- |
| 100    | No                      | Sequence length = 1 |
| 4      | Yes, 3 exists           | Skip                |
| 200    | No                      | Sequence length = 1 |
| 1      | No                      | Count 1, 2, 3, 4    |
| 3      | Yes, 2 exists           | Skip                |
| 2      | Yes, 1 exists           | Skip                |

Longest sequence:

```
1 → 2 → 3 → 4
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

Each consecutive sequence is counted only from its starting number. This avoids repeatedly counting the same sequence.

## **More interview questions with answers**

**Q1. Why is Two Sum efficient with Map?**

Answer: Map stores previously visited numbers and their indices. We check the required complement in expected O(1) time instead of scanning the array again.

**Q2. Why does First Non-Repeating Character need two passes?**

Answer: The first pass calculates all character frequencies. The second pass finds the first character with frequency one while preserving original order.

**Q3. Why do we sort words in Group Anagrams?**

Answer: Sorting produces the same key for words containing the same characters. We use that key to group anagrams.

**Q4. Why do we use Set for Longest Consecutive Sequence?**

Answer: Set provides efficient membership checks. It avoids sorting and repeated linear searches.

**Q5. Why do we skip numbers whose previous number exists?**

Answer: Such numbers are not the beginning of a consecutive sequence. Starting only at sequence beginnings prevents unnecessary repeated counting.

**Q6. What is the difference between frequency counting and duplicate detection?**

Answer:

- Frequency counting records how many times each value appears.
- Duplicate detection only checks whether a value appears more than once.

## **Quick complexity comparison**

| Problem                      | Technique     | Expected time |
| ---------------------------- | ------------- | ------------- |
| Frequency counting           | Map           | O(n)          |
| Two Sum                      | Map           | O(n)          |
| First unique character       | Map           | O(n)          |
| Group Anagrams               | Map + sorting | O(nk log k)   |
| Longest Consecutive Sequence | Set           | O(n)          |
| Duplicate detection          | Set           | O(n)          |
| Array intersection           | Set           | O(n + m)      |


## **Day 1: Problem-Solving Patterns**

Before learning more coding problems, you need to understand how to approach an interview problem.

A good developer does not immediately start writing code. First, they understand the problem, identify a straightforward solution, analyze its complexity, and then improve it.

## **Part 1: Brute Force vs Optimized Approach**

### ** What is brute force?**

Brute force means solving a problem using the most straightforward method, even if it is not efficient.

Example: Find whether an array contains two numbers whose sum equals a target.

Input:

```
nums = [2, 7, 11, 15];
target = 9;
```

Brute-force solution:

```

function twoSumBrute(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}

```

How does it work?

- Select the first number.
- Compare it with every number after it.
- Repeat for the remaining numbers.
- Return the pair when their sum matches the target.

Complexity:

- Time: O(n²).
- Auxiliary space: O(1).

### **2. What is an optimized approach?**

An optimized approach improves time or space complexity by avoiding unnecessary operations.

For the same Two Sum problem, use a Map.

```

function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];

        if (map.has(needed)) {
            return [map.get(needed), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

### **3. Compare both approaches**

| Factor                | Brute force  | Optimized     |
| --------------------- | ------------ | ------------- |
| Time                  | O(n²)        | O(n) expected |
| Extra space           | O(1)         | O(n)          |
| Technique             | Nested loops | Hash Map      |
| Speed for large input | Slower       | Faster        |

For 10,000 elements:

- Brute force might examine roughly 50 million pairs.
- Optimized approach visits around 10,000 elements.

The optimized solution uses more memory but saves time.

Remember: An optimized solution does not always mean minimum time and minimum space simultaneously. You often trade one for the other.

## **Part 2: Two Pointers Pattern**

### **What are two pointers?**

Two pointers means using two variables to track positions in a data structure.

Usually, we use two indexes in an array or string.

Common arrangements:

**Opposite direction**

Left pointer

Right pointer

**10**

L

**20**



**30**



**40**



**50**

R

Start from opposite ends and move towards the center.

**Same direction**

Slow pointer

Fast pointer

**10**



**20**

S

**30**



**40**

F

**50**



Both pointers move forward, often at different speeds.

### **Problem: Reverse an array**

Input:

```
[10, 20, 30, 40, 50]
```

Output:

```
[50, 40, 30, 20, 10]
```

Brute-force approach:

Create a new array and copy elements from the end to the beginning.

Time: O(n).

Extra space: O(n).

Optimized approach: Two pointers.

- `left` starts at index 0.
- `right` starts at the last index.
- Swap their values.
- Move left forward and right backward.
- Stop when left is no longer smaller than right.

```

function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }

    return arr;
}

console.log(reverseArray([10, 20, 30, 40, 50]));

```

Dry run:

| Step    | Left | Right | Array            |
| ------- | ---- | ----- | ---------------- |
| Initial | 0    | 4     | [10,20,30,40,50] |
| Swap    | 0    | 4     | [50,20,30,40,10] |
| Swap    | 1    | 3     | [50,40,30,20,10] |
| Stop    | 2    | 2     | [50,40,30,20,10] |

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This is an in-place solution because it modifies the original array.

### **Problem: Check whether a string is a palindrome**

A palindrome reads the same forward and backward.

Examples:

- `madam` → palindrome.
- `level` → palindrome.
- `hello` → not a palindrome.

Solution:

```

function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

```

Output:

```
true
false
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This version is case-sensitive and considers spaces and punctuation. We can normalize the string if the problem requires ignoring them.

### **Problem: Two Sum in a sorted array**

Input:

```
nums = [1, 2, 4, 6, 8, 9];
target = 10;
```

Output:

```
[1, 4]
```

Because:

```
nums[1] + nums[4] = 2 + 8 = 10
```

Solution using two pointers:

```

function twoSumSorted(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const sum = nums[left] + nums[right];

        if (sum === target) {
            return [left, right];
        }

        if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return [];
}

console.log(twoSumSorted([1, 2, 4, 6, 8, 9], 10));

```

Dry run:

| Left value | Right value | Sum | Action                  |
| ---------- | ----------- | --- | ----------------------- |
| 1          | 9           | 10  | Found? Wait, 1 + 9 = 10 |

Output:

```
[0, 5]
```

The first comparison already finds the target. The earlier example `[1, 4]` was another valid pair, but this implementation returns the first pair it encounters from the ends.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Why does this work?

The array is sorted.

- If the sum is too small, move left forward to get a larger value.
- If the sum is too large, move right backward to get a smaller value.

This strategy depends on sorted input.

### **Problem: Remove duplicates from a sorted array**

Input:

```
[1, 1, 2, 2, 3, 4, 4]
```

Expected unique values:

```
[1, 2, 3, 4]
```

Use two pointers:

- `i` tracks the position of the last unique element.
- `j` scans the array.
- When `arr[j]` differs from `arr[i]`, advance `i` and copy the new value.

```

function removeDuplicates(arr) {
    if (arr.length === 0) {
        return 0;
    }

    let i = 0;

    for (let j = 1; j < arr.length; j++) {
        if (arr[j] !== arr[i]) {
            i++;
            arr[i] = arr[j];
        }
    }

    return i + 1;
}

const nums = [1, 1, 2, 2, 3, 4, 4];
const length = removeDuplicates(nums);

console.log(length);
console.log(nums.slice(0, length));

```

Output:

```
4
[1, 2, 3, 4]
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Important: This changes the original array. The valid unique values occupy the first `length` positions. The remaining positions are irrelevant.

## **When should you use two pointers?**

Look for these problem characteristics:

- The array is sorted.
- You need to compare elements from opposite ends.
- You need to find pairs or triplets.
- You need to reverse an array or string.
- You need to remove duplicates in-place.
- You need to find a middle position using slow and fast pointers.

Two pointers do not apply to every array problem. Identify why moving one pointer is safe before using the technique.

## **Interview questions with answers**

**Q1. What is the two pointers technique?**

Answer: It uses two indexes to process an array or string efficiently, often avoiding nested loops.

**Q2. Why is two pointers useful for sorted arrays?**

Answer: Sorting gives us information about the direction in which values increase or decrease. We use that information to move one pointer without checking every pair.

**Q3. What is an in-place algorithm?**

Answer: An algorithm that modifies the input directly and uses only a small amount of extra memory, rather than creating another data structure proportional to the input size.

**Q4. What is the difference between opposite-direction and same-direction pointers?**

Answer:

- Opposite-direction pointers start at different ends and move towards each other.
- Same-direction pointers move forward, often at different speeds or for different purposes.

**Q5. Can two pointers work on an unsorted array?**

Answer: Yes, for problems such as reversing an array. But the sorted Two Sum technique relies on sorted input.

## **Part 2: Sliding Window Technique**

Sliding Window is one of the most important DSA patterns for array and string problems.

It helps you avoid repeatedly calculating results for overlapping portions of an array.

### **What is a sliding window?**

A sliding window is a continuous section of an array or string.

You move this section across the input to process different groups of elements.

Example:

```
const arr = [2, 4, 1, 7, 3, 6];
```

Suppose you need the sum of every three consecutive elements.

The windows are:

**Window 1**

**2**

**4**

**1**

**7**

**3**

**6**

2 + 4 + 1 = 7

**Window 2**

**2**

**4**

**1**

**7**

**3**

**6**

4 + 1 + 7 = 12

**Window 3**

**2**

**4**

**1**

**7**

**3**

**6**

1 + 7 + 3 = 11

**Window 4**

**2**

**4**

**1**

**7**

**3**

**6**

7 + 3 + 6 = 16

Instead of calculating every window from scratch, we reuse the previous window's result.

That is the main idea behind Sliding Window.

There are two major types:

1. Fixed-size sliding window.
2. Variable-size sliding window.

## **Fixed-size Sliding Window**

The window size remains constant.

For example:

- Sum of every 3 consecutive elements.
- Maximum sum of K consecutive elements.
- Average of every K consecutive elements.
- Maximum or minimum in each window.

### **Problem 1: Maximum sum of K consecutive elements**

Input:

```
nums = [2, 1, 5, 1, 3, 2];
k = 3;
```

Expected output:

```
9
```

Explanation:

```
Window 1: 2 + 1 + 5 = 8
Window 2: 1 + 5 + 1 = 7
Window 3: 5 + 1 + 3 = 9
Window 4: 1 + 3 + 2 = 6
```

Maximum sum = 9.

### **Approach 1: Brute force**

Calculate the sum of every window separately.

```

function maxSumBrute(nums, k) {
    let maxSum = -Infinity;

    for (let i = 0; i <= nums.length - k; i++) {
        let sum = 0;

        for (let j = i; j < i + k; j++) {
            sum += nums[j];
        }

        maxSum = Math.max(maxSum, sum);
    }

    return maxSum;
}

```

Complexity:

- Time: O(n × k).
- Auxiliary space: O(1).

Why O(n × k)?

- There are approximately n windows.
- Each window takes k operations to calculate.

### **Approach 2: Optimized Sliding Window**

Instead of recalculating the entire sum:

1. Calculate the first window sum.
2. Remove the element leaving the window.
3. Add the new element entering the window.
4. Update the maximum sum.

Formula:

\\[ NewSum = OldSum - Outgoing + Incoming \\]

```

function maxSum(nums, k) {
    if (k <= 0 || k > nums.length) {
        return null;
    }

    let windowSum = 0;

    // Calculate the first window
    for (let i = 0; i < k; i++) {
        windowSum += nums[i];
    }

    let maxSum = windowSum;

    // Slide the window
    for (let i = k; i < nums.length; i++) {
        windowSum += nums[i] - nums[i - k];

        maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum;
}

console.log(maxSum([2, 1, 5, 1, 3, 2], 3));

```

Output:

```
9
```

### **Dry run**

Initial window:

```
2 + 1 + 5 = 8
```

| Incoming | Outgoing | New sum | Maximum |
| -------- | -------- | ------- | ------- |
| Initial  |          | 8       | 8       |
| 1        | 2        | 7       | 8       |
| 3        | 1        | 9       | 9       |
| 2        | 5        | 6       | 9       |

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This is better than brute force because each new window takes constant time to update.

## **Variable-size Sliding Window**

Here, the window size changes based on a condition.

You generally use two pointers:

- `left`: beginning of the window.
- `right`: end of the window.

The right pointer expands the window. The left pointer shrinks it when the condition requires it.

### **Problem 2: Longest subarray with sum at most K**

Input:

```
nums = [1, 2, 1, 1, 1, 3];
k = 4;
```

Expected output:

```
3
```

Explanation:

Some valid subarrays are:

```
[1, 2, 1]       Sum = 4, length = 3
[2, 1, 1]       Sum = 4, length = 3
[1, 1, 1]       Sum = 3, length = 3
```

The maximum valid length is 3.

This example uses positive numbers.

### **Approach**

1. Start with `left = 0`.
2. Move `right` forward and add each number to the window sum.
3. If the sum exceeds K, move `left` forward and subtract outgoing elements.
4. Update the maximum window length.

```

function longestSubarray(nums, k) {
    let left = 0;
    let sum = 0;
    let maxLength = 0;

    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];

        while (sum > k && left <= right) {
            sum -= nums[left];
            left++;
        }

        maxLength = Math.max(
            maxLength,
            right - left + 1
        );
    }

    return maxLength;
}

console.log(longestSubarray([1, 2, 1, 1, 1, 3], 4));

```

Output:

```
3
```

### **Dry run**

| Right value | Window after adjustment | Sum | Length |
| ----------- | ----------------------- | --- | ------ |
| 1           | [1]                     | 1   | 1      |
| 2           | [1,2]                   | 3   | 2      |
| 1           | [1,2,1]                 | 4   | 3      |
| 1           | [2,1,1]                 | 4   | 3      |
| 1           | [1,1,1]                 | 3   | 3      |
| 3           | [3]                     | 3   | 1      |

Final answer = 3.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Why is the time complexity O(n), even though there is a nested `while` loop?

Because each element enters the window once and leaves it at most once. Across the entire algorithm, both pointers move at most n times each.

Important limitation: This approach relies on non-negative numbers. With negative numbers, removing elements from the left does not reliably restore the condition. We need a different technique for such inputs.

## **Problem: Longest substring without repeating characters**

Frequently asked interview problem

Input:

```
"abcabcbb"
```

Output:

```
3
```

Explanation:

The longest substring without repeated characters is:

```
"abc"
```

Its length is 3.

### **Approach using Set and Sliding Window**

1. Create an empty Set.
2. Expand the window using `right`.
3. If the new character already exists, remove characters from the left until the duplicate disappears.
4. Add the new character.
5. Update the maximum length.

```

function longestUniqueSubstring(str) {
    const set = new Set();

    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < str.length; right++) {
        while (set.has(str[right])) {
            set.delete(str[left]);
            left++;
        }

        set.add(str[right]);

        maxLength = Math.max(
            maxLength,
            right - left + 1
        );
    }

    return maxLength;
}

console.log(longestUniqueSubstring("abcabcbb"));

```

Output:

```
3
```

### **Dry run**

| Character added | Current valid window | Maximum |
| --------------- | -------------------- | ------- |
| a               | a                    | 1       |
| b               | ab                   | 2       |
| c               | abc                  | 3       |
| a               | bca                  | 3       |
| b               | cab                  | 3       |
| c               | abc                  | 3       |
| b               | cb                   | 3       |
| b               | b                    | 3       |

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct characters in the window's possible character set.

## **Fixed vs Variable Sliding Window**

| Feature         | Fixed-size                | Variable-size            |
| --------------- | ------------------------- | ------------------------ |
| Window size     | Constant                  | Changes                  |
| Expansion       | Moves forward             | Moves right              |
| Shrinking       | Usually automatic         | Based on a condition     |
| Typical problem | Maximum sum of K elements | Longest valid substring  |
| Example         | K consecutive elements    | Longest unique substring |

## **How to identify Sliding Window problems**

Look for phrases such as:

- Consecutive elements.
- Contiguous subarray.
- Substring.
- Maximum sum of K elements.
- Minimum length satisfying a condition.
- Longest substring without repeating characters.
- Every window of size K.

Remember: Sliding Window usually applies to contiguous sections. It does not automatically apply to problems involving arbitrary, non-contiguous subsequences.

## **Interview questions with answers**

**Q1. What is Sliding Window?**

Answer: It is a technique that processes a continuous section of an array or string by moving its boundaries, often reusing previous calculations.

**Q2. What are the two main types?**

Answer:

- Fixed-size Sliding Window.
- Variable-size Sliding Window.

**Q3. Why is Sliding Window faster than brute force?**

Answer: It avoids recalculating overlapping sections. It updates the current window using only the elements entering and leaving it.

**Q4. Why is a nested while loop still O(n) in these examples?**

Answer: Each pointer moves forward at most n times. Every element enters and leaves the window at most once.

**Q5. Does variable-size Sliding Window work with negative numbers?**

Answer: Not automatically. Many sum-based window techniques rely on non-negative numbers. Negative values break the assumption that expanding always increases the sum and shrinking always decreases it.

**Q6. What is the difference between a substring and a subsequence?**

Answer:

- Substring: Characters must be contiguous.
- Subsequence: Characters retain their original order, but they do not need to be contiguous.

Example for `"ABCDE"`:

- `"BCD"` is a substring.
- `"ACE"` is a subsequence.


## **Part 3: Prefix Sum Technique**

Prefix Sum is an important technique for solving array problems efficiently.

It is especially useful when you need to calculate the sum of multiple continuous ranges or find subarrays with a particular sum.

### **What is Prefix Sum?**

Prefix Sum is the cumulative sum of array elements from the beginning up to a particular index.

Example:

```
const arr = [2, 4, 1, 5, 3];
```

Calculate the running sum:

| Index | Element | Prefix Sum |
| ----- | ------- | ---------- |
| 0     | 2       | 2          |
| 1     | 4       | 6          |
| 2     | 1       | 7          |
| 3     | 5       | 12         |
| 4     | 3       | 15         |

The Prefix Sum array becomes:

```
[2, 6, 7, 12, 15]
```

How do we calculate it?

prefix[i] = prefix[i-1] + arr[i]

For the first element:

prefix[0] = arr[0]

### **Creating a Prefix Sum array**

Let's implement it.

```

function buildPrefixSum(arr) {
    const prefix = [];

    prefix[0] = arr[0];

    for (let i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}

console.log(buildPrefixSum([2, 4, 1, 5, 3]));

```

Output:

```
[2, 6, 7, 12, 15]
```

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

For an empty input, production code should return an empty prefix array before assigning index 0.

### **Range Sum Query**

Problem:

Given an array, calculate the sum between two indexes `L` and `R`, inclusive.

Input:

```
arr = [2, 4, 1, 5, 3];

L = 1;
R = 3;
```

Expected output:

```
10
```

Because:

4 + 1 + 5 = 10

**Approach 1: Brute force**

Loop from L to R and calculate the sum.

```

function rangeSumBrute(arr, L, R) {
    let sum = 0;

    for (let i = L; i <= R; i++) {
        sum += arr[i];
    }

    return sum;
}

```

Complexity:

- Time per query: O(n) worst case.
- Auxiliary space: O(1).

**Approach 2: Prefix Sum**

We already have:

```
Array:       [2, 4, 1, 5, 3]
Prefix Sum:  [2, 6, 7, 12, 15]
```

Formula:

RangeSum(L,R)=prefix[R]-prefix[L-1]

Why?

`prefix[R]` includes everything from index 0 to R.

We subtract the sum before L.

For L = 1 and R = 3:

12-2=10

Special case: When L = 0, there is nothing before the range, so the answer is simply `prefix[R]`.

A cleaner implementation uses an extra zero at the beginning.

```

function buildPrefixSum(arr) {
    const prefix = new Array(arr.length + 1).fill(0);

    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    return prefix;
}

function rangeSum(prefix, L, R) {
    return prefix[R + 1] - prefix[L];
}

const arr = [2, 4, 1, 5, 3];

const prefix = buildPrefixSum(arr);

console.log(rangeSum(prefix, 1, 3));
console.log(rangeSum(prefix, 0, 2));

```

Output:

```
10
7
```

Why use an extra zero?

Our Prefix Sum array becomes:

```
Index:       0  1  2  3   4   5
Prefix:      0  2  6  7  12  15
```

Now the formula works for every valid range:

RangeSum(L,R)=prefix[R+1]-prefix[L]

Complexity:

| Operation          | Time           |
| ------------------ | -------------- |
| Build prefix array | O(n)           |
| Each range query   | O(1)           |
| q range queries    | O(n + q) total |

This is especially useful when you need to answer many range-sum queries on the same array.

## **Problem: Find a subarray with sum K**

Problem:

Given an array of positive integers and a target K, determine whether a contiguous subarray has sum K.

Input:

```
nums = [1, 2, 3, 7, 5];
k = 12;
```

Output:

```
true
```

Because:

```
[2, 3, 7] = 12
```

### **Approach 1: Brute force**

Try every possible starting position and calculate subarray sums.

```

function subarraySumBrute(nums, k) {
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;

        for (let j = i; j < nums.length; j++) {
            sum += nums[j];

            if (sum === k) {
                return true;
            }
        }
    }

    return false;
}

```

Complexity:

- Time: O(n²).
- Auxiliary space: O(1).

### **Approach 2: Prefix Sum + Hash Set**

We can solve a more general version using Prefix Sum and Set.

Let:

currentPrefix = sum(0 to  i)

If a previous prefix sum equals:

currentPrefix-k

then the elements between those two prefix positions have sum K.

Implementation:

```

function subarraySumExists(nums, k) {
    const seen = new Set([0]);

    let prefixSum = 0;

    for (const num of nums) {
        prefixSum += num;

        if (seen.has(prefixSum - k)) {
            return true;
        }

        seen.add(prefixSum);
    }

    return false;
}

console.log(subarraySumExists([1, 2, 3, 7, 5], 12));

```

Output:

```
true
```

### **Dry run**

Input:

```
[1, 2, 3, 7, 5]
K = 12
```

Initially:

```
prefixSum = 0
Set = {0}
```

| Number | Prefix sum | Prefix sum - K | Found in Set? |
| ------ | ---------- | -------------- | ------------- |
| 1      | 1          | -11            | No            |
| 2      | 3          | -9             | No            |
| 3      | 6          | -6             | No            |
| 7      | 13         | 1              | Yes           |

We found the required subarray.

The earlier prefix sum was 1. The current prefix sum is 13.

13-1=12

Therefore, the subarray between those prefix positions has sum 12.

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

Important: This Prefix Sum + Set solution works with positive, zero and negative numbers.

## **Problem: Count subarrays with sum K**

This is a more advanced and frequently asked interview problem.

Problem:

Count how many contiguous subarrays have a sum equal to K.

Input:

```
nums = [1, 1, 1];
k = 2;
```

Output:

```
2
```

Explanation:

```
Subarray 1: [1, 1]
Subarray 2: [1, 1]
```

There are two valid subarrays.

### **Approach: Prefix Sum + Map**

Previously, we used a Set to check whether a required prefix sum existed.

Now we need a Map because we need to know how many times each prefix sum occurred.

Formula:

\\[ needed = currentPrefix-k \\]

If that prefix sum occurred before, each occurrence represents one valid subarray ending at the current index.

```

function subarraySum(nums, k) {
    const map = new Map();

    map.set(0, 1);

    let prefixSum = 0;
    let count = 0;

    for (const num of nums) {
        prefixSum += num;

        const needed = prefixSum - k;

        if (map.has(needed)) {
            count += map.get(needed);
        }

        map.set(
            prefixSum,
            (map.get(prefixSum) || 0) + 1
        );
    }

    return count;
}

console.log(subarraySum([1, 1, 1], 2));

```

Output:

```
2
```

### **Understand the code**

Why do we start with:

```
map.set(0, 1);
```

This represents an empty prefix with sum zero.

It allows us to count subarrays starting at index 0.

Why do we write:

```
count += map.get(needed);
```

Because the same prefix sum might have occurred multiple times. Every occurrence creates another valid subarray.

### **Dry run**

Input:

```
nums = [1, 1, 1]
k = 2
```

Initially:

```
Map = {0 → 1}
prefixSum = 0
count = 0
```

| Number | Prefix | Needed | Previous frequency | Count |
| ------ | ------ | ------ | ------------------ | ----- |
| 1      | 1      | -1     | 0                  | 0     |
| 1      | 2      | 0      | 1                  | 1     |
| 1      | 3      | 1      | 1                  | 2     |

Final answer:

```
2
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

## **Prefix Sum vs Sliding Window**

These techniques sometimes solve similar problems, but their assumptions differ.

| Feature          | Prefix Sum                         | Sliding Window                               |
| ---------------- | ---------------------------------- | -------------------------------------------- |
| Main idea        | Store cumulative sums              | Move window boundaries                       |
| Range sum        | O(1) per query after preprocessing | Depends on the window                        |
| Negative numbers | Supported                          | Many sum-based variants do not work directly |
| Extra space      | Usually O(n)                       | Often O(1)                                   |
| Common use       | Range queries, subarray sums       | Contiguous window problems                   |

For example:

- Maximum sum of K consecutive elements: Sliding Window.
- Sum between indexes L and R across many queries: Prefix Sum.
- Count subarrays with sum K, including negative numbers: Prefix Sum + Map.

## **Interview questions with answers**

**Q1. What is Prefix Sum?**

Answer: Prefix Sum stores cumulative sums of array elements. Each position represents the sum from the beginning up to that position.

**Q2. Why do we use Prefix Sum?**

Answer: It allows us to calculate range sums in O(1) time after O(n) preprocessing.

**Q3. What is the range-sum formula?**

Answer:

RangeSum(L,R)=prefix[R+1]-prefix[L]

This formula assumes the prefix array begins with an extra zero.

**Q4. Why initialize the frequency Map with&#x20;**`{0 → 1}`**?**

Answer: It accounts for subarrays starting at index zero.

**Q5. Why use Map instead of Set when counting subarrays with sum K?**

Answer: Map stores the frequency of each prefix sum. Multiple occurrences represent multiple valid subarrays.

**Q6. Does Prefix Sum work with negative numbers?**

Answer: Yes. Prefix Sum + Map works with positive, zero and negative numbers.

**Q7. What is the time complexity of counting subarrays with sum K?**

Answer: O(n) expected time and O(n) auxiliary space.

**Q8. What is the difference between finding and counting subarrays?**

Answer:

- Finding requires identifying a valid subarray or checking whether one exists.
- Counting requires calculating the total number of valid subarrays. Repeated prefix sums matter, so we use frequency counts.

## **Important formulas to remember**

| Concept                  | Formula                              |
| ------------------------ | ------------------------------------ |
| Prefix sum               | `prefix[i+1] = prefix[i] + arr[i]`   |
| Range sum                | `prefix[R+1] - prefix[L]`            |
| Required previous prefix | `currentPrefix - K`                  |
| Count valid subarrays    | Add frequency of `currentPrefix - K` |


## **Part 4: Mixed interview problems**

Now we'll combine the techniques you've learned:

1. Two Pointers
2. Sliding Window
3. Prefix Sum
4. Map and Set

These problems help you identify which approach fits a question.

### **Problem 1: Find a pair with a target sum**

**Question:** Given an unsorted array and a target, return the indices of two numbers whose sum equals the target.

```
const arr = [2, 7, 11, 15];
const target = 9;
```

Expected output:

```
[0, 1]
```

**Approach 1: Brute Force**

Check every possible pair.

```
function twoSumBrute(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}
```

Complexity:

- Time: O(n²)
- Auxiliary space: O(1)

**Approach 2: Using Map**

Store each number and its index.

For every number, calculate the complement:

`complement = target - currentNumber`

Check whether the complement already exists in the Map.

```
function twoSum(arr, target) {
    const map = new Map();

    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(arr[i], i);
    }

    return [];
}
```

Dry run:

| Index | Number | Complement | Map before checking | Action      |
| ----- | ------ | ---------- | ------------------- | ----------- |
| 0     | 2      | 7          | Empty               | Store 2 → 0 |
| 1     | 7      | 2          | 2 → 0               | Found pair  |

Output: `[0, 1]`

Complexity:

- Time: O(n) expected
- Auxiliary space: O(n)

**Interview point:** Why check the complement before storing the current number?

Because otherwise, when the target is twice the current number, the algorithm might incorrectly use the same array element twice.

### **Problem 2: Count subarrays whose sum equals K**

**Question:** Count how many contiguous subarrays have a sum equal to K.

```
const arr = [1, 2, 3];
const k = 3;
```

Expected output:

```
2
```

The matching subarrays are:

- `[1, 2]` → sum 3
- `[3]` → sum 3

**Approach 1: Brute Force**

```
function countSubarraysBrute(arr, k) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        let sum = 0;

        for (let j = i; j < arr.length; j++) {
            sum += arr[j];

            if (sum === k) {
                count++;
            }
        }
    }

    return count;
}
```

Complexity:

- Time: O(n²)
- Auxiliary space: O(1)

**Approach 2: Prefix Sum + Map**

Remember:

If the current prefix sum is `currentSum`, we need an earlier prefix sum equal to:

`currentSum - k`

Why?

subarray sum = current prefix - previous prefix

Therefore:

previous prefix = current prefix - k

```
function countSubarrays(arr, k) {
    const map = new Map();

    map.set(0, 1);

    let prefixSum = 0;
    let count = 0;

    for (const num of arr) {
        prefixSum += num;

        const needed = prefixSum - k;

        if (map.has(needed)) {
            count += map.get(needed);
        }

        map.set(
            prefixSum,
            (map.get(prefixSum) || 0) + 1
        );
    }

    return count;
}
```

Dry run:

| Number | Prefix sum | Needed prefix | Count |
| ------ | ---------- | ------------- | ----- |
| Start  | 0          |               | 0     |
| 1      | 1          | -2            | 0     |
| 2      | 3          | 0             | 1     |
| 3      | 6          | 3             | 2     |

Output: `2`

Why initialize `map.set(0, 1)`?

It represents one prefix sum of zero before the array starts. This allows us to count subarrays starting at index zero.

Complexity:

- Time: O(n) expected
- Auxiliary space: O(n)

**Interview point:** This approach also works with negative numbers. A normal sliding window does not reliably solve this problem when negative numbers are present.

### **Problem 3: Longest subarray with sum K**

**Question:** Find the length of the longest contiguous subarray whose sum equals K.

```
const arr = [10, 5, 2, 7, 1, 9];
const k = 15;
```

Expected output:

```
4
```

The longest matching subarray is:

`[5, 2, 7, 1]`

Its sum is 15 and its length is 4.

**Optimized approach: Prefix Sum + Map**

We store the first index where each prefix sum appears.

If:

`prefixSum - k` exists,

we have found a subarray whose sum equals K.

```
function longestSubarraySumK(arr, k) {
    const map = new Map();

    let prefixSum = 0;
    let maxLength = 0;

    for (let i = 0; i < arr.length; i++) {
        prefixSum += arr[i];

        if (prefixSum === k) {
            maxLength = i + 1;
        }

        const needed = prefixSum - k;

        if (map.has(needed)) {
            const length = i - map.get(needed);
            maxLength = Math.max(maxLength, length);
        }

        if (!map.has(prefixSum)) {
            map.set(prefixSum, i);
        }
    }

    return maxLength;
}
```

Why store only the first occurrence of a prefix sum?

Suppose a prefix sum first appears at index 1 and appears again at index 4.

For a future matching subarray, using index 1 gives a longer subarray than using index 4.

Complexity:

- Time: O(n) expected
- Auxiliary space: O(n)

### **Problem 4: Product of array except self**

**Question:** Return an array where each position contains the product of every other element.

Do not use division.

```
const arr = [1, 2, 3, 4];
```

Expected output:

```
[24, 12, 8, 6]
```

Explanation:

- Index 0: 2 × 3 × 4 = 24
- Index 1: 1 × 3 × 4 = 12
- Index 2: 1 × 2 × 4 = 8
- Index 3: 1 × 2 × 3 = 6

**Optimized approach: Prefix and suffix products**

Instead of calculating every product separately, calculate products from the left and right.

```
function productExceptSelf(arr) {
    const result = new Array(arr.length).fill(1);

    let prefix = 1;

    // Products to the left
    for (let i = 0; i < arr.length; i++) {
        result[i] = prefix;
        prefix *= arr[i];
    }

    let suffix = 1;

    // Multiply by products to the right
    for (let i = arr.length - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= arr[i];
    }

    return result;
}
```

Dry run:

After the left pass:

```
[1, 1, 2, 6]
```

After the right pass:

```
[24, 12, 8, 6]
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1), excluding the output array.

This also handles zeros without special cases, assuming the products stay within JavaScript's numeric range.

## **How to identify the correct pattern**

| Problem clue                      | Pattern                                           |
| --------------------------------- | ------------------------------------------------- |
| Find a pair in a sorted array     | Two Pointers                                      |
| Find a pair in an unsorted array  | Map                                               |
| Contiguous subarray of fixed size | Fixed Sliding Window                              |
| Longest or shortest valid window  | Variable Sliding Window, when its conditions hold |
| Many range-sum queries            | Prefix Sum                                        |
| Count subarrays with sum K        | Prefix Sum + Map                                  |
| Find duplicates                   | Set                                               |
| Product except self               | Prefix and suffix products                        |

## **Important interview lesson**

Before writing code, ask yourself:

1. Does the question involve a contiguous subarray?
2. Is the input sorted?
3. Do I need to find something, or count occurrences?
4. Does the problem allow negative numbers?
5. Do I need to preserve the original array?
6. What time and space complexity does the solution require?

These questions help you select the right pattern instead of immediately writing nested loops.

## **Part 5: Intervals and Difference Arrays**

These are common techniques in coding interviews. They help solve scheduling, overlapping ranges, and repeated range updates.

### **Merge overlapping intervals**

**Question:** Given a list of intervals, merge all overlapping intervals.

```
const intervals = [
    [1, 3],
    [2, 6],
    [8, 10],
    [9, 12]
];
```

Expected output:

```
[
    [1, 6],
    [8, 12]
]
```

**Understanding the problem**

- `[1, 3]` and `[2, 6]` overlap.
- Merge them into `[1, 6]`.
- `[8, 10]` and `[9, 12]` overlap.
- Merge them into `[8, 12]`.

**Approach**

1. Sort intervals by their starting values.
2. Create a result array.
3. Compare each interval with the last interval in the result.
4. If they overlap, update the ending value.
5. Otherwise, add a new interval.

```
function mergeIntervals(intervals) {
    if (intervals.length === 0) {
        return [];
    }

    intervals.sort((a, b) => a[0] - b[0]);

    const result = [intervals[0]];

    for (let i = 1; i < intervals.length; i++) {
        const current = intervals[i];

        const last = result[result.length - 1];

        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1]);
        } else {
            result.push(current);
        }
    }

    return result;
}
```

Dry run:

| Current interval | Last merged interval | Action               |
| ---------------- | -------------------- | -------------------- |
| `[1, 3]`         | None                 | Add                  |
| `[2, 6]`         | `[1, 3]`             | Merge into `[1, 6]`  |
| `[8, 10]`        | `[1, 6]`             | Add                  |
| `[9, 12]`        | `[8, 10]`            | Merge into `[8, 12]` |

Complexity:

- Sorting: O(n log n)
- Merging: O(n)
- Overall time: O(n log n)
- Auxiliary space: O(n) for the result, excluding sorting implementation details.

Interview question: Why do we sort first?

Because sorting places intervals in increasing start order. This means we only need to compare the current interval with the last merged interval.

### **Insert an interval**

**Question:** Insert a new interval into an already sorted, non-overlapping list. Merge overlaps if necessary.

```
const intervals = [
    [1, 3],
    [6, 9]
];

const newInterval = [2, 5];
```

Expected output:

```
[
    [1, 5],
    [6, 9]
]
```

**Approach**

There are three situations:

1. Existing interval ends before the new interval starts. Add it.
2. Existing interval overlaps the new interval. Merge them.
3. Existing interval starts after the new interval ends. Add the new interval, then add the remaining intervals.

```
function insertInterval(intervals, newInterval) {
    const result = [];

    let i = 0;

    // Add intervals before the new interval
    while (
        i < intervals.length &&
        intervals[i][1] < newInterval[0]
    ) {
        result.push(intervals[i]);
        i++;
    }

    // Merge overlapping intervals
    while (
        i < intervals.length &&
        intervals[i][0] <= newInterval[1]
    ) {
        newInterval[0] = Math.min(
            newInterval[0],
            intervals[i][0]
        );

        newInterval[1] = Math.max(
            newInterval[1],
            intervals[i][1]
        );

        i++;
    }

    result.push(newInterval);

    // Add remaining intervals
    while (i < intervals.length) {
        result.push(intervals[i]);
        i++;
    }

    return result;
}
```

Complexity:

- Time: O(n)
- Auxiliary space: O(n) for the result.

This approach assumes the input intervals are already sorted and non-overlapping.

### **Difference Array**

A difference array helps when you need to perform multiple range updates efficiently.

**Example problem**

You have an array of five zeros:

```
[0, 0, 0, 0, 0]
```

You receive these updates:

- Add 2 to indices 1 through 3.
- Add 3 to indices 2 through 4.
- Add 1 to indices 0 through 2.

Expected final array:

```
[1, 3, 5, 5, 3]
```

A direct approach updates every element in every range.

For many updates, this becomes expensive.

**Difference Array approach**

For an update:

`Add value to indices L through R`

Perform two operations:

```
diff[L] += value;
diff[R + 1] -= value;
```

Then calculate prefix sums to reconstruct the final array.

Why does this work?

- `diff[L] += value` starts the increase at index L.
- `diff[R + 1] -= value` cancels the increase after index R.
- Taking prefix sums applies the increase across the required range.

**JavaScript implementation**

```
function rangeUpdates(n, updates) {
    const diff = new Array(n + 1).fill(0);

    for (const [L, R, value] of updates) {
        diff[L] += value;
        diff[R + 1] -= value;
    }

    const result = new Array(n);

    let sum = 0;

    for (let i = 0; i < n; i++) {
        sum += diff[i];
        result[i] = sum;
    }

    return result;
}

const updates = [
    [1, 3, 2],
    [2, 4, 3],
    [0, 2, 1]
];

console.log(rangeUpdates(5, updates));
```

Output:

```
[1, 3, 5, 5, 3]
```

**Dry run**

After processing all updates:

```
diff = [1, 2, 2, 0, -2, -3]
```

Now calculate prefix sums:

| Index | Difference value | Running sum | Final value |
| ----- | ---------------- | ----------- | ----------- |
| 0     | 1                | 1           | 1           |
| 1     | 2                | 3           | 3           |
| 2     | 2                | 5           | 5           |
| 3     | 0                | 5           | 5           |
| 4     | -2               | 3           | 3           |

Complexity:

Let:

- n = array length
- q = number of updates

Direct approach: O(n × q) in the worst case.

Difference Array:

- Process updates: O(q)
- Reconstruct array: O(n)
- Total time: O(n + q)
- Auxiliary space: O(n)

**Important:** This technique is useful when you have many range updates but only need the final array after all updates.

### **Difference Array vs Prefix Sum**

They are related, but they solve different problems.

| Technique        | Main purpose                     |
| ---------------- | -------------------------------- |
| Prefix Sum       | Answer range-sum queries quickly |
| Difference Array | Apply range updates quickly      |

Example:

- Prefix Sum: What is the sum from index 2 to index 6?
- Difference Array: Add 10 to every element from index 2 to index 6.

### **Interview questions with answers**

**Q1. Why do we sort intervals before merging?**

Sorting lets us process intervals in start order. We only need to compare each interval with the last merged interval.

**Q2. What happens if two intervals touch at an endpoint, such as&#x20;**`[1, 3]`**&#x20;and&#x20;**`[3, 5]`**?**

With the condition `current[0] <= last[1]`, they merge into `[1, 5]`. If the problem defines touching intervals as separate, use a strict comparison instead.

**Q3. Why do we use an extra element in the difference array?**

It allows us to safely apply the cancellation at `R + 1`, including when R is the last valid index.

**Q4. What is the main limitation of a difference array?**

It is most useful when updates happen first and you need the final array afterward. If you need to query the array after every update, another data structure, such as a Fenwick Tree or Segment Tree, is more suitable.


## **Part 6: Kadane's Algorithm**

Kadane's Algorithm is one of the most important array techniques in coding interviews.

It solves the Maximum Subarray Sum problem efficiently.

### **Maximum Subarray Sum**

**Question:** Find the largest possible sum of a contiguous, non-empty subarray.

```
const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
```

Expected output:

```
6
```

The maximum-sum subarray is:

```
[4, -1, 2, 1]
```

Its sum is:

4 + (-1) + 2 + 1 = 6

### **Brute-force approach**

Generate every possible subarray and calculate its sum.

```
function maxSubarrayBrute(arr) {
    let maxSum = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        let sum = 0;

        for (let j = i; j < arr.length; j++) {
            sum += arr[j];

            maxSum = Math.max(maxSum, sum);
        }
    }

    return maxSum;
}
```

Complexity:

- Time: O(n²)
- Auxiliary space: O(1)

Why O(n²)?

The outer loop selects the starting index. The inner loop extends the subarray from that index.

### **Optimized approach: Kadane's Algorithm**

The key idea:

At every position, decide whether to:

1. Extend the previous subarray.
2. Start a new subarray from the current element.

The formula is:

currentSum = max(arr[i], currentSum + arr[i])

Track the largest `currentSum` seen so far.

```
function maxSubarraySum(arr) {
    let currentSum = arr[0];
    let maxSum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        currentSum = Math.max(
            arr[i],
            currentSum + arr[i]
        );

        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
```

### **Dry run**

Input:

```
[-2, 1, -3, 4, -1, 2, 1, -5, 4]
```

Initially:

```
currentSum = -2
maxSum = -2
```

| Index | Value | Extend previous or start new? | Current sum | Maximum sum |
| ----- | ----- | ----------------------------- | ----------- | ----------- |
| 0     | -2    | Initial value                 | -2          | -2          |
| 1     | 1     | Start new                     | 1           | 1           |
| 2     | -3    | Extend                        | -2          | 1           |
| 3     | 4     | Start new                     | 4           | 4           |
| 4     | -1    | Extend                        | 3           | 4           |
| 5     | 2     | Extend                        | 5           | 5           |
| 6     | 1     | Extend                        | 6           | 6           |
| 7     | -5    | Extend                        | 1           | 6           |
| 8     | 4     | Extend                        | 5           | 6           |

Final answer: `6`

### **Why do we start a new subarray?**

Consider:

```
[-3, 4, 2]
```

At the second element:

- Extend previous: `-3 + 4 = 1`
- Start new: `4`

Starting new gives a larger sum.

The negative previous sum reduces the current result. So we discard it.

### **What if all numbers are negative?**

Consider:

```
[-8, -3, -6, -2, -5]
```

Expected output:

```
-2
```

Our implementation handles this because both variables start with `arr[0]`, not zero.

If we initialized `maxSum = 0`, we would incorrectly return zero, even though the question requires a non-empty subarray.

### **Return the actual subarray, not only its sum**

Interviewers sometimes ask you to return the starting and ending indices too.

```
function maxSubarray(arr) {
    let currentSum = arr[0];
    let maxSum = arr[0];

    let start = 0;
    let end = 0;
    let tempStart = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > currentSum + arr[i]) {
            currentSum = arr[i];
            tempStart = i;
        } else {
            currentSum += arr[i];
        }

        if (currentSum > maxSum) {
            maxSum = currentSum;
            start = tempStart;
            end = i;
        }
    }

    return {
        maxSum,
        start,
        end,
        subarray: arr.slice(start, end + 1)
    };
}
```

For our original example:

```
{
    maxSum: 6,
    start: 3,
    end: 6,
    subarray: [4, -1, 2, 1]
}
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1)
- The returned subarray requires O(k) output space, where k is its length.

### **Circular Maximum Subarray Sum**

A more advanced variation allows the subarray to wrap around the end of the array.

Example:

```
const arr = [5, -3, 5];
```

Normal maximum subarray:

```
[5]
```

Sum = 5.

Circular maximum subarray:

```
[5, 5]
```

The subarray takes the last and first elements.

Sum = 10.

**Key idea**

The maximum circular sum is either:

- The normal maximum subarray sum.
- The total array sum minus the minimum subarray sum.

MaximumCircular = max(MaximumNormal,TotalSum - MinimumSubarray)

Special case: If all elements are negative, return the normal maximum. Otherwise, the circular formula would incorrectly return zero.

```
function maxCircularSubarraySum(arr) {
    let total = 0;

    let maxCurrent = arr[0];
    let maxSum = arr[0];

    let minCurrent = arr[0];
    let minSum = arr[0];

    for (let i = 0; i < arr.length; i++) {
        total += arr[i];

        if (i === 0) continue;

        maxCurrent = Math.max(
            arr[i],
            maxCurrent + arr[i]
        );

        maxSum = Math.max(maxSum, maxCurrent);

        minCurrent = Math.min(
            arr[i],
            minCurrent + arr[i]
        );

        minSum = Math.min(minSum, minCurrent);
    }

    if (maxSum < 0) {
        return maxSum;
    }

    return Math.max(maxSum, total - minSum);
}
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1)

### **Interview questions with answers**

**Q1. What problem does Kadane's Algorithm solve?**

It finds the maximum sum of a contiguous, non-empty subarray.

**Q2. Why is Kadane's Algorithm O(n)?**

It visits each array element once and performs constant-time calculations at each position.

**Q3. Why do we use&#x20;**`Math.max(arr[i], currentSum + arr[i])`**?**

It chooses between starting a new subarray and extending the previous subarray.

**Q4. Does Kadane's Algorithm work with negative numbers?**

Yes. Initializing with the first array element handles arrays containing only negative values.

**Q5. Is a subsequence the same as a subarray?**

No.

- Subarray: Contiguous elements.
- Subsequence: Elements in their original order, but they do not need to be contiguous.

For `[1, 2, 3, 4]`:

- `[2, 3]` is both a subarray and a subsequence.
- `[1, 3, 4]` is a subsequence, but not a subarray.

**Q6. What is the difference between Kadane's Algorithm and Sliding Window?**

- Kadane's Algorithm finds the maximum-sum contiguous subarray without a fixed window size.
- Sliding Window maintains a window according to a problem's size or validity conditions.

Both solve array problems, but their decision rules differ.

### **Complexity summary**

| Approach           | Time  | Auxiliary space |
| ------------------ | ----- | --------------- |
| Brute force        | O(n²) | O(1)            |
| Kadane's Algorithm | O(n)  | O(1)            |
| Circular Kadane    | O(n)  | O(1)            |

Kadane's Algorithm is now covered, including the circular variation and returning the actual subarray.


## **Part 7: Binary Search Patterns**

You've already learned basic binary search. Now we'll cover the variations frequently asked in coding interviews.

### **Binary Search revision**

Binary Search works on a sorted array.

Instead of checking every element, it repeatedly divides the search range into half.

Example:

```
const arr = [2, 4, 6, 8, 10, 12, 14];
const target = 10;
```

```
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}
```

Output: `4`

Complexity:

- Time: O(log n)
- Auxiliary space: O(1)

### **First occurrence of an element**

**Question:** Find the first occurrence of a target in a sorted array containing duplicates.

```
const arr = [1, 2, 2, 2, 2, 3, 4, 5];
const target = 2;
```

Expected output: `1`

A normal binary search might return index 3 or another matching index.

We need the first occurrence.

**Approach**

When we find the target:

- Save its index.
- Continue searching in the left half.

```
function firstOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    let answer = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            answer = mid;
            right = mid - 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return answer;
}
```

Dry run:

| Mid index | Value | Action              |
| --------- | ----- | ------------------- |
| 3         | 2     | Save 3, search left |
| 1         | 2     | Save 1, search left |
| 0         | 1     | Search right        |

Output: `1`

### **Last occurrence of an element**

**Question:** Find the last occurrence of the target.

Using the same array:

```
[1, 2, 2, 2, 2, 3, 4, 5]
```

Expected output: `4`

When we find the target:

- Save its index.
- Continue searching in the right half.

```
function lastOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    let answer = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            answer = mid;
            left = mid + 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return answer;
}
```

Output: `4`

Both first and last occurrence searches take O(log n) time and O(1) auxiliary space.

### **Count occurrences of an element**

Once you know the first and last occurrence, counting becomes easy.

Formula:

Count = LastIndex - FirstIndex + 1

```
function countOccurrences(arr, target) {
    const first = firstOccurrence(arr, target);

    if (first === -1) {
        return 0;
    }

    const last = lastOccurrence(arr, target);

    return last - first + 1;
}
```

For target `2`:

4 - 1 + 1 = 4

Output: `4`

Complexity: O(log n) time.

### **Lower Bound**

This is an important binary search concept.

**Definition:** Lower Bound is the first index where the array value is greater than or equal to the target.

Example:

```
const arr = [1, 3, 3, 5, 7, 9];
const target = 4;
```

Expected output: `3`

Why?

- Index 0 → 1, less than 4.
- Index 1 → 3, less than 4.
- Index 2 → 3, less than 4.
- Index 3 → 5, greater than or equal to 4.

Therefore, the answer is index 3.

```
function lowerBound(arr, target) {
    let left = 0;
    let right = arr.length;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] >= target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
```

Notice two differences from ordinary binary search:

- `right = arr.length`, not `arr.length - 1`.
- The loop condition is `left < right`.

If every element is smaller than the target, lower bound returns `arr.length`.

For example:

```
lowerBound([1, 2, 3], 5);
```

Output: `3`

This means no element is greater than or equal to 5.

### **Upper Bound**

**Definition:** Upper Bound is the first index where the array value is strictly greater than the target.

Example:

```
const arr = [1, 3, 3, 5, 7, 9];
const target = 3;
```

Expected output: `3`

Index 3 contains 5, the first element greater than 3.

```
function upperBound(arr, target) {
    let left = 0;
    let right = arr.length;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] > target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
```

**Lower Bound vs Upper Bound**

| Concept     | Condition          | Meaning                                     |
| ----------- | ------------------ | ------------------------------------------- |
| Lower Bound | `arr[i] >= target` | First value greater than or equal to target |
| Upper Bound | `arr[i] > target`  | First value strictly greater than target    |

You can also count occurrences using:

Count = UpperBound - LowerBound

For `[1, 3, 3, 5, 7, 9]` and target 3:

- Lower Bound = 1
- Upper Bound = 3
- Count = 3 - 1 = 2

### **Search in a rotated sorted array**

**Question:** A sorted array has been rotated. Find the target's index.

```
const arr = [4, 5, 6, 7, 0, 1, 2];
const target = 0;
```

Expected output: `4`

First understand rotation:

Original:

```
[0, 1, 2, 4, 5, 6, 7]
```

After rotation:

```
[4, 5, 6, 7, 0, 1, 2]
```

**Key observation**

At every binary search step, at least one half is sorted when all values are distinct.

We identify the sorted half and check whether the target lies inside it.

```
function searchRotated(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        // Left half is sorted
        if (arr[left] <= arr[mid]) {
            if (
                target >= arr[left] &&
                target < arr[mid]
            ) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        // Right half is sorted
        else {
            if (
                target > arr[mid] &&
                target <= arr[right]
            ) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
}
```

Dry run:

| Left | Mid | Right | Mid value | Action                                    |
| ---- | --- | ----- | --------- | ----------------------------------------- |
| 0    | 3   | 6     | 7         | Left half sorted, target is in right half |
| 4    | 5   | 6     | 1         | Left half sorted, target is in left half  |
| 4    | 4   | 4     | 0         | Found                                     |

Output: `4`

Complexity:

- Time: O(log n)
- Auxiliary space: O(1)

This implementation assumes distinct elements. With duplicates, some cases require shrinking the search boundaries and worst-case time can become O(n).

### **Search in a 2D sorted matrix**

**Question:** Each row is sorted, and the first element of each row is greater than the last element of the previous row. Find a target.

```
const matrix = [
    [1, 3, 5, 7],
    [10, 11, 16, 20],
    [23, 30, 34, 60]
];

const target = 16;
```

Expected output: `true`

**Important observation**

We can treat the matrix as one sorted array without physically converting it.

For a matrix with:

- `rows` rows
- `cols` columns

Convert a virtual index into row and column:

row =  mid / cols 

col = mid mod cols

```
function searchMatrix(matrix, target) {
    const rows = matrix.length;

    if (rows === 0) {
        return false;
    }

    const cols = matrix[0].length;

    if (cols === 0) {
        return false;
    }

    let left = 0;
    let right = rows * cols - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        const row = Math.floor(mid / cols);
        const col = mid % cols;

        const value = matrix[row][col];

        if (value === target) {
            return true;
        }

        if (value < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return false;
}
```

Complexity:

- Time: O(log(rows × cols))
- Auxiliary space: O(1)

This method assumes the matrix follows the specific global ordering described above.

## **Binary Search interview revision**

| Problem              | Complexity                |
| -------------------- | ------------------------- |
| Normal binary search | O(log n)                  |
| First occurrence     | O(log n)                  |
| Last occurrence      | O(log n)                  |
| Count occurrences    | O(log n)                  |
| Lower Bound          | O(log n)                  |
| Upper Bound          | O(log n)                  |
| Rotated sorted array | O(log n), distinct values |
| Sorted 2D matrix     | O(log(rows × cols))       |

### **Common interview questions**

**Q1. Why does binary search require sorted data?**

Because it uses ordering to eliminate half of the remaining search space.

**Q2. Why do we use&#x20;**`left + Math.floor((right - left) / 2)`**&#x20;in some implementations?**

It avoids potential integer overflow in languages with fixed-width integers. JavaScript numbers do not have the same 32-bit integer overflow issue, but this formula is still a good habit.

**Q3. What is the difference between lower bound and upper bound?**

Lower Bound finds the first value greater than or equal to the target. Upper Bound finds the first value strictly greater than the target.

**Q4. Can binary search work on answers rather than array elements?**

Yes. This is called Binary Search on Answer. It works when the answer space is ordered and a feasibility condition changes monotonically from false to true, or true to false.

Examples include:

- Minimum capacity to ship packages within D days.
- Minimum eating speed to finish bananas within H hours.
- Minimum time required to complete a task.


## **Part 8: Binary Search on Answer**

In normal binary search, you search for a target inside a sorted array.

In Binary Search on Answer, you search for the smallest or largest value that satisfies a condition.

### **Understanding the concept**

Suppose you need to find the minimum capacity required to ship packages within 5 days.

Possible capacities might be:

```
1  2  3  4  5  6  7  8  9  10 ...
```

Some capacities fail. Others succeed.

If a capacity works, every larger capacity also works.

This creates a monotonic pattern:

```
Capacity:  1  2  3  4  5  6  7  8  9  10
Works?     N  N  N  N  Y  Y  Y  Y  Y  Y
```

We need the first `Y`.

Instead of testing every capacity, we use binary search.

### **Problem: Minimum eating speed**

This is a popular interview problem.

A person has several piles of bananas. They must finish all piles within `h` hours.

They eat at a fixed speed of `k` bananas per hour.

If a pile has fewer bananas than their speed, they finish that pile in one hour.

**Input:**

```
const piles = [3, 6, 7, 11];
const h = 8;
```

Find the minimum integer eating speed.

**Answer:**

```
4
```

Why?

At speed 4:

| Pile  | Hours required |
| ----- | -------------- |
| 3     | 1              |
| 6     | 2              |
| 7     | 2              |
| 11    | 3              |
| Total | 8              |

Speed 4 finishes all piles within 8 hours.

Speed 3 requires:

`1 + 2 + 3 + 4 = 10 hours`

So speed 3 is too slow.

### **Brute-force approach**

Try every possible speed from 1 to the largest pile.

```
function minEatingSpeedBrute(piles, h) {
    const maxPile = Math.max(...piles);

    for (let speed = 1; speed <= maxPile; speed++) {
        let hours = 0;

        for (const pile of piles) {
            hours += Math.ceil(pile / speed);
        }

        if (hours <= h) {
            return speed;
        }
    }

    return -1;
}
```

Let:

- n = number of piles
- m = largest pile

Complexity:

- Time: O(n × m)
- Auxiliary space: O(1)

This is inefficient when the largest pile is huge.

### **Optimized approach: Binary Search**

Search between:

- Minimum speed = 1
- Maximum speed = largest pile

For each middle speed, calculate the total hours.

If the required hours are within the limit, try a smaller speed.

Otherwise, increase the speed.

```
function minEatingSpeed(piles, h) {
    let left = 1;
    let right = Math.max(...piles);

    let answer = right;

    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);

        let hours = 0;

        for (const pile of piles) {
            hours += Math.ceil(pile / mid);
        }

        if (hours <= h) {
            answer = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return answer;
}
```

### **Dry run**

Input:

```
piles = [3, 6, 7, 11]
h = 8
```

Search range: 1 to 11.

| Left | Right | Mid speed | Required hours | Action                   |
| ---- | ----- | --------- | -------------- | ------------------------ |
| 1    | 11    | 6         | 6              | Works. Search smaller    |
| 1    | 5     | 3         | 10             | Too slow. Increase speed |
| 4    | 5     | 4         | 8              | Works. Save answer       |
| 4    | 3     | -         | -              | Stop                     |

Final answer: `4`

Complexity:

- Time: O(n log m)
- Auxiliary space: O(1)

The binary search takes O(log m) iterations. Each iteration checks all n piles.

### **Problem: Minimum capacity to ship packages**

**Question:** You have packages with different weights. Ship them in the given order within D days.

Find the minimum ship capacity required.

```
const weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const days = 5;
```

Expected output:

```
15
```

Why?

With capacity 15, the shipments can be:

| Day | Packages      | Total weight |
| --- | ------------- | ------------ |
| 1   | 1, 2, 3, 4, 5 | 15           |
| 2   | 6, 7          | 13           |
| 3   | 8             | 8            |
| 4   | 9             | 9            |
| 5   | 10            | 10           |

A capacity below 15 cannot finish all packages within 5 days.

**Step 1: Find the search range**

Minimum capacity:

The heaviest package, because one package must fit on the ship.

```
Math.max(...weights)
```

Maximum capacity:

The sum of all weights, because we could ship everything in one day.

```
weights.reduce((sum, weight) => sum + weight, 0)
```

**Step 2: Write a feasibility function**

This function checks how many days a given capacity requires.

```
function daysRequired(weights, capacity) {
    let days = 1;
    let currentLoad = 0;

    for (const weight of weights) {
        if (currentLoad + weight > capacity) {
            days++;
            currentLoad = 0;
        }

        currentLoad += weight;
    }

    return days;
}
```

**Step 3: Apply binary search**

```
function shipWithinDays(weights, D) {
    let left = Math.max(...weights);

    let right = weights.reduce(
        (sum, weight) => sum + weight,
        0
    );

    let answer = right;

    while (left <= right) {
        const capacity = Math.floor(
            left + (right - left) / 2
        );

        const requiredDays = daysRequired(
            weights,
            capacity
        );

        if (requiredDays <= D) {
            answer = capacity;
            right = capacity - 1;
        } else {
            left = capacity + 1;
        }
    }

    return answer;
}
```

Complexity:

Let:

- n = number of packages
- S = sum of all package weights

Time: O(n log S)

Auxiliary space: O(1)

### **How to recognize Binary Search on Answer**

Look for phrases such as:

- Minimum possible capacity.
- Maximum possible minimum distance.
- Minimum time required.
- Smallest speed to finish a task.
- Maximum minimum allocation.
- Find the smallest value satisfying a condition.

Ask yourself:

1. Is there a range of possible answers?
2. Can I check whether a particular answer is valid?
3. If one answer works, do larger or smaller answers also work?
4. Does this create a monotonic true/false pattern?

If yes, Binary Search on Answer is worth considering.

### **Common interview questions**

**Q1. Why do we use binary search instead of trying every answer?**

Because binary search eliminates half of the possible answers in each iteration.

**Q2. What is a feasibility function?**

A function that checks whether a particular candidate answer satisfies the problem's constraints.

For the banana problem:

```
hours <= h
```

For the shipping problem:

```
requiredDays <= D
```

**Q3. Why do we save the answer and continue searching?**

Because we want the minimum valid answer. Once we find a valid value, we search the smaller half for a better answer.

**Q4. Does Binary Search on Answer require a sorted array?**

No. It requires an ordered answer space and a monotonic feasibility condition. The input array itself does not need to be sorted.

## **Important distinction**

| Normal Binary Search       | Binary Search on Answer                 |
| -------------------------- | --------------------------------------- |
| Searches array elements    | Searches possible answers               |
| Usually needs sorted input | Needs monotonic feasibility             |
| Checks `arr[mid]`          | Checks whether `mid` is valid           |
| Returns target position    | Returns minimum or maximum valid answer |


## **Part 9: Advanced Binary Search Problems**

### **1. Find the peak element**

A peak element is an element greater than its neighboring elements.

For an array:

```
const arr = [1, 3, 5, 4, 2];
```

The peak is `5` at index `2`.

A peak at either end only needs to be greater than its one existing neighbor.

**Brute-force approach**

Check every element and compare it with its neighbors.

```
function findPeakBrute(arr) {
    for (let i = 0; i < arr.length; i++) {
        const left = i === 0 || arr[i] > arr[i - 1];
        const right = i === arr.length - 1 || arr[i] > arr[i + 1];

        if (left && right) {
            return i;
        }
    }

    return -1;
}
```

- Time: O(n)
- Auxiliary space: O(1)

**Optimized approach: Binary Search**

The important observation:

- If `arr[mid] < arr[mid + 1]`, a peak exists on the right side.
- If `arr[mid] > arr[mid + 1]`, a peak exists at mid or on the left side.

```
function findPeakElement(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);

        if (arr[mid] < arr[mid + 1]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return left;
}
```

Dry run:

Input: `[1, 3, 5, 4, 2]`

| Left | Right | Mid | Comparison | Action       |
| ---- | ----- | --- | ---------- | ------------ |
| 0    | 4     | 2   | 5 > 4      | Search left  |
| 0    | 2     | 1   | 3 < 5      | Search right |
| 2    | 2     | -   | Stop       | Return 2     |

Output: `2`

Complexity:

- Time: O(log n)
- Auxiliary space: O(1)

This implementation assumes the array is non-empty. It finds one peak, not necessarily the largest element.

### **2. Find the square root of a number**

**Question:** Find the integer square root of a non-negative integer without using `Math.sqrt()`.

The answer must be rounded down.

Example:

```
const n = 27;
```

Expected output:

```
5
```

Because:

5^2 = 25 <= 27 

But:

6^2 = 36 > 27

**Approach: Binary Search**

Search for the largest integer whose square is less than or equal to n.

```
function integerSqrt(n) {
    let left = 0;
    let right = n;
    let answer = 0;

    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);

        if (mid <= Math.floor(n / mid) || mid === 0) {
            answer = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return answer;
}
```

The condition above avoids multiplying `mid * mid`, which might exceed JavaScript's safe integer range.

For ordinary interview constraints where n is a safe integer, this simpler version is also common:

```
function integerSqrt(n) {
    let left = 0;
    let right = n;
    let answer = 0;

    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);

        if (mid * mid <= n) {
            answer = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return answer;
}
```

Dry run for 27:

| Left | Right | Mid | Mid squared | Action    |
| ---- | ----- | --- | ----------- | --------- |
| 0    | 27    | 13  | 169         | Too large |
| 0    | 12    | 6   | 36          | Too large |
| 0    | 5     | 2   | 4           | Save 2    |
| 3    | 5     | 4   | 16          | Save 4    |
| 5    | 5     | 5   | 25          | Save 5    |

Output: `5`

Complexity:

- Time: O(log n)
- Auxiliary space: O(1)

### **3. Find the minimum in a rotated sorted array**

**Question:** Find the smallest element in a rotated sorted array containing distinct values.

```
const arr = [4, 5, 6, 7, 0, 1, 2];
```

Expected output:

```
0
```

**Key observation**

- If `arr[mid] > arr[right]`, the minimum must be on the right.
- Otherwise, the minimum is at mid or on the left.

```
function findMin(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);

        if (arr[mid] > arr[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return arr[left];
}
```

Dry run:

| Left | Right | Mid | Mid value | Right value | Action       |
| ---- | ----- | --- | --------- | ----------- | ------------ |
| 0    | 6     | 3   | 7         | 2           | Search right |
| 4    | 6     | 5   | 1         | 2           | Search left  |
| 4    | 5     | 4   | 0         | 1           | Search left  |
| 4    | 4     | -   | -         | -           | Return 0     |

Complexity:

- Time: O(log n)
- Auxiliary space: O(1)

This implementation assumes:

- The array is non-empty.
- The original array was sorted.
- All elements are distinct.

With duplicates, the worst-case complexity can become O(n).

## **Quick interview revision**

| Problem                  | Technique               | Time       |
| ------------------------ | ----------------------- | ---------- |
| Find peak element        | Binary Search           | O(log n)   |
| Integer square root      | Binary Search on Answer | O(log n)   |
| Minimum in rotated array | Binary Search           | O(log n)   |
| First occurrence         | Binary Search           | O(log n)   |
| Lower Bound              | Binary Search           | O(log n)   |
| Minimum eating speed     | Binary Search on Answer | O(n log m) |

## **Three important interview questions**

**Q1. Why does peak-element binary search work without a fully sorted array?**

Because comparing `arr[mid]` with `arr[mid + 1]` tells us which direction has a peak. We follow a rising or falling slope until we reach a peak.

**Q2. Why does the minimum-element algorithm use&#x20;**`right = mid`**&#x20;instead of&#x20;**`right = mid - 1`**?**

Because `mid` itself might be the minimum. Removing it could discard the answer.

**Q3. What is the difference between finding a peak and finding the maximum element?**

A peak is greater than its immediate neighbors. The maximum is the largest element in the entire array. A peak does not have to be the global maximum.

## **Part 10: Sorting Algorithms**

You've already learned Bubble Sort, Selection Sort, Insertion Sort, and Merge Sort. Now let's consolidate them and cover another important algorithm, Quick Sort.

### **1. Sorting algorithm comparison**

| Algorithm               | Best case  | Average case | Worst case | Auxiliary space            |
| ----------------------- | ---------- | ------------ | ---------- | -------------------------- |
| Bubble Sort (optimized) | O(n)       | O(n²)        | O(n²)      | O(1)                       |
| Selection Sort          | O(n²)      | O(n²)        | O(n²)      | O(1)                       |
| Insertion Sort          | O(n)       | O(n²)        | O(n²)      | O(1)                       |
| Merge Sort              | O(n log n) | O(n log n)   | O(n log n) | O(n)                       |
| Quick Sort              | O(n log n) | O(n log n)   | O(n²)      | O(log n) average recursion |

These are standard complexity bounds for the usual implementations. Quick Sort's worst-case recursion space is O(n).

### **Quick Sort**

Quick Sort is a divide-and-conquer sorting algorithm.

It works in three steps:

1. Choose a pivot element.
2. Partition the array so smaller elements go to the left and larger elements go to the right.
3. Recursively sort both partitions.

Example:

```
[8, 3, 1, 7, 0, 10, 2]
```

Choose the last element, `2`, as the pivot.

After partitioning:

```
[1, 0]  2  [7, 8, 10, 3]
```

The elements on the left are smaller than or equal to the pivot. The elements on the right are greater.

Then Quick Sort recursively sorts both sides.

**JavaScript implementation**

```
function quickSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[arr.length - 1];

    const left = [];
    const right = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] <= pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [
        ...quickSort(left),
        pivot,
        ...quickSort(right)
    ];
}

console.log(quickSort([8, 3, 1, 7, 0, 10, 2]));
```

Output:

```
[0, 1, 2, 3, 7, 8, 10]
```

This is an easy-to-understand version, but it creates additional arrays.

Complexity:

- Best time: O(n log n)
- Average time: O(n log n)
- Worst time: O(n²)
- Auxiliary space: O(n) for this implementation, including partition arrays and recursion.

An in-place Quick Sort uses partitioning with swaps and typically requires O(log n) average recursion space, but still O(n) worst-case recursion space.

### **Why does Quick Sort sometimes become O(n²)?**

Consider an already sorted array:

```
[1, 2, 3, 4, 5]
```

If we always choose the last element as the pivot, the partitions become:

```
[] | 5 | [1, 2, 3, 4]
```

Then:

```
[] | 4 | [1, 2, 3]
```

The algorithm keeps processing almost the entire remaining array.

The work becomes:

(n-1)+(n-2)+...+1

Therefore:

O(n^2)

Randomized pivot selection helps reduce the likelihood of repeatedly getting unbalanced partitions.

### **Stable vs unstable sorting**

A stable sorting algorithm preserves the original relative order of elements with equal keys.

Example:

```
[
    { name: "A", score: 80 },
    { name: "B", score: 90 },
    { name: "C", score: 80 }
]
```

Sort by score.

A stable sort produces:

```
[
    { name: "A", score: 80 },
    { name: "C", score: 80 },
    { name: "B", score: 90 }
]
```

A and C both have score 80. A appeared first originally, so A remains before C.

| Algorithm      | Stable?                            |
| -------------- | ---------------------------------- |
| Bubble Sort    | Yes                                |
| Selection Sort | No, in its standard implementation |
| Insertion Sort | Yes                                |
| Merge Sort     | Yes, with a stable merge           |
| Quick Sort     | Usually no                         |

JavaScript's built-in `Array.prototype.sort()` is stable in modern ECMAScript implementations.

### **JavaScript sort()**

By default, JavaScript sorts array elements as strings.

```
const arr = [10, 2, 30, 4];

arr.sort();

console.log(arr);
```

Output:

```
[10, 2, 30, 4]
```

Why?

Because it compares string representations.

For numerical ascending order:

```
arr.sort((a, b) => a - b);
```

Output:

```
[2, 4, 10, 30]
```

For descending order:

```
arr.sort((a, b) => b - a);
```

Remember:

- Negative comparator result: put `a` before `b`.
- Positive comparator result: put `b` before `a`.
- Zero: treat them as equal for ordering.

`sort()` modifies the original array.

To preserve the original:

```
const sorted = [...arr].sort((a, b) => a - b);
```

## **Sorting interview questions with answers**

**Q1. Which sorting algorithm is best for nearly sorted data?**

Insertion Sort is often a good choice. Its best-case time is O(n), and it performs well when elements are already close to their correct positions.

**Q2. Why is Merge Sort preferred when guaranteed O(n log n) time is important?**

Merge Sort guarantees O(n log n) time in all cases. Standard Quick Sort implementations have O(n²) worst-case time.

**Q3. Why is Selection Sort not stable in its standard implementation?**

Because swapping the minimum element with the current position can change the relative order of equal elements.

**Q4. Which sorting algorithm uses divide and conquer?**

Merge Sort and Quick Sort.

**Q5. What is the difference between Merge Sort and Quick Sort?**

- Merge Sort divides the array into halves, sorts them, then merges them.
- Quick Sort partitions around a pivot, then sorts the partitions.
- Merge Sort has guaranteed O(n log n) time.
- Quick Sort has O(n log n) average time and O(n²) worst-case time.

## **Searching algorithm revision**

| Algorithm               | Requirement           | Time                      |
| ----------------------- | --------------------- | ------------------------- |
| Linear Search           | No sorting required   | O(n)                      |
| Binary Search           | Sorted data           | O(log n)                  |
| First occurrence        | Sorted data           | O(log n)                  |
| Lower Bound             | Sorted data           | O(log n)                  |
| Rotated Array Search    | Rotated sorted array  | O(log n), distinct values |
| Binary Search on Answer | Monotonic feasibility | Depends on checking cost  |

### **Common mistakes to avoid**

- Using binary search on unsorted data.
- Forgetting `left <= right` in ordinary binary search.
- Updating `left = mid` instead of `left = mid + 1` when the search interval must shrink.
- Using `right = mid - 1` when `mid` might still be the answer.
- Forgetting duplicates in first and last occurrence problems.
- Using JavaScript's default sort for numeric arrays.
- Ignoring whether an algorithm modifies the original array.

## **What you should remember**

You don't need to memorize every line of code. Understand:

- How each algorithm works.
- Why it is efficient or inefficient.
- Its best, average, and worst-case complexity.
- Its auxiliary space requirements.
- When to choose it over another algorithm.


## **Part 11: Recursion in coding interviews**

You've already learned recursion, call stack, base cases, recursive cases, and recursive vs iterative solutions. Now let's connect them to common interview problems.

### **Factorial using recursion**

Factorial of a number:

n! = n * (n-1)!

Example:

5! = 5 * 4 * 3 * 2 * 1 = 120

```
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
```

Dry run:

```
factorial(5)
  5 × factorial(4)
      4 × factorial(3)
          3 × factorial(2)
              2 × factorial(1)
                  1
```

Returning:

```
1
2 × 1 = 2
3 × 2 = 6
4 × 6 = 24
5 × 24 = 120
```

Complexity:

- Time: O(n)
- Auxiliary space: O(n), due to the call stack.

### **Fibonacci using recursion**

The Fibonacci sequence:

```
0, 1, 1, 2, 3, 5, 8, 13, 21...
```

Each number is the sum of the previous two.

F(n) = F(n-1) + F(n-2)

```
function fibonacci(n) {
    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(6)); // 8
```

Why is this inefficient?

It repeatedly calculates the same values.

For example:

```
fib(5)
├── fib(4)
│   ├── fib(3)
│   └── fib(2)
└── fib(3)
```

`fib(3)` is calculated more than once.

Complexity:

- Time: O(2ⁿ) as a common upper bound. A tighter bound is Θ(φⁿ), where φ is the golden ratio.
- Auxiliary space: O(n), due to recursion depth.

**Improvement: Memoization**

Memoization stores previously calculated results.

```
function fibonacci(n, memo = {}) {
    if (n <= 1) {
        return n;
    }

    if (memo[n] !== undefined) {
        return memo[n];
    }

    memo[n] =
        fibonacci(n - 1, memo) +
        fibonacci(n - 2, memo);

    return memo[n];
}

console.log(fibonacci(6)); // 8
```

Complexity:

- Time: O(n)
- Auxiliary space: O(n), including memoization storage and recursion stack.

### **Recursion vs iteration**

| Factor    | Recursion                              | Iteration                               |
| --------- | -------------------------------------- | --------------------------------------- |
| Execution | Function calls itself                  | Loops repeat                            |
| Memory    | Uses call stack                        | Often O(1) auxiliary space              |
| Code      | Often shorter for recursive structures | Often more direct for simple repetition |
| Risk      | Stack overflow for deep recursion      | Usually avoids call-stack growth        |

Example: Sum from 1 to n.

Recursive:

```
function sumRecursive(n) {
    if (n === 0) {
        return 0;
    }

    return n + sumRecursive(n - 1);
}
```

Iterative:

```
function sumIterative(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}
```

Both:

- Time: O(n)
- Recursive auxiliary space: O(n)
- Iterative auxiliary space: O(1)

## **Part 12: Complexity Analysis Revision**

Let's revisit the most important complexity concepts.

### **Common time complexities**

| Complexity | Example                                |
| ---------- | -------------------------------------- |
| O(1)       | Array index access                     |
| O(log n)   | Binary Search                          |
| O(√n)      | Trial division for primality           |
| O(n)       | Linear Search                          |
| O(n log n) | Merge Sort                             |
| O(n + k)   | Process two independent collections    |
| O(nk)      | Nested loops over n and k              |
| O(n²)      | Compare every pair                     |
| O(n³)      | Three nested loops                     |
| O(2ⁿ)      | Common upper bound for naive Fibonacci |
| O(n!)      | Generate permutations                  |

### **Analyze this code**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n; j++) {
        console.log(j);
    }
}
```

First loop: O(n).

Second loop: O(n).

Total:

O(n+n)=O(2n)=O(n)

Sequential loops are added, not multiplied.

### **Nested loops**

```
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            console.log(i, j);
        }
    }
}
```

Outer loop: n iterations.

Inner loop: n iterations for each outer iteration.

Total:

n * n = n^2

Time: O(n²).

### **Logarithmic loops**

```
function example(n) {
    while (n > 1) {
        n = Math.floor(n / 2);
    }
}
```

Dry run for n = 16:

```
16 → 8 → 4 → 2 → 1
```

The value halves every time.

Time: O(log n).

### **Time complexity vs space complexity**

Consider:

```
function doubleArray(arr) {
    const result = [];

    for (const num of arr) {
        result.push(num * 2);
    }

    return result;
}
```

For n elements:

- Time: O(n), because each element is processed once.
- Auxiliary space: O(1), if we exclude the output array.
- Output space: O(n).
- Total additional space including output: O(n).

This distinction matters in interviews.

### **Big O, Omega and Theta**

You must know these three definitions clearly.

**Big O, O(g(n))**

Describes an asymptotic upper bound.

**Omega, Ω(g(n))**

Describes an asymptotic lower bound.

**Theta, Θ(g(n))**

Describes a tight asymptotic bound. The function grows at the same asymptotic rate as g(n), up to constant factors.

Example:

f(n)=5n^2+3n+10

Its tight bound is:

Theta(n^2)

It is also valid to say:

- O(n³), a loose upper bound.
- Ω(n), a loose lower bound.
- O(n²), a tight upper bound.
- Ω(n²), a tight lower bound.

But it is not Θ(n³).

Remember: Big O, Omega and Theta do not automatically mean worst case, best case and average case.

## **Part 13: More JavaScript coding patterns**

### **Frequency counting**

**Question:** Count how many times each number appears.

```
const arr = [1, 2, 2, 3, 1, 2];
```

Solution:

```
function frequencyCount(arr) {
    const map = new Map();

    for (const num of arr) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    return map;
}

console.log([...frequencyCount(arr)]);
```

Output:

```
[
    [1, 2],
    [2, 3],
    [3, 1]
]
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct values.

### **Find the first non-repeating character**

**Question:** Find the first character that appears only once.

```
const str = "swiss";
```

Expected output:

```
w
```

Solution:

```
function firstUniqueChar(str) {
    const map = new Map();

    for (const char of str) {
        map.set(char, (map.get(char) || 0) + 1);
    }

    for (const char of str) {
        if (map.get(char) === 1) {
            return char;
        }
    }

    return null;
}
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(d), where d is the number of distinct characters.

### **Remove duplicates**

**Question:** Remove duplicate numbers while preserving their original order.

```
const arr = [1, 2, 2, 3, 1, 4];
```

Solution:

```
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
```

Output:

```
[1, 2, 3, 4]
```

Complexity:

- Time: O(n) expected.
- Auxiliary space: O(n).

## **Interview revision questions with answers**

**Q1. What is the difference between O(n) and O(log n)?**

O(n) grows proportionally with the input size. O(log n) grows much more slowly because the problem size is repeatedly reduced, usually by half.

**Q2. Does a nested loop always mean O(n²)?**

No. It depends on how many times each loop executes. For example, an outer loop running n times and an inner loop running k times has O(nk) complexity.

**Q3. Does recursion always use O(n) space?**

No. Space depends on maximum recursion depth. A recursion that halves its input has O(log n) stack depth. A recursion that decreases by one has O(n) depth.

**Q4. What is memoization?**

Memoization stores results of previously solved subproblems so the program avoids recalculating them.

**Q5. Why is Map useful for frequency counting?**

It stores each distinct key and its count. Typical average lookup and update operations take O(1) time.


## **Trees and Binary Trees**

Trees are a core DSA topic in software engineering interviews. You have already encountered tree level-order traversal while learning BFS. Now let's learn trees from the basics.

### **What is a tree?**

A tree is a non-linear data structure made of nodes connected by edges.

Unlike arrays and linked lists, trees represent hierarchical relationships.

Example: a company structure.

```
          CEO
         /   \
      CTO     CFO
     /   \
  Lead   Lead
```

- Root: The topmost node, `CEO`.
- Parent: A node with children. `CEO` is the parent of `CTO` and `CFO`.
- Child: A node directly below another node.
- Sibling: Nodes with the same parent. `CTO` and `CFO`.
- Leaf: A node with no children. `CFO` and both `Lead` nodes.
- Edge: A connection between two nodes.
- Subtree: A node and all its descendants.
- Depth: Number of edges from the root to a node.
- Height: Number of edges on the longest downward path from a node to a leaf.

For this example, the root has depth 0. The tree's height is 2.

### **What is a binary tree?**

A binary tree is a tree where each node has at most two children:

- Left child
- Right child


A node can have:

- No children.
- Only a left child.
- Only a right child.
- Both children.

### **Create a binary tree in JavaScript**

First, define a node.

```
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
```

Create nodes and connect them.

```
const root = new Node(1);

root.left = new Node(2);
root.right = new Node(3);

root.left.left = new Node(4);
root.left.right = new Node(5);
```

This creates:

```
        1
       / \
      2   3
     / \
    4   5
```

Here, `root` points to node `1`.

`root.left` points to node `2`.

`root.right` points to node `3`.

Each node stores references to its left and right children.

### **Types of binary trees**

**Full binary tree**

Every node has either zero or two children.

```
        1
       / \
      2   3
         / \
        4   5
```

**Complete binary tree**

Every level is full except possibly the last. The last level fills from left to right.

```
        1
       / \
      2   3
     / \  /
    4  5 6
```

**Perfect binary tree**

Every internal node has two children, and all leaves are at the same level.

```
        1
       / \
      2   3
     / \ / \
    4  5 6  7
```

**Skewed binary tree**

Each node has only one child, forming a chain.

```
    1
     \
      2
       \
        3
         \
          4
```

A skewed tree can behave like a linked list. Its height becomes O(n).

### **Tree traversal**

Tree traversal means visiting every node in a specific order.

There are four important traversals.

1. Preorder
2. Inorder
3. Postorder
4. Level Order

Consider this tree:

```
        1
       / \
      2   3
     / \   \
    4   5   6
```

#### **A. Preorder: Root → Left → Right**

Visit the root first, then the left subtree, then the right subtree.

```
function preorder(root) {
    if (root === null) return;

    console.log(root.value);

    preorder(root.left);
    preorder(root.right);
}
```

Output:

```
1 2 4 5 3 6
```

Remember: Root comes first.

#### **B. Inorder: Left → Root → Right**

Visit the left subtree, then the root, then the right subtree.

```
function inorder(root) {
    if (root === null) return;

    inorder(root.left);

    console.log(root.value);

    inorder(root.right);
}
```

Output:

```
4 2 5 1 3 6
```

Remember: Root comes in the middle.

Important: Inorder traversal of a Binary Search Tree produces values in sorted order.

#### **C. Postorder: Left → Right → Root**

Visit the left subtree, then the right subtree, then the root.

```
function postorder(root) {
    if (root === null) return;

    postorder(root.left);
    postorder(root.right);

    console.log(root.value);
}
```

Output:

```
4 5 2 6 3 1
```

Remember: Root comes last.

#### **D. Level Order: Level by Level**

Visit nodes from top to bottom, moving left to right at each level.

This uses a queue.

```
function levelOrder(root) {
    if (root === null) return;

    const queue = [root];
    let front = 0;

    while (front < queue.length) {
        const current = queue[front];

        front++;

        console.log(current.value);

        if (current.left !== null) {
            queue.push(current.left);
        }

        if (current.right !== null) {
            queue.push(current.right);
        }
    }
}
```

Output:

```
1 2 3 4 5 6
```

We use a `front` pointer instead of `queue.shift()`. This avoids repeatedly shifting array elements.

### **Understand the recursive traversal**

Let's dry-run preorder.

```
        1
       / \
      2   3
     / \
    4   5
```

The execution order is:

1. Visit `1`.
2. Move left to `2`.
3. Visit `2`.
4. Move left to `4`.
5. Visit `4`.
6. Node `4` has no children. Return.
7. Move to `5`.
8. Visit `5`. Return.
9. Return to `1`.
10. Move right to `3`.
11. Visit `3`.

Output: `1 2 4 5 3`

The key idea is that each recursive call processes a smaller subtree.

### **Time and space complexity**

Let:

- `n` = number of nodes.
- `h` = height of the tree.

| Traversal   | Time | Auxiliary space |
| ----------- | ---- | --------------- |
| Preorder    | O(n) | O(h)            |
| Inorder     | O(n) | O(h)            |
| Postorder   | O(n) | O(h)            |
| Level Order | O(n) | O(w)            |

`w` is the maximum number of nodes at any level.

Why O(h) for recursive traversals?

The recursive call stack holds calls along the current path. A balanced tree has height O(log n). A skewed tree has height O(n).

### **Common tree interview questions**

**Q1. What is the difference between a binary tree and a Binary Search Tree?**

A binary tree allows any value arrangement.

A Binary Search Tree follows an ordering rule:

- Values smaller than a node go to its left.
- Values greater than a node go to its right.

**Q2. Which traversal gives sorted output in a BST?**

Inorder traversal.

**Q3. What is the maximum number of nodes at level L?**

Assuming the root is at level 0:

2^L

**Q4. What is the maximum number of nodes in a binary tree of height h?**

Assuming height counts edges:

2^(h+1)-1

**Q5. What happens when a binary tree becomes skewed?**

Its height can become O(n). Operations that depend on tree height can become slower.

### **Coding problem: Find the number of nodes**

Problem: Given the root of a binary tree, count all its nodes.

Solution:

```
function countNodes(root) {
    if (root === null) {
        return 0;
    }

    return 1 +
        countNodes(root.left) +
        countNodes(root.right);
}
```

Dry run:

```
        1
       / \
      2   3
     /
    4
```

- Node `4` returns 1.
- Node `2` returns 1 + 1 + 0 = 2.
- Node `3` returns 1.
- Node `1` returns 1 + 2 + 1 = 4.

Answer: `4`

Complexity:

- Time: O(n), because every node is visited once.
- Auxiliary space: O(h), due to recursion.

### **Coding problem: Find the maximum value**

```
function findMaximum(root) {
    if (root === null) {
        return -Infinity;
    }

    const leftMax = findMaximum(root.left);
    const rightMax = findMaximum(root.right);

    return Math.max(root.value, leftMax, rightMax);
}
```

For this tree:

```
        10
       /  \
      25   15
     / \
    5  30
```

The function compares all node values and returns `30`.

Complexity:

- Time: O(n).
- Auxiliary space: O(h).

This works for any binary tree. It does not require BST ordering.

## **Binary Search Tree (BST)**

A Binary Search Tree is a special type of binary tree.

It keeps values arranged in a specific order. This makes searching, insertion, and deletion efficient when the tree stays balanced.

### **BST property**

For every node:

- All values in its left subtree are smaller.
- All values in its right subtree are greater.
- Both subtrees must also follow the same rule.

Example:

```
          50
         /  \
       30    70
      / \    / \
     20 40  60 80
```

Check the root:

- Left values: 30, 20, 40. All smaller than 50.
- Right values: 70, 60, 80. All greater than 50.

This is a valid BST.

Important: The rule applies to the entire subtree, not only the immediate children.

### **Search in a BST**

Suppose you want to find `60`.

Start at the root, `50`.

1. Is 60 equal to 50? No.
2. Is 60 greater than 50? Yes. Move right.
3. Current node is 70.
4. Is 60 smaller than 70? Yes. Move left.
5. Found 60.

**Found in 3 comparisons**

JavaScript implementation:

```
function search(root, target) {
    if (root === null) {
        return false;
    }

    if (root.value === target) {
        return true;
    }

    if (target < root.value) {
        return search(root.left, target);
    }

    return search(root.right, target);
}
```

Dry run for `search(root, 60)`:

```
50 → 70 → 60
```

Complexity:

- Balanced BST: O(log n).
- Skewed BST: O(n).
- Recursive auxiliary space: O(h), where h is tree height.

### **Insert into a BST**

Suppose you want to insert `65`.

Start at 50.

- 65 > 50, move right.
- 65 < 70, move left.
- 65 > 60, move right.
- Right child of 60 is empty. Insert 65 there.

Result:

```
          50
         /  \
       30    70
      / \    / \
     20 40  60 80
               \
                65
```

JavaScript implementation:

```
function insert(root, value) {
    if (root === null) {
        return new Node(value);
    }

    if (value < root.value) {
        root.left = insert(root.left, value);
    } else if (value > root.value) {
        root.right = insert(root.right, value);
    }

    return root;
}
```

Notice the final `return root`.

It preserves the root reference and connects the newly created node to its parent.

This implementation ignores duplicate values.

Complexity:

- Balanced BST: O(log n).
- Skewed BST: O(n).
- Auxiliary space: O(h).

### **Find minimum and maximum**

In a BST:

- Minimum is the leftmost node.
- Maximum is the rightmost node.

Find minimum:

```
function findMin(root) {
    if (root === null) {
        return null;
    }

    while (root.left !== null) {
        root = root.left;
    }

    return root.value;
}
```

Find maximum:

```
function findMax(root) {
    if (root === null) {
        return null;
    }

    while (root.right !== null) {
        root = root.right;
    }

    return root.value;
}
```

For our original tree:

```
          50
         /  \
       30    70
      / \    / \
     20 40  60 80
```

- Minimum = 20.
- Maximum = 80.

Time complexity: O(h).

Auxiliary space: O(1).

### **Delete a node from a BST**

Deletion is one of the most important BST interview topics.

There are three cases.

**Case 1: Delete a leaf node**

A leaf has no children.

Delete `20`.

Before:

```
       50
      /
     30
    /
   20
```

After:

```
       50
      /
     30
```

Simply remove the node.

**Case 2: Delete a node with one child**

Delete `30`.

Before:

```
       50
      /
     30
       \
        40
```

After:

```
       50
      /
     40
```

Connect the parent directly to the deleted node's child.

**Case 3: Delete a node with two children**

Delete `50`.

Before:

```
          50
         /  \
       30    70
      / \    / \
     20 40  60 80
```

We need to preserve the BST ordering.

A common approach:

1. Find the inorder successor, the smallest value in the right subtree.
2. Copy that value into the node being deleted.
3. Delete the successor from the right subtree.

The inorder successor is `60`.

After deletion:

```
          60
         /  \
       30    70
      / \     \
     20 40    80
```

JavaScript implementation:

```
function deleteNode(root, key) {
    if (root === null) {
        return null;
    }

    if (key < root.value) {
        root.left = deleteNode(root.left, key);
    } else if (key > root.value) {
        root.right = deleteNode(root.right, key);
    } else {
        // Case 1: No children
        if (root.left === null && root.right === null) {
            return null;
        }

        // Case 2: Only right child
        if (root.left === null) {
            return root.right;
        }

        // Case 2: Only left child
        if (root.right === null) {
            return root.left;
        }

        // Case 3: Two children
        let successor = root.right;

        while (successor.left !== null) {
            successor = successor.left;
        }

        root.value = successor.value;

        root.right = deleteNode(root.right, successor.value);
    }

    return root;
}
```

The recursive calls reconnect the modified subtrees.

Complexity:

- Time: O(h).
- Auxiliary space: O(h).

### **BST traversal**

Remember the traversal rules:

| Traversal | Order               |
| --------- | ------------------- |
| Preorder  | Root → Left → Right |
| Inorder   | Left → Root → Right |
| Postorder | Left → Right → Root |

For a BST, inorder produces sorted values.

For example:

```
          50
         /  \
       30    70
      / \    / \
     20 40  60 80
```

Inorder output:

```
20 30 40 50 60 70 80
```

### **BST complexity**

| Operation         | Balanced BST | Skewed BST |
| ----------------- | ------------ | ---------- |
| Search            | O(log n)     | O(n)       |
| Insert            | O(log n)     | O(n)       |
| Delete            | O(log n)     | O(n)       |
| Find minimum      | O(log n)     | O(n)       |
| Find maximum      | O(log n)     | O(n)       |
| Inorder traversal | O(n)         | O(n)       |

The key factor is tree height.

### **Interview questions with answers**

Q1. Why is BST searching faster than searching an ordinary binary tree?

Answer: BST ordering lets us eliminate one entire subtree at each comparison. An ordinary binary tree has no such ordering guarantee.

Q2. Does every binary tree qualify as a BST?

Answer: No. A BST must satisfy the ordering rule at every node.

Q3. What is the inorder successor?

Answer: The smallest value greater than a given node's value. For a node with a right subtree, it is the leftmost node in that subtree.

Q4. What is the worst-case BST height?

Answer: O(n), when the tree becomes skewed.

Q5. How do you get sorted values from a BST?

Answer: Perform inorder traversal.

Q6. Why do we return `root` after insertion or deletion?

Answer: To return the updated subtree root and reconnect it correctly to its parent.

### **Self-balancing BSTs**

A normal BST can become skewed when values arrive in sorted order.

For example, inserting `10, 20, 30, 40, 50` may create:

```
10
  \
   20
     \
      30
        \
         40
           \
            50
```

Search now takes O(n).

Self-balancing BSTs keep the height close to O(log n).

Two important examples:

- AVL Tree: Maintains balance using rotations and a balance factor.
- Red-Black Tree: Uses node colors and balancing rules to control tree height.

Both provide O(log n) search, insertion, and deletion.

## **Important Binary Tree Interview Problems**

Now let's solve the most common binary tree problems.

We'll use this tree for the first few examples:

```
          1
         / \
        2   3
       / \   \
      4   5   6
```

Our `Node` class:

```
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
```

## **Find the maximum depth of a binary tree**

Maximum depth is the number of nodes along the longest path from the root to a leaf.

Example:

```
          1
         / \
        2   3
       / \
      4   5
```

Longest path: `1 → 2 → 4`

Maximum depth = 3 nodes.

**Approach**

- If the node is null, return 0.
- Find the left subtree depth.
- Find the right subtree depth.
- Return 1 + the larger depth.

```
function maxDepth(root) {
    if (root === null) {
        return 0;
    }

    const leftDepth = maxDepth(root.left);
    const rightDepth = maxDepth(root.right);

    return 1 + Math.max(leftDepth, rightDepth);
}
```

Dry run:

```
maxDepth(4) = 1
maxDepth(5) = 1
maxDepth(2) = 1 + max(1, 1) = 2
maxDepth(3) = 1
maxDepth(1) = 1 + max(2, 1) = 3
```

Complexity:

- Time: O(n).
- Auxiliary space: O(h), recursion stack.

## **Find the minimum depth**

Minimum depth is the number of nodes along the shortest path from the root to a leaf.

Important: A missing child is not a leaf.

Consider:

```
       1
      /
     2
    /
   3
```

Minimum depth is 3, not 1.

```
function minDepth(root) {
    if (root === null) {
        return 0;
    }

    if (root.left === null) {
        return 1 + minDepth(root.right);
    }

    if (root.right === null) {
        return 1 + minDepth(root.left);
    }

    return 1 + Math.min(
        minDepth(root.left),
        minDepth(root.right)
    );
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(h).

## **Check whether a binary tree is balanced**

A height-balanced binary tree has a height difference of at most 1 between the left and right subtrees of every node.

The condition is:

|leftHeight-rightHeight| <= 1

Example of a balanced tree:

```
        1
       / \
      2   3
     /
    4
```

Example of an unbalanced tree:

```
        1
       /
      2
     /
    3
   /
  4
```

**Optimized solution**

Instead of calculating height repeatedly, calculate it once for each node.

Return `-1` when an imbalance is found.

```
function checkHeight(root) {
    if (root === null) {
        return 0;
    }

    const leftHeight = checkHeight(root.left);

    if (leftHeight === -1) {
        return -1;
    }

    const rightHeight = checkHeight(root.right);

    if (rightHeight === -1) {
        return -1;
    }

    if (Math.abs(leftHeight - rightHeight) > 1) {
        return -1;
    }

    return 1 + Math.max(leftHeight, rightHeight);
}

function isBalanced(root) {
    return checkHeight(root) !== -1;
}
```

Why is this optimized?

A straightforward solution calculates subtree heights repeatedly. Its worst-case time can reach O(n²).

This solution visits each node once.

Complexity:

- Time: O(n).
- Auxiliary space: O(h).

## **Find the diameter of a binary tree**

Diameter means the length of the longest path between any two nodes.

The path does not have to pass through the root.

Consider:

```
          1
         / \
        2   3
       / \
      4   5
```

Longest path:

```
4 → 2 → 1 → 3
```

Diameter = 3 edges.

At every node, calculate:

diameterThroughNode = leftHeight + rightHeight

Keep track of the maximum.

```
function diameterOfBinaryTree(root) {
    let diameter = 0;

    function height(node) {
        if (node === null) {
            return 0;
        }

        const leftHeight = height(node.left);
        const rightHeight = height(node.right);

        diameter = Math.max(
            diameter,
            leftHeight + rightHeight
        );

        return 1 + Math.max(leftHeight, rightHeight);
    }

    height(root);

    return diameter;
}
```

Dry run:

- Node 4: height 1.
- Node 5: height 1.
- Node 2: left height 1, right height 1. Diameter through 2 = 2.
- Node 3: height 1.
- Node 1: left height 2, right height 1. Diameter through 1 = 3.

Answer: `3`.

Complexity:

- Time: O(n).
- Auxiliary space: O(h).

Note: This implementation returns diameter in edges. Some problems ask for the number of nodes on the path. In that case, add 1 to the edge count for a non-empty tree.

## **Lowest Common Ancestor (LCA)**

The Lowest Common Ancestor of two nodes is the lowest node in the tree that has both nodes as descendants. A node can be its own descendant for this definition.

Example:

```
          1
         / \
        2   3
       / \
      4   5
```

Find LCA of `4` and `5`.

Answer: `2`.

Find LCA of `4` and `3`.

Answer: `1`.

**Solution for a general binary tree**

```
function lowestCommonAncestor(root, p, q) {
    if (root === null) {
        return null;
    }

    if (root === p || root === q) {
        return root;
    }

    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);

    if (left !== null && right !== null) {
        return root;
    }

    return left !== null ? left : right;
}
```

Here, `p` and `q` are node references, not just values.

How it works:

1. If the current node is null, return null.
2. If the current node is either target, return it.
3. Search the left subtree.
4. Search the right subtree.
5. If both searches find a target, the current node is the LCA.
6. Otherwise, return whichever side found a target.

Complexity:

- Time: O(n).
- Auxiliary space: O(h).

This version assumes both target nodes exist in the tree.

## **Check whether two trees are identical**

Two trees are identical when:

- Their structures match.
- Their corresponding node values match.

```
function isSameTree(p, q) {
    if (p === null && q === null) {
        return true;
    }

    if (p === null || q === null) {
        return false;
    }

    if (p.value !== q.value) {
        return false;
    }

    return (
        isSameTree(p.left, q.left) &&
        isSameTree(p.right, q.right)
    );
}
```

Complexity:

- Time: O(n), where n is the number of nodes compared, assuming similarly sized trees.
- Auxiliary space: O(h).

## **Invert a binary tree**

Inverting a binary tree means swapping the left and right children at every node.

Before:

```
        1
       / \
      2   3
     / \
    4   5
```

After:

```
        1
       / \
      3   2
         / \
        5   4
```

JavaScript:

```
function invertTree(root) {
    if (root === null) {
        return null;
    }

    const temp = root.left;
    root.left = root.right;
    root.right = temp;

    invertTree(root.left);
    invertTree(root.right);

    return root;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(h).

This modifies the original tree.

## **Important interview revision**

| Problem                | Main technique          | Time |
| ---------------------- | ----------------------- | ---- |
| Maximum depth          | Recursion               | O(n) |
| Minimum depth          | Recursion               | O(n) |
| Balanced tree          | Height calculation      | O(n) |
| Diameter               | Height + global maximum | O(n) |
| Lowest common ancestor | Recursive search        | O(n) |
| Same tree              | Recursive comparison    | O(n) |
| Invert tree            | Recursive swapping      | O(n) |

## **Common interview questions**

**Q1. Why does the diameter not always pass through the root?**

Because the longest path might exist entirely inside one subtree.

**Q2. Why is the optimized balanced-tree solution O(n)?**

Each node's height is calculated once. We avoid repeatedly traversing the same subtrees.

**Q3. What is the difference between depth and height?**

Depth measures distance from the root to a node. Height measures the longest downward distance from a node to a leaf.

**Q4. What does&#x20;**`-1`**&#x20;represent in the balanced-tree implementation?**

It is a special signal indicating an unbalanced subtree. It is not a valid height.

**Q5. What is the difference between LCA in a BST and a normal binary tree?**

A BST uses value ordering to find the LCA efficiently, often in O(h). A general binary tree needs to search its subtrees, taking O(n) time in this approach.

## **Advanced Binary Tree Problems**

Let's continue with tree construction, iterative traversal, and advanced traversal patterns.

## **Iterative tree traversal**

So far, we used recursion for preorder, inorder, and postorder.

We can also perform these traversals using an explicit stack.

### **A. Iterative preorder**

Order: Root → Left → Right.

```
function preorderIterative(root) {
    if (root === null) return [];

    const stack = [root];
    const result = [];

    while (stack.length > 0) {
        const current = stack.pop();

        result.push(current.value);

        // Push right first, so left is processed first.
        if (current.right !== null) {
            stack.push(current.right);
        }

        if (current.left !== null) {
            stack.push(current.left);
        }
    }

    return result;
}
```

Why push right first?

A stack follows LIFO, Last In, First Out.

If we push the right child first, the left child comes out first.

Example:

```
        1
       / \
      2   3
     / \
    4   5
```

Output: `[1, 2, 4, 5, 3]`

Complexity:

- Time: O(n).
- Auxiliary space: O(h) for a typical balanced tree, O(n) worst case.

### **B. Iterative inorder**

Order: Left → Root → Right.

```
function inorderIterative(root) {
    const stack = [];
    const result = [];

    let current = root;

    while (current !== null || stack.length > 0) {

        // Go as far left as possible.
        while (current !== null) {
            stack.push(current);
            current = current.left;
        }

        // Process the node.
        current = stack.pop();
        result.push(current.value);

        // Visit its right subtree.
        current = current.right;
    }

    return result;
}
```

Output: `[4, 2, 5, 1, 3]`

The important idea is that we keep pushing nodes while moving left. Once we cannot move left, we process the most recently stored node.

### **C. Iterative postorder**

Order: Left → Right → Root.

One straightforward method uses two stacks.

```
function postorderIterative(root) {
    if (root === null) return [];

    const stack1 = [root];
    const stack2 = [];
    const result = [];

    while (stack1.length > 0) {
        const current = stack1.pop();

        stack2.push(current);

        if (current.left !== null) {
            stack1.push(current.left);
        }

        if (current.right !== null) {
            stack1.push(current.right);
        }
    }

    while (stack2.length > 0) {
        result.push(stack2.pop().value);
    }

    return result;
}
```

Output: `[4, 5, 2, 3, 1]`

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

## **Construct a binary tree from traversals**

This is a common interview problem.

Suppose you receive:

```
const preorder = [3, 9, 20, 15, 7];
const inorder = [9, 3, 15, 20, 7];
```

Build the original tree.

```
        3
       / \
      9   20
         /  \
        15   7
```

### **Understand the logic**

Preorder follows:

Root → Left → Right.

Therefore, the first preorder element is always the root.

Here, the root is `3`.

Inorder follows:

Left → Root → Right.

Find `3` in the inorder array:

```
[9]  3  [15, 20, 7]
```

Everything before `3` belongs to the left subtree.

Everything after `3` belongs to the right subtree.

Repeat this process recursively.

### **JavaScript implementation**

```
function buildTree(preorder, inorder) {
    let preIndex = 0;

    const inorderMap = new Map();

    for (let i = 0; i < inorder.length; i++) {
        inorderMap.set(inorder[i], i);
    }

    function build(left, right) {
        if (left > right) {
            return null;
        }

        const rootValue = preorder[preIndex++];

        const root = new Node(rootValue);

        const mid = inorderMap.get(rootValue);

        root.left = build(left, mid - 1);
        root.right = build(mid + 1, right);

        return root;
    }

    return build(0, inorder.length - 1);
}
```

Complexity:

- Time: O(n), using a Map for inorder positions.
- Auxiliary space: O(n), including the Map and recursion stack.

Important assumptions:

- All node values are unique.
- Both traversals describe the same binary tree.

## **Level order traversal, level by level**

Previously, we printed all nodes in level order.

Now let's return each level separately.

Expected output:

```
[
    [1],
    [2, 3],
    [4, 5, 6]
]
```

### **Solution**

```
function levelOrderByLevel(root) {
    if (root === null) return [];

    const queue = [root];
    let front = 0;

    const result = [];

    while (front < queue.length) {
        const levelSize = queue.length - front;
        const level = [];

        for (let i = 0; i < levelSize; i++) {
            const current = queue[front++];

            level.push(current.value);

            if (current.left !== null) {
                queue.push(current.left);
            }

            if (current.right !== null) {
                queue.push(current.right);
            }
        }

        result.push(level);
    }

    return result;
}
```

The key line is:

```
const levelSize = queue.length - front;
```

It records how many nodes belong to the current level before we add the next level's children.

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

## **Zigzag level order traversal**

Normal level order visits:

```
1
2 3
4 5 6
```

Zigzag traversal alternates direction:

```
1
3 2
4 5 6
```

### **Solution**

```
function zigzagLevelOrder(root) {
    if (root === null) return [];

    const queue = [root];
    let front = 0;

    const result = [];
    let leftToRight = true;

    while (front < queue.length) {
        const levelSize = queue.length - front;
        const level = [];

        for (let i = 0; i < levelSize; i++) {
            const current = queue[front++];

            level.push(current.value);

            if (current.left !== null) {
                queue.push(current.left);
            }

            if (current.right !== null) {
                queue.push(current.right);
            }
        }

        if (!leftToRight) {
            level.reverse();
        }

        result.push(level);
        leftToRight = !leftToRight;
    }

    return result;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

## **Right side view of a binary tree**

Imagine looking at the tree from its right side.

You should see the rightmost node at each level.

Example:

```
        1
       / \
      2   3
       \   \
        5   4
```

Right side view:

```
[1, 3, 4]
```

### **Solution**

```
function rightSideView(root) {
    if (root === null) return [];

    const queue = [root];
    let front = 0;

    const result = [];

    while (front < queue.length) {
        const levelSize = queue.length - front;

        for (let i = 0; i < levelSize; i++) {
            const current = queue[front++];

            if (i === levelSize - 1) {
                result.push(current.value);
            }

            if (current.left !== null) {
                queue.push(current.left);
            }

            if (current.right !== null) {
                queue.push(current.right);
            }
        }
    }

    return result;
}
```

The last node processed at each level is the rightmost node.

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

## **Vertical order traversal**

This is a more advanced tree problem.

Assign each node a horizontal position:

- Root: column 0.
- Left child: parent column − 1.
- Right child: parent column + 1.

Example:

```
          1
         / \
        2   3
       / \ / \
      4  5 6  7
```

Column positions:

```
Column -2: 4
Column -1: 2
Column  0: 1, 5, 6
Column +1: 3
Column +2: 7
```

A simple vertical grouping solution:

```
function verticalOrder(root) {
    if (root === null) return [];

    const map = new Map();
    const queue = [[root, 0]];
    let front = 0;

    let minColumn = 0;
    let maxColumn = 0;

    while (front < queue.length) {
        const [node, column] = queue[front++];

        if (!map.has(column)) {
            map.set(column, []);
        }

        map.get(column).push(node.value);

        minColumn = Math.min(minColumn, column);
        maxColumn = Math.max(maxColumn, column);

        if (node.left !== null) {
            queue.push([node.left, column - 1]);
        }

        if (node.right !== null) {
            queue.push([node.right, column + 1]);
        }
    }

    const result = [];

    for (let col = minColumn; col <= maxColumn; col++) {
        result.push(map.get(col));
    }

    return result;
}
```

Output:

```
[
    [4],
    [2],
    [1, 5, 6],
    [3],
    [7]
]
```

This version groups nodes by column in BFS order. Some interview problems define additional sorting rules for nodes sharing the same row and column. Those require extra sorting.

Complexity:

- Time: O(n), excluding any extra sorting.
- Auxiliary space: O(n).

## **Boundary traversal**

Boundary traversal visits the outside boundary of a binary tree in anti-clockwise order.

It consists of:

1. Root.
2. Left boundary, excluding leaves.
3. All leaf nodes from left to right.
4. Right boundary in reverse order, excluding leaves.

Example:

```
          1
         / \
        2   3
       / \   \
      4   5   6
         / \   \
        7   8   9
```

Boundary traversal:

```
1 → 2 → 4 → 7 → 8 → 9 → 6 → 3
```

This problem combines tree traversal, boundary conditions, and careful handling of leaf nodes.

We will focus on the implementation when revising advanced tree problems.

## **Interview questions**

**Q1. Why do we push the right child first in iterative preorder?**

Because a stack follows LIFO. Pushing right first ensures the left child is processed first.

**Q2. Why do we use a Map when constructing a tree from preorder and inorder?**

To find each root's position in inorder in O(1) average time instead of repeatedly scanning the array.

**Q3. Why do we use BFS for level order traversal?**

A queue processes nodes in the same order they appear level by level.

**Q4. What is the difference between vertical order and level order?**

Level order groups nodes by depth. Vertical order groups them by horizontal column.

**Q5. What is the time complexity of traversing a tree?**

O(n), because every node is visited once.

**Q6. Can preorder and postorder alone uniquely construct every binary tree?**

No. In general, they do not uniquely identify the tree. Additional constraints or traversal information are needed.


## **Tries (Prefix Trees)**

A Trie is a tree-based data structure used to store and search strings efficiently.

It is especially useful when multiple words share common prefixes.

Examples:

- Google search autocomplete.
- Dictionary word lookup.
- Search suggestions.
- Spell checking.
- Word games.

### **Why do we need a Trie?**

Suppose you have these words:

```
["cat", "car", "care", "dog", "door"]
```

If you use an array, searching for a word requires checking stored words.

A Trie shares common prefixes.

For example, `cat`, `car`, and `care` share the prefix `ca`.

Conceptually:

```
             root
            /    \
           c      d
           |      |
           a      o
          / \     |
         t   r    g
             |    |
             e    r
```

Each edge represents a character.

Each path from the root represents a prefix.

A special marker identifies the end of a complete word.

### **How does a Trie node work?**

Each node stores:

1. Its children.
2. Whether a complete word ends at that node.

JavaScript implementation:

```
class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}
```

Why use a Map?

Because each character points to its corresponding child node.

For example:

```
node.children.set("a", new TrieNode());
```

This creates a child for character `a`.

### **Implement a Trie**

First, create the Trie class.

```
class Trie {
    constructor() {
        this.root = new TrieNode();
    }
}
```

The root represents the starting point. It does not represent a character.

### **Insert a word**

Suppose we insert `"cat"`.

Step by step:

1. Start at the root.
2. Check whether child `c` exists.
3. If not, create it.
4. Move to `c`.
5. Repeat for `a`.
6. Repeat for `t`.
7. Mark `t` as the end of a word.

```
insert(word) {
    let current = this.root;

    for (const char of word) {
        if (!current.children.has(char)) {
            current.children.set(char, new TrieNode());
        }

        current = current.children.get(char);
    }

    current.isEndOfWord = true;
}
```

Now insert:

```
trie.insert("cat");
trie.insert("car");
trie.insert("care");
```

The shared prefix `ca` is stored once.

Important: `car` and `care` share nodes, but the `r` node must be marked as the end of a word because `car` is a complete word.

### **Search for a complete word**

Suppose you search for `"cat"`.

Follow the characters:

```
root → c → a → t
```

If every character exists and the final node has `isEndOfWord === true`, the word exists.

```
search(word) {
    let current = this.root;

    for (const char of word) {
        if (!current.children.has(char)) {
            return false;
        }

        current = current.children.get(char);
    }

    return current.isEndOfWord;
}
```

Why check `isEndOfWord`?

Because finding a path does not guarantee the complete word exists.

For example, if you inserted `"care"`:

- Search `"car"` should return false if `"car"` was never inserted.
- Search `"care"` should return true.

### **Search for a prefix**

Prefix search checks whether a path exists. It does not require the final node to mark a complete word.

```
startsWith(prefix) {
    let current = this.root;

    for (const char of prefix) {
        if (!current.children.has(char)) {
            return false;
        }

        current = current.children.get(char);
    }

    return true;
}
```

Suppose you inserted:

```
["cat", "car", "care", "dog"]
```

| Search             | Result |
| ------------------ | ------ |
| `search("cat")`    | true   |
| `search("car")`    | true   |
| `search("ca")`     | false  |
| `startsWith("ca")` | true   |
| `startsWith("do")` | true   |
| `startsWith("z")`  | false  |

### **Complete Trie implementation**

```
class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let current = this.root;

        for (const char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }

            current = current.children.get(char);
        }

        current.isEndOfWord = true;
    }

    search(word) {
        let current = this.root;

        for (const char of word) {
            if (!current.children.has(char)) {
                return false;
            }

            current = current.children.get(char);
        }

        return current.isEndOfWord;
    }

    startsWith(prefix) {
        let current = this.root;

        for (const char of prefix) {
            if (!current.children.has(char)) {
                return false;
            }

            current = current.children.get(char);
        }

        return true;
    }
}
```

Test it:

```
const trie = new Trie();

trie.insert("cat");
trie.insert("car");
trie.insert("care");
trie.insert("dog");

console.log(trie.search("cat"));       // true
console.log(trie.search("care"));      // true
console.log(trie.search("ca"));        // false
console.log(trie.startsWith("ca"));    // true
console.log(trie.startsWith("do"));    // true
console.log(trie.search("cow"));       // false
```

### **Delete a word from a Trie**

Deletion is more complicated because words share prefixes.

Suppose we inserted:

```
["car", "care", "cat"]
```

Now delete `"car"`.

We must remove the word-ending marker from `r`, but we must not remove the `r` node because `"care"` still needs it.

We can recursively delete nodes only when they have:

- No children.
- No word-ending marker.

```
delete(word) {
    function remove(node, index) {
        if (index === word.length) {
            if (!node.isEndOfWord) {
                return false;
            }

            node.isEndOfWord = false;
            return node.children.size === 0;
        }

        const char = word[index];
        const child = node.children.get(char);

        if (!child) {
            return false;
        }

        const shouldDeleteChild = remove(child, index + 1);

        if (shouldDeleteChild) {
            node.children.delete(char);
        }

        return !node.isEndOfWord && node.children.size === 0;
    }

    remove(this.root, 0);
}
```

This method belongs inside the `Trie` class.

### **Trie complexity**

Let `L` be the length of the word or prefix.

| Operation     | Time complexity |
| ------------- | --------------- |
| Insert        | O(L) expected   |
| Search        | O(L) expected   |
| Prefix search | O(L) expected   |
| Delete        | O(L) expected   |

Space complexity depends on how many unique prefixes are stored.

For N words with an average length L, the worst-case space is O(N × L).

A Trie shares common prefixes, so actual storage is often smaller.

### **Common Trie interview problems**

**Q1. What is the difference between a Trie and a HashMap?**

A HashMap stores key-value pairs. A Trie stores characters in a shared prefix structure.

**Q2. Why do we need&#x20;**`isEndOfWord`**?**

To distinguish a complete word from a prefix.

**Q3. Can a Trie store duplicate words?**

The basic implementation does not count duplicates. Inserting an existing word simply leaves its end marker true.

**Q4. Why shouldn't we delete a shared prefix node?**

Other words might depend on that node.

**Q5. Where are Tries useful?**

Autocomplete, prefix matching, dictionaries, and word search.


## **Backtracking**

Backtracking is a problem-solving technique used to explore multiple possible solutions.

You make a choice, explore its result, and undo the choice when you need to try another path.

It is commonly used in:

- Subsets and permutations.
- Combination Sum.
- N-Queens.
- Sudoku Solver.
- Word Search.
- Maze problems.

### **What is backtracking?**

Consider this problem:

You have three numbers:

```
[1, 2, 3]
```

You want to generate every possible subset.

Possible answers:

```
[]
[1]
[2]
[3]
[1, 2]
[1, 3]
[2, 3]
[1, 2, 3]
```

For every number, you have two choices:

1. Include the number.
2. Exclude the number.

This creates a decision tree.

The basic backtracking process:

```
1. Make a choice.
2. Explore the next possibility.
3. Undo your choice.
4. Try another possibility.
```

The undo step is called backtracking.

### **Backtracking versus normal recursion**

Recursion means a function calls itself.

Backtracking uses recursion to explore different choices.

Example of normal recursion:

```
function countdown(n) {
    if (n === 0) return;

    console.log(n);
    countdown(n - 1);
}
```

Example of backtracking:

```
function generate(index, path) {
    if (index === 3) {
        console.log(path);
        return;
    }

    // Choice 1: Include the number
    path.push(index + 1);
    generate(index + 1, path);

    // Undo the choice
    path.pop();

    // Choice 2: Exclude the number
    generate(index + 1, path);
}
```

The important difference is that backtracking explores alternative choices and restores the previous state between branches.

### **Problem: Generate all subsets**

Input:

```
[1, 2, 3]
```

Output:

```
[
    [],
    [1],
    [1, 2],
    [1, 2, 3],
    [1, 3],
    [2],
    [2, 3],
    [3]
]
```

There are 2^n possible subsets because every element has two choices.

**Step 1: Write the function**

```
function subsets(nums) {
    const result = [];
    const path = [];

    function backtrack(index) {
        if (index === nums.length) {
            result.push([...path]);
            return;
        }

        // Include current element
        path.push(nums[index]);
        backtrack(index + 1);

        // Undo inclusion
        path.pop();

        // Exclude current element
        backtrack(index + 1);
    }

    backtrack(0);

    return result;
}
```

**Step 2: Understand the execution**

For `[1, 2]`:

```
                    []
                 /      \
              [1]        []
             /   \      /   \
         [1,2]   [1]   [2]   []
```

The leaves give all four subsets.

**Why use&#x20;**`path.pop()`**?**

Suppose you include `1` and explore all possibilities after it.

When that branch finishes, you must remove `1` before exploring the branch where `1` is excluded.

**Why use&#x20;**`[...path]`**?**

Because arrays are reference types.

If you push `path` directly into `result`, later changes to `path` also affect the stored reference.

`[...path]` creates a separate shallow copy.

Complexity:

- Time: O(n × 2ⁿ), including copying each subset.
- Auxiliary space: O(n) for the recursion stack and current path, excluding output.
- Output space: O(n × 2ⁿ).

### **Problem: Generate all permutations**

A subset selects elements. A permutation arranges elements in different orders.

Input:

```
[1, 2, 3]
```

Output:

```
[
    [1, 2, 3],
    [1, 3, 2],
    [2, 1, 3],
    [2, 3, 1],
    [3, 1, 2],
    [3, 2, 1]
]
```

Number of permutations:

n!

For three elements:

3! = 3 * 2 * 1 = 6

**Solution using a visited array**

```
function permutations(nums) {
    const result = [];
    const path = [];
    const used = new Array(nums.length).fill(false);

    function backtrack() {
        if (path.length === nums.length) {
            result.push([...path]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {
            if (used[i]) {
                continue;
            }

            path.push(nums[i]);
            used[i] = true;

            backtrack();

            // Undo the choice
            path.pop();
            used[i] = false;
        }
    }

    backtrack();

    return result;
}
```

**Dry run**

Input:

```
[1, 2]
```

1. Choose 1.
2. Choose 2.
3. Store `[1, 2]`.
4. Remove 2 and mark it unused.
5. Return and remove 1.
6. Choose 2.
7. Choose 1.
8. Store `[2, 1]`.

Output:

```
[[1, 2], [2, 1]]
```

Complexity:

- Time: O(n × n!), including copying results.
- Auxiliary space: O(n), excluding output.

### **Problem: Combination Sum**

Given an array of positive integers and a target, find all combinations whose sum equals the target.

You can reuse each number multiple times.

Input:

```
candidates = [2, 3, 6, 7];
target = 7;
```

Output:

```
[
    [2, 2, 3],
    [7]
]
```

**Approach**

At every position, you have two choices:

- Include the current number and stay at the same index, because reuse is allowed.
- Skip the current number and move to the next index.

```
function combinationSum(candidates, target) {
    const result = [];
    const path = [];

    function backtrack(index, remaining) {
        if (remaining === 0) {
            result.push([...path]);
            return;
        }

        if (index === candidates.length || remaining < 0) {
            return;
        }

        // Include current number
        path.push(candidates[index]);

        backtrack(
            index,
            remaining - candidates[index]
        );

        // Undo inclusion
        path.pop();

        // Exclude current number
        backtrack(index + 1, remaining);
    }

    backtrack(0, target);

    return result;
}
```

Why does the include branch use the same index?

Because we are allowed to reuse the current candidate.

Why does the exclude branch use `index + 1`?

Because we have decided not to use the current candidate anymore.

Complexity: Exponential in the worst case. The exact number of explored branches depends on the candidates and target. Output space also depends on the number and length of combinations.

Assumption: Candidates are distinct positive integers.

### **Problem: Word Search**

Given a character grid and a word, determine whether the word exists.

You can move:

- Up.
- Down.
- Left.
- Right.

You cannot reuse the same cell within one word path.

Example:

```
const board = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"]
];

const word = "ABCCED";
```

Answer: `true`.

**Solution**

```
function exist(board, word) {
    const rows = board.length;
    const cols = board[0].length;

    function backtrack(row, col, index) {
        if (index === word.length) {
            return true;
        }

        if (
            row < 0 || row >= rows ||
            col < 0 || col >= cols ||
            board[row][col] !== word[index]
        ) {
            return false;
        }

        const char = board[row][col];

        // Mark this cell as visited
        board[row][col] = "#";

        const found =
            backtrack(row + 1, col, index + 1) ||
            backtrack(row - 1, col, index + 1) ||
            backtrack(row, col + 1, index + 1) ||
            backtrack(row, col - 1, index + 1);

        // Restore the original cell
        board[row][col] = char;

        return found;
    }

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (backtrack(row, col, 0)) {
                return true;
            }
        }
    }

    return false;
}
```

The key backtracking step is:

```
board[row][col] = "#";

// Explore neighboring cells

board[row][col] = char;
```

We temporarily mark the cell to prevent revisiting it in the same path. Then we restore it.

Complexity:

- Time: O(R × C × 4 × 3^(L-1)) upper bound, where L is word length. After the first move, there are at most three new directions because we cannot immediately revisit the previous cell.
- Auxiliary space: O(L) for recursion.

This implementation assumes a non-empty rectangular board.

### **N-Queens problem**

This is a classic advanced backtracking problem.

Place N queens on an N × N chessboard so that no two queens attack each other.

Queens attack along:

- Rows.
- Columns.
- Diagonals.

For N = 4, one valid arrangement is:

```
. Q . .
. . . Q
Q . . .
. . Q .
```

We place one queen per row.

For each row:

1. Try each column.
2. Check whether the column is safe.
3. Check both diagonals.
4. Place the queen.
5. Move to the next row.
6. Undo the placement if we need to explore another option.

A queen at `(row, col)` shares a diagonal with another position `(r, c)` when:

|row-r|=|col-c|

This is the key diagonal condition.

### **Common backtracking interview questions**

**Q1. What are the main steps of backtracking?**

Choose, explore, undo, and try another choice.

**Q2. Why do we copy the current path before storing it?**

To prevent later modifications from changing previously stored results.

**Q3. What is the difference between subsets and permutations?**

Subsets select elements without considering order. Permutations arrange elements, so order matters.

**Q4. Why do we need a visited array for permutations?**

To prevent using the same array element more than once in a single permutation.

**Q5. What is pruning?**

Pruning means stopping a branch early when it cannot produce a valid solution.

For example, in Combination Sum, if the remaining target becomes negative, we stop exploring that branch.

**Q6. Is every recursive problem a backtracking problem?**

No. Backtracking specifically explores choices and usually reverses them to try alternatives.

## **How to recognize backtracking problems**

Look for phrases such as:

- Generate all possible combinations.
- Find all permutations.
- Find every valid arrangement.
- Explore all paths.
- Place items under constraints.
- Find all solutions satisfying certain conditions.

A common backtracking template is:

```
function backtrack(state) {
    if (solutionFound(state)) {
        saveSolution(state);
        return;
    }

    for (const choice of availableChoices(state)) {
        if (!isValid(choice, state)) {
            continue;
        }

        makeChoice(choice, state);

        backtrack(state);

        undoChoice(choice, state);
    }
}
```

This is the structure behind many interview problems.


## **Greedy Algorithms**

Greedy algorithms solve problems by making the best available choice at each step.

They do not normally reconsider earlier choices.

The goal is to reach a globally optimal solution through locally optimal decisions.

### **Understand the greedy approach**

Suppose you have coins:

```
[10, 5, 2, 1]
```

You need to make an amount of 18 using the fewest coins.

Greedy approach:

1. Choose the largest coin that does not exceed 18. Choose 10.
2. Remaining amount = 8.
3. Choose 5.
4. Remaining amount = 3.
5. Choose 2.
6. Remaining amount = 1.
7. Choose 1.

Answer:

```
[10, 5, 2, 1]
```

Total coins = 4.

At each step, we choose the largest possible coin.

Important: Greedy does not work for every problem. This coin strategy works for this denomination system, but not for every possible set of denominations.

### **Greedy versus brute force versus dynamic programming**

Suppose you need to choose activities that do not overlap.

- Brute force: Try every possible combination.
- Greedy: Choose the activity that finishes earliest, then repeat.
- Dynamic Programming: Compare multiple possible choices and store optimal results for smaller subproblems.

Greedy is often simpler and faster, but it needs a correctness argument.

## **Problem: Activity Selection**

You are given activities with start and finish times.

Select the maximum number of non-overlapping activities.

Input:

```
const activities = [
    [1, 3],
    [2, 5],
    [4, 6],
    [6, 8],
    [5, 9]
];
```

Each activity is represented as:

```
[startTime, finishTime]
```

### **Approach**

Choose the activity that finishes earliest.

Why?

It leaves the maximum remaining time for future activities.

Steps:

1. Sort activities by finish time.
2. Select the first activity.
3. Check the next activity.
4. Select it if its start time is greater than or equal to the last selected finish time.

### **JavaScript solution**

```
function activitySelection(activities) {
    activities.sort((a, b) => a[1] - b[1]);

    const selected = [];

    let lastFinishTime = -Infinity;

    for (const activity of activities) {
        const [start, finish] = activity;

        if (start >= lastFinishTime) {
            selected.push(activity);
            lastFinishTime = finish;
        }
    }

    return selected;
}

const activities = [
    [1, 3],
    [2, 5],
    [4, 6],
    [6, 8],
    [5, 9]
];

console.log(activitySelection(activities));
```

Output:

```
[
    [1, 3],
    [4, 6],
    [6, 8]
]
```

Three activities are selected.

Complexity:

- Sorting: O(n log n).
- Traversal: O(n).
- Total time: O(n log n).
- Auxiliary space: O(1) excluding sorting implementation and output.

Note: This implementation sorts the original input array.

## **Problem: Fractional Knapsack**

You have a bag with a maximum capacity.

Each item has:

- Weight.
- Value.

You can take a fraction of an item.

Example:

```
const items = [
    { weight: 10, value: 60 },
    { weight: 20, value: 100 },
    { weight: 30, value: 120 }
];

const capacity = 50;
```

### **Approach**

Calculate value per unit weight:

ratio = value/weight 

Choose items with the highest ratio first.

| Item | Weight | Value | Value/Weight |
| ---- | ------ | ----- | ------------ |
| A    | 10     | 60    | 6            |
| B    | 20     | 100   | 5            |
| C    | 30     | 120   | 4            |

Take:

- All of A: value 60.
- All of B: value 100.
- 20 weight units of C: value 80.

Total value = 240.

### **JavaScript solution**

```
function fractionalKnapsack(items, capacity) {
    items.sort((a, b) =>
        (b.value / b.weight) - (a.value / a.weight)
    );

    let totalValue = 0;

    for (const item of items) {
        if (capacity === 0) {
            break;
        }

        if (item.weight <= capacity) {
            totalValue += item.value;
            capacity -= item.weight;
        } else {
            const fraction = capacity / item.weight;

            totalValue += item.value * fraction;
            capacity = 0;
        }
    }

    return totalValue;
}
```

Answer: `240`.

Complexity:

- Time: O(n log n).
- Auxiliary space: O(1) excluding sorting implementation.

Important interview distinction:

Fractional Knapsack can be solved optimally using this greedy approach.

0/1 Knapsack does not generally work with this greedy strategy because you must take each item completely or leave it.

## **Problem: Minimum number of platforms**

A railway station has trains arriving and departing at different times.

Find the minimum number of platforms needed so no train waits.

Input:

```
const arrival = [900, 940, 950, 1100, 1500, 1800];

const departure = [910, 1200, 1120, 1130, 1900, 2000];
```

### **Approach**

Sort arrival and departure times separately.

Use two pointers:

- `i` tracks the next arriving train.
- `j` tracks the next departing train.

If a train arrives before the earliest relevant departure, we need another platform.

Otherwise, a train has departed, freeing a platform.

```
function minimumPlatforms(arrival, departure) {
    const arr = [...arrival].sort((a, b) => a - b);
    const dep = [...departure].sort((a, b) => a - b);

    let i = 0;
    let j = 0;

    let platforms = 0;
    let maxPlatforms = 0;

    while (i < arr.length) {
        if (arr[i] <= dep[j]) {
            platforms++;

            maxPlatforms = Math.max(
                maxPlatforms,
                platforms
            );

            i++;
        } else {
            platforms--;
            j++;
        }
    }

    return maxPlatforms;
}
```

Output:

```
3
```

Why do we use `<=`?

This implementation assumes a train arriving at the exact departure time still needs a separate platform.

If your problem states that the departing train frees the platform at that exact time, use `<` instead.

Complexity:

- Time: O(n log n).
- Auxiliary space: O(n) for the copied arrays.

## **Problem: Jump Game**

You are given an array.

Each element represents the maximum number of steps you can jump forward from that position.

Determine whether you can reach the last index.

Input:

```
[2, 3, 1, 1, 4]
```

Output: `true`.

Another input:

```
[3, 2, 1, 0, 4]
```

Output: `false`.

### **Approach**

Track the farthest index you can reach.

At each position:

- If the current index is beyond the farthest reachable index, return false.
- Otherwise, update the farthest reachable index.

```
function canJump(nums) {
    let farthest = 0;

    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false;
        }

        farthest = Math.max(
            farthest,
            i + nums[i]
        );

        if (farthest >= nums.length - 1) {
            return true;
        }
    }

    return true;
}
```

Dry run:

Input:

```
[2, 3, 1, 1, 4]
```

| Index | Value | Farthest reachable |
| ----- | ----- | ------------------ |
| 0     | 2     | 2                  |
| 1     | 3     | 4                  |
| 2     | 1     | 4                  |
| 3     | 1     | 4                  |

At index 1, we can reach index 4.

Answer: `true`.

For the second input, the farthest reachable index stops at 3. Index 4 is unreachable.

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **Problem: Gas Station**

You have a circular route with gas stations.

Two arrays:

- `gas[i]`: fuel available at station i.
- `cost[i]`: fuel required to travel to the next station.

Find a starting station from which you can complete the circuit.

Input:

```
gas  = [1, 2, 3, 4, 5];
cost = [3, 4, 5, 1, 2];
```

Output:

```
3
```

The answer is index 3, using zero-based indexing.

### **Greedy observation**

If total available gas is less than total required gas, completing the circuit is impossible.

Also, if starting at station `start` and the running fuel becomes negative at station `i`, none of the stations from `start` through `i` can be a valid starting point.

So we move the starting point to `i + 1`.

```
function canCompleteCircuit(gas, cost) {
    let totalGas = 0;
    let totalCost = 0;

    let currentTank = 0;
    let start = 0;

    for (let i = 0; i < gas.length; i++) {
        const difference = gas[i] - cost[i];

        totalGas += gas[i];
        totalCost += cost[i];

        currentTank += difference;

        if (currentTank < 0) {
            start = i + 1;
            currentTank = 0;
        }
    }

    if (totalGas < totalCost) {
        return -1;
    }

    return start;
}
```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **How to recognize Greedy problems**

Look for problems where:

- You repeatedly select the next best option.
- Sorting helps determine the order of selection.
- You want a minimum or maximum result.
- A local choice leaves the best possible remaining options.
- You can prove that a local choice belongs to some globally optimal solution.

Do not assume that choosing the largest or smallest value always works. You need a correctness argument.

## **Greedy interview questions**

Q1. Does greedy always produce the optimal solution?

Answer: No. It works only when the problem has the greedy-choice property and optimal substructure.

Q2. What is the greedy-choice property?

Answer: It means an optimal solution exists that starts with the locally best choice.

Q3. What is optimal substructure?

Answer: An optimal solution can be built from optimal solutions to smaller subproblems.

Q4. What is the difference between Greedy and Dynamic Programming?

Answer: Greedy commits to a local choice. Dynamic Programming evaluates multiple possibilities and stores results for overlapping subproblems.

Q5. Is Fractional Knapsack a greedy problem?

Answer: Yes. Selecting the highest value-to-weight ratio first gives an optimal solution when fractions are allowed.

Q6. Is 0/1 Knapsack a greedy problem?

Answer: A simple ratio-based greedy strategy does not guarantee an optimal solution. Dynamic Programming is a standard approach.

## **Greedy problems to remember**

| Problem             | Main technique         | Time       |
| ------------------- | ---------------------- | ---------- |
| Activity Selection  | Sort by finish time    | O(n log n) |
| Fractional Knapsack | Value/weight ratio     | O(n log n) |
| Minimum Platforms   | Sorting + two pointers | O(n log n) |
| Jump Game           | Track farthest reach   | O(n)       |
| Gas Station         | Running balance        | O(n)       |


# **Dynamic Programming (DP)**

## **What is Dynamic Programming?**

Dynamic Programming is a technique for solving problems by breaking them into smaller subproblems and storing their results.

Instead of solving the same subproblem repeatedly, DP solves it once and reuses the result.

### **Understand the problem with Fibonacci**

The Fibonacci sequence is:

```
0, 1, 1, 2, 3, 5, 8, 13, 21, ...
```

Each number is the sum of the previous two numbers.

F(n)=F(n-1)+F(n-2)

Base cases:

F(0)=0, F(1)=1

For example:

```
F(5)
= F(4) + F(3)
= 3 + 2
= 5
```

### **Approach 1: Normal recursion**

Let's write the simplest solution.

```

function fibonacci(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;

    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(5)); // 5

```

How does it work?

```
fibonacci(5)
       |
   F(4) + F(3)
    /       \
 F(3)+F(2)  F(2)+F(1)
```

Notice something.

`F(3)` gets calculated more than once. `F(2)` also gets calculated repeatedly.

This is called overlapping subproblems.

As `n` grows, the repeated calculations become expensive.

- Time complexity: O(2ⁿ) upper bound.
- Auxiliary space: O(n) recursion stack.

### **Approach 2: Memoization (Top-Down DP)**

Memoization means storing the result of a subproblem so you don't calculate it again.

We use an array called `dp`.

- `dp[n]` stores the Fibonacci result for `n`.
- If the result already exists, return it.
- Otherwise, calculate it and store it.

```

function fibonacci(n, dp = []) {
    if (n === 0) return 0;
    if (n === 1) return 1;

    if (dp[n] !== undefined) {
        return dp[n];
    }

    dp[n] = fibonacci(n - 1, dp) +
            fibonacci(n - 2, dp);

    return dp[n];
}

console.log(fibonacci(5)); // 5

```

Dry run for `fibonacci(5)`:

1. Calculate `F(5)`.
2. Calculate `F(4)` and `F(3)`.
3. Calculate smaller values until reaching `F(0)` and `F(1)`.
4. Store each calculated result in `dp`.
5. When a previously calculated value is needed again, reuse it.

Now each Fibonacci value is calculated only once.

- Time complexity: O(n).
- Auxiliary space: O(n) for the DP array and recursion stack.

### **Approach 3: Tabulation (Bottom-Up DP)**

Tabulation solves the smaller problems first and builds toward the final answer.

Instead of recursion, we use a loop.

```

function fibonacci(n) {
    if (n === 0) return 0;

    const dp = new Array(n + 1);

    dp[0] = 0;
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}

console.log(fibonacci(5)); // 5

```

Dry run for `n = 5`:

| i | dp[i] |
| - | ----- |
| 0 | 0     |
| 1 | 1     |
| 2 | 1     |
| 3 | 2     |
| 4 | 3     |
| 5 | 5     |

- Time complexity: O(n).
- Auxiliary space: O(n).
- No recursion stack.

### **Approach 4: Space Optimization**

Look at the formula:

```
dp[i] = dp[i - 1] + dp[i - 2];
```

To calculate the next Fibonacci number, we only need the previous two numbers.

We don't need the entire DP array.

```

function fibonacci(n) {
    if (n === 0) return 0;

    let prev2 = 0;
    let prev1 = 1;

    for (let i = 2; i <= n; i++) {
        let current = prev1 + prev2;

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}

console.log(fibonacci(5)); // 5

```

- Time complexity: O(n).
- Auxiliary space: O(1).

## **Compare all four approaches**

| Approach           | Time              | Auxiliary space |
| ------------------ | ----------------- | --------------- |
| Normal recursion   | O(2ⁿ) upper bound | O(n)            |
| Memoization        | O(n)              | O(n)            |
| Tabulation         | O(n)              | O(n)            |
| Space optimization | O(n)              | O(1)            |

## **When should you use DP?**

Look for two important properties:

1. Overlapping subproblems: The same smaller problems appear repeatedly.
2. Optimal substructure: The solution to a larger problem can be built from solutions to smaller problems.

Examples:

- Fibonacci
- Climbing Stairs
- House Robber
- Coin Change
- 0/1 Knapsack
- Longest Common Subsequence

Remember this basic DP workflow:

1. Define what `dp[i]` represents.
2. Find the recurrence relation.
3. Identify the base cases.
4. Choose memoization or tabulation.
5. Optimize space if possible.

## **Part 1 interview questions with answers**

**Q1. What is Dynamic Programming?**

DP solves overlapping subproblems once, stores their results, and reuses them to avoid repeated calculations.

**Q2. What is memoization?**

Memoization is a top-down approach. It uses recursion and stores previously calculated results.

**Q3. What is tabulation?**

Tabulation is a bottom-up approach. It starts with smaller problems and uses loops to build the final result.

**Q4. What is the difference between recursion and DP?**

Recursion breaks a problem into smaller function calls. DP adds storage and reuse when subproblems overlap.

**Q5. Does every recursive problem need DP?**

No. DP is useful when overlapping subproblems and optimal substructure exist. A recursive problem without these properties might not benefit from DP.

# **Dynamic Programming, Part 2: Climbing Stairs**

This is one of the most common beginner DP interview problems.

## **Understand the problem**

You are climbing a staircase with `n` steps.

You can climb either:

- 1 step at a time.
- 2 steps at a time.

Return the total number of distinct ways to reach the top.

For example, `n = 3`.

There are three possible ways:

**Way 1**

1

1

1

**Way 2**

1

2

**Way 3**

2

1

Answer: `3`

## **Find the pattern**

Let's calculate the number of ways for each step.

| Steps | Possible ways           | Total |
| ----- | ----------------------- | ----- |
| 1     | 1                       | 1     |
| 2     | 1+1, 2                  | 2     |
| 3     | 1+1+1, 1+2, 2+1         | 3     |
| 4     | Combinations of 1 and 2 | 5     |
| 5     | Combinations of 1 and 2 | 8     |

Notice the pattern:

```
ways(1) = 1
ways(2) = 2
ways(3) = 3
ways(4) = 5
ways(5) = 8
```

Each result is the sum of the previous two.

## **Understand the recurrence relation**

Suppose you want to reach step `n`.

Your final move must be one of these:

- You came from step `n - 1` by taking 1 step.
- You came from step `n - 2` by taking 2 steps.

Therefore:

dp[n] = dp[n-1] + dp[n-2]

Base cases:

dp[1]=1, dp[2]=2 

This is the same pattern as Fibonacci, with different starting values.

## **Approach 1: Recursion**

```

function climbStairs(n) {
    if (n === 1) return 1;
    if (n === 2) return 2;

    return climbStairs(n - 1) +
           climbStairs(n - 2);
}

console.log(climbStairs(5)); // 8

```

For `n = 5`:

```
climbStairs(5)
= climbStairs(4) + climbStairs(3)
= 5 + 3
= 8
```

Complexity:

- Time: O(2ⁿ) upper bound.
- Auxiliary space: O(n) recursion stack.

This solution repeats calculations.

## **Approach 2: Memoization**

Store previously calculated answers.

```

function climbStairs(n, dp = []) {
    if (n === 1) return 1;
    if (n === 2) return 2;

    if (dp[n] !== undefined) {
        return dp[n];
    }

    dp[n] = climbStairs(n - 1, dp) +
            climbStairs(n - 2, dp);

    return dp[n];
}

console.log(climbStairs(5)); // 8

```

Complexity:

- Time: O(n).
- Auxiliary space: O(n), including the DP storage and recursion stack.

## **Approach 3: Tabulation**

Build the answer from step 1 to step `n`.

```

function climbStairs(n) {
    if (n === 1) return 1;

    const dp = new Array(n + 1);

    dp[1] = 1;
    dp[2] = 2;

    for (let i = 3; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}

console.log(climbStairs(5)); // 8

```

Dry run for `n = 5`:

| i | Calculation | dp[i] |
| - | ----------- | ----- |
| 1 | Base case   | 1     |
| 2 | Base case   | 2     |
| 3 | 1 + 2       | 3     |
| 4 | 2 + 3       | 5     |
| 5 | 3 + 5       | 8     |

Complexity:

- Time: O(n).
- Auxiliary space: O(n).

## **Approach 4: Space Optimization**

We only need the previous two values.

```

function climbStairs(n) {
    if (n === 1) return 1;
    if (n === 2) return 2;

    let prev2 = 1;
    let prev1 = 2;

    for (let i = 3; i <= n; i++) {
        let current = prev1 + prev2;

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}

console.log(climbStairs(5)); // 8

```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

Important interview pattern

Whenever a problem asks you to count the number of ways to reach a position, check whether the answer depends on a few previous positions. This often suggests DP.

## **Interview questions with answers**

**Q1. Why do we add&#x20;**`dp[n-1]`**&#x20;and&#x20;**`dp[n-2]`**?**

Because the final step must come from either `n-1` or `n-2`. These are the only two allowed moves.

**Q2. Why is the answer for 2 steps equal to 2?**

You can take two single steps (`1+1`) or one double step (`2`).

**Q3. What is the difference between Fibonacci and Climbing Stairs?**

Both use the same recurrence. Their base cases differ:

- Fibonacci: `F(0)=0`, `F(1)=1`.
- Climbing Stairs: `dp[1]=1`, `dp[2]=2`.

**Q4. Which approach uses the least auxiliary space?**

Space-optimized DP. It uses O(1) auxiliary space.

**Q5. What happens if the problem allows 1, 2, or 3 steps at a time?**

The recurrence changes:

dp[n]=dp[n-1]+dp[n-2]+dp[n-3]

You add the ways from all three possible previous positions, while handling the base cases carefully.

# **Dynamic Programming, Part 3: House Robber**

This problem introduces an important DP pattern: **Take or Skip**.

## **Understand the problem**

You are a robber planning to rob houses along a street.

Each house contains some money.

There is one rule:

You cannot rob two adjacent houses. If you rob neighboring houses, the police catch you.

Your goal is to collect the maximum possible money.

Example:

```
const money = [2, 7, 9, 3, 1];
```

Possible choices:

| Houses robbed | Total          |
| ------------- | -------------- |
| House 1, 3, 5 | 2 + 9 + 1 = 12 |
| House 2, 4    | 7 + 3 = 10     |
| House 1, 4    | 2 + 3 = 5      |
| House 2, 5    | 7 + 1 = 8      |

Maximum = 12

You should rob houses 1, 3, and 5.

## **Understand the decision**

At every house, you have two choices:

1. Rob the current house.
2. Skip the current house.

Suppose you are at index `i`.

If you rob the current house:

- You earn `money[i]`.
- You must skip the previous house.
- Your total becomes `money[i] + dp[i-2]`.

If you skip the current house:

- You earn nothing from this house.
- You keep the best result from the previous house.
- Your total remains `dp[i-1]`.

Therefore:

dp[i]=max(dp[i-1], money[i]+dp[i-2])

This is the main recurrence relation.

## **Base cases**

Consider the first house.

```
money = [2]
```

Maximum money = 2.

For the first two houses:

```
money = [2, 7]
```

You cannot rob both. So choose the larger amount.

```
dp[0] = money[0]
dp[1] = Math.max(money[0], money[1])
```

## **Approach 1: Recursion**

```

function rob(money, i = money.length - 1) {
    if (i < 0) return 0;

    const robCurrent =
        money[i] + rob(money, i - 2);

    const skipCurrent =
        rob(money, i - 1);

    return Math.max(robCurrent, skipCurrent);
}

console.log(rob([2, 7, 9, 3, 1])); // 12

```

How does it work?

At every index, recursion explores both choices.

```
                    House 5
                   /       \
                Rob         Skip
                /             \
          House 3           House 4
```

The same subproblems get calculated repeatedly.

- Time: O(2ⁿ) upper bound.
- Auxiliary space: O(n) recursion stack.

## **Approach 2: Memoization**

Store the result for each index.

```

function rob(money) {
    const dp = new Array(money.length).fill(-1);

    function solve(i) {
        if (i < 0) return 0;

        if (dp[i] !== -1) {
            return dp[i];
        }

        const robCurrent =
            money[i] + solve(i - 2);

        const skipCurrent =
            solve(i - 1);

        dp[i] = Math.max(robCurrent, skipCurrent);

        return dp[i];
    }

    return solve(money.length - 1);
}

console.log(rob([2, 7, 9, 3, 1])); // 12

```

We use `-1` as the marker for an uncalculated result. This works because the standard problem assumes non-negative house values.

- Time: O(n).
- Auxiliary space: O(n) for the DP array and recursion stack.

## **Approach 3: Tabulation**

Now solve the problem using a loop.

```

function rob(money) {
    const n = money.length;

    if (n === 0) return 0;
    if (n === 1) return money[0];

    const dp = new Array(n);

    dp[0] = money[0];

    dp[1] = Math.max(money[0], money[1]);

    for (let i = 2; i < n; i++) {
        const robCurrent = money[i] + dp[i - 2];

        const skipCurrent = dp[i - 1];

        dp[i] = Math.max(robCurrent, skipCurrent);
    }

    return dp[n - 1];
}

console.log(rob([2, 7, 9, 3, 1])); // 12

```

### **Dry run**

Input:

```
[2, 7, 9, 3, 1]
```

| Index | Money | Rob current | Skip current | dp[i] |
| ----- | ----- | ----------- | ------------ | ----- |
| 0     | 2     | 2           | -            | 2     |
| 1     | 7     | 7           | 2            | 7     |
| 2     | 9     | 11          | 7            | 11    |
| 3     | 3     | 10          | 11           | 11    |
| 4     | 1     | 12          | 11           | 12    |

Final answer:

```
dp = [2, 7, 11, 11, 12]

Maximum money = 12
```

- Time: O(n).
- Auxiliary space: O(n).

## **Approach 4: Space Optimization**

Do we need the entire `dp` array?

No.

At each step, we only need:

- `dp[i-1]`
- `dp[i-2]`

So we keep two variables.

```

function rob(money) {
    let prev2 = 0;
    let prev1 = 0;

    for (let i = 0; i < money.length; i++) {
        const robCurrent = money[i] + prev2;

        const skipCurrent = prev1;

        const current = Math.max(
            robCurrent,
            skipCurrent
        );

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}

console.log(rob([2, 7, 9, 3, 1])); // 12

```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

This version also handles an empty array.

## **How is House Robber different from Climbing Stairs?**

| Climbing Stairs      | House Robber                            |
| -------------------- | --------------------------------------- |
| Count possible ways  | Maximize collected money                |
| Add previous results | Choose maximum of two choices           |
| `dp[i-1] + dp[i-2]`  | `Math.max(dp[i-1], money[i] + dp[i-2])` |

The key difference is the decision.

Climbing Stairs counts possibilities. House Robber chooses the most profitable possibility.

## **Interview questions with answers**

**Q1. Why can't we simply choose the house with the highest money?**

Because choosing one house affects which neighboring houses you are allowed to rob. A locally larger amount does not always produce the maximum total.

**Q2. Why do we use&#x20;**`i-2`**&#x20;when robbing the current house?**

Because the immediately previous house cannot be robbed. We use the best result up to two positions earlier.

**Q3. What does&#x20;**`dp[i]`**&#x20;represent?**

The maximum money we can collect from houses starting at index 0 through index `i`, without robbing adjacent houses.

**Q4. Why is the optimized solution O(1) space?**

It stores only two previous results instead of an entire DP array.

**Q5. Which DP pattern does House Robber introduce?**

The Take or Skip pattern. At each position, decide whether to select the current item or leave it.

# **Dynamic Programming, Part 4: Coin Change**

Coin Change is a popular DP interview problem. It has two important variations.

1. Find the minimum number of coins needed to make an amount.
2. Count the number of different ways to make an amount.

These sound similar, but their DP logic differs.

## **Problem 1: Minimum number of coins**

You are given coin denominations and a target amount.

Find the minimum number of coins needed to make that amount.

Example:

```
const coins = [1, 2, 5];
const amount = 11;
```

Possible combinations:

| Coins used            | Number of coins |
| --------------------- | --------------- |
| 5 + 5 + 1             | 3               |
| 5 + 2 + 2 + 2         | 4               |
| 2 + 2 + 2 + 2 + 2 + 1 | 6               |

The minimum number is 3.

Answer: 3

If the amount cannot be formed, return `-1`.

## **Understand the DP relationship**

Suppose the target amount is 11.

The last coin you use must be one of:

- 1
- 2
- 5

If you use coin 1, the remaining amount is 10.

If you use coin 2, the remaining amount is 9.

If you use coin 5, the remaining amount is 6.

So:

dp[amount] = 1 + min(dp[amount-coin])

We calculate this for every available coin that does not exceed the current amount.

### **Base case**

\dp[0]=0

You need zero coins to make amount zero.

For amounts that cannot be formed, initialize the DP value to infinity.

## **Tabulation solution**

```

function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);

    dp[0] = 0;

    for (let i = 1; i <= amount; i++) {
        for (const coin of coins) {
            if (coin <= i && dp[i - coin] !== Infinity) {
                dp[i] = Math.min(
                    dp[i],
                    1 + dp[i - coin]
                );
            }
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(coinChange([1, 2, 5], 11)); // 3
console.log(coinChange([2], 3));       // -1

```

### **Dry run**

Input:

```
coins = [1, 2, 5]
amount = 11
```

We build the DP array from amount 0 to amount 11.

| Amount | Minimum coins | One optimal combination |
| ------ | ------------- | ----------------------- |
| 0      | 0             | Empty                   |
| 1      | 1             | 1                       |
| 2      | 1             | 2                       |
| 3      | 2             | 2 + 1                   |
| 4      | 2             | 2 + 2                   |
| 5      | 1             | 5                       |
| 6      | 2             | 5 + 1                   |
| 7      | 2             | 5 + 2                   |
| 8      | 3             | 5 + 2 + 1               |
| 9      | 3             | 5 + 2 + 2               |
| 10     | 2             | 5 + 5                   |
| 11     | 3             | 5 + 5 + 1               |

Final DP array:

```
[0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3]
```

Answer: `3`

### **Complexity**

Let:

- `A` = target amount.
- `C` = number of coin denominations.

Time complexity: O(A × C).

Auxiliary space: O(A).

## **Why not always use Greedy?**

Consider:

```
coins = [1, 3, 4];
amount = 6;
```

Greedy chooses the largest possible coin first:

```
4 + 1 + 1 = 3 coins
```

But the optimal solution is:

```
3 + 3 = 2 coins
```

Greedy does not always give the optimal answer.

DP compares the possible choices and finds the minimum.

## **Problem 2: Count the number of ways**

Now the question changes.

Given:

```
const coins = [1, 2, 5];
const amount = 5;
```

Find the number of different combinations to make amount 5.

Possible combinations:

```
5
2 + 2 + 1
2 + 1 + 1 + 1
1 + 1 + 1 + 1 + 1
```

Answer: 4 ways

Important: We count combinations, not different orders of the same combination.

For example, `1 + 2 + 2` and `2 + 1 + 2` are treated as the same combination.

## **Understand the recurrence**

We use a one-dimensional DP array.

```
dp[amount]
```

It represents the number of combinations to make that amount using the coins processed so far.

Base case:

```
dp[0] = 1;
```

Why 1?

There is exactly one way to make amount zero: choose no coins.

For every coin, update the possible amounts:

dp[a] = dp[a] + dp[a-coin]

The existing ways remain, and we add ways that include the current coin.

## **Tabulation solution**

```

function change(amount, coins) {
    const dp = new Array(amount + 1).fill(0);

    dp[0] = 1;

    for (const coin of coins) {
        for (let a = coin; a <= amount; a++) {
            dp[a] += dp[a - coin];
        }
    }

    return dp[amount];
}

console.log(change(5, [1, 2, 5])); // 4

```

### **Dry run**

Input:

```
coins = [1, 2, 5]
amount = 5
```

Initially:

```
dp = [1, 0, 0, 0, 0, 0]
```

After processing coin 1:

```
dp = [1, 1, 1, 1, 1, 1]
```

After processing coin 2:

```
dp = [1, 1, 2, 2, 3, 3]
```

After processing coin 5:

```
dp = [1, 1, 2, 2, 3, 4]
```

Therefore:

```
dp[5] = 4
```

### **Complexity**

Let `A` be the amount and `C` the number of coins.

- Time: O(A × C).
- Auxiliary space: O(A).

## **Why does loop order matter?**

This is an important interview concept.

For counting combinations, we use:

```
for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
        dp[a] += dp[a - coin];
    }
}
```

The outer loop processes coins one by one. This avoids counting different orders as separate combinations.

If we reverse the loops:

```
for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
        if (coin <= a) {
            dp[a] += dp[a - coin];
        }
    }
}
```

We count ordered sequences instead.

For amount 5, the sequences `1+2+2`, `2+1+2`, and `2+2+1` become separate ways.

This distinction appears in many DP interview problems.

## **Compare both Coin Change problems**

| Feature        | Minimum Coins  | Count Ways         |
| -------------- | -------------- | ------------------ |
| Goal           | Minimize coins | Count combinations |
| Base case      | `dp[0] = 0`    | `dp[0] = 1`        |
| Initialization | Infinity       | Zero               |
| Transition     | `Math.min()`   | Addition           |
| Time           | O(A × C)       | O(A × C)           |
| Space          | O(A)           | O(A)               |

## **Interview questions with answers**

**Q1. Why do we initialize minimum coin DP with Infinity?**

Because we initially assume every positive amount is impossible. We replace Infinity when we find a valid way to make the amount.

**Q2. Why is&#x20;**`dp[0] = 1`**&#x20;in the counting problem?**

Because there is one valid combination to make zero: select no coins. This allows combinations to build correctly from smaller amounts.

**Q3. Why does Greedy fail for&#x20;**`[1, 3, 4]`**&#x20;and amount 6?**

Greedy selects `4 + 1 + 1`, using three coins. DP finds `3 + 3`, using only two.

**Q4. Why does loop order matter when counting combinations?**

Processing coins in the outer loop avoids counting different arrangements of the same coins as separate combinations.

**Q5. Can we use the same recurrence for both problems?**

No. Both use smaller amounts, but their goals differ. One minimizes the number of coins. The other counts combinations.

# **Dynamic Programming, Part 5: 0/1 Knapsack**

The 0/1 Knapsack problem is a major DP interview problem.

It teaches you how to make decisions when you have limited resources.

## **Understand the problem**

You have a bag with a maximum weight capacity.

You are given items. Each item has:

- A weight.
- A value.

Your goal is to select items to maximize the total value without exceeding the bag's capacity.

You have only two choices for each item:

- Take it (1).
- Don't take it (0).

You cannot take an item multiple times.

### **Example**

Bag capacity = 5 kg.

| Item | Weight | Value |
| ---- | ------ | ----- |
| A    | 2 kg   | ₹30   |
| B    | 3 kg   | ₹40   |
| C    | 4 kg   | ₹50   |
| D    | 5 kg   | ₹60   |

Which items should you select?

Possible combinations:

| Selected items | Total weight | Total value |
| -------------- | ------------ | ----------- |
| A + B          | 5            | ₹70         |
| A + C          | 6            | Not allowed |
| B + C          | 7            | Not allowed |
| D              | 5            | ₹60         |
| A alone        | 2            | ₹30         |
| C alone        | 4            | ₹50         |

Maximum value = ₹70

Choose A and B.

## **Understand the DP decision**

For every item, we have two choices.

Suppose we are considering item `i`.

**Choice 1: Don't take the item**

The remaining capacity stays the same.

Value:

```
dp[i - 1][capacity]
```

**Choice 2: Take the item**

This is possible only when its weight is less than or equal to the remaining capacity.

Value:

```
itemValue + dp[i - 1][capacity - itemWeight]
```

We select whichever gives the higher value.

### **Recurrence relation**

dp[i][w] = max { dp[i-1][w] 
               { value[i-1]+dp[i-1][w-weight[i-1]]
               
The second choice applies only if the item's weight fits. Otherwise, we must skip it.

## **What does&#x20;**`dp[i][w]`**&#x20;mean?**

This is important.

`dp[i][w]` represents:

The maximum value achievable using the first `i` items with a bag capacity of `w`.

For example:

```
dp[2][5]
```

Means:

Maximum value using the first two items with capacity 5.

## **Base cases**

If there are no items, maximum value is zero.

If the bag capacity is zero, maximum value is also zero.

Therefore:

```
dp[0][w] = 0;
dp[i][0] = 0;
```

## **Tabulation solution (2D DP)**

```

function knapsack(weights, values, capacity) {
    const n = weights.length;

    const dp = Array.from(
        { length: n + 1 },
        () => new Array(capacity + 1).fill(0)
    );

    for (let i = 1; i <= n; i++) {
        for (let w = 1; w <= capacity; w++) {

            const currentWeight = weights[i - 1];
            const currentValue = values[i - 1];

            // Option 1: Skip current item
            const skip = dp[i - 1][w];

            // Option 2: Take current item, if it fits
            let take = 0;

            if (currentWeight <= w) {
                take = currentValue +
                    dp[i - 1][w - currentWeight];
            }

            dp[i][w] = Math.max(skip, take);
        }
    }

    return dp[n][capacity];
}

const weights = [2, 3, 4, 5];
const values = [30, 40, 50, 60];

console.log(knapsack(weights, values, 5)); // 70

```

## **Dry run**

Input:

```
weights = [2, 3, 4, 5]
values  = [30, 40, 50, 60]
capacity = 5
```

Our DP table:

| Items considered | Capacity 0 | 1 | 2  | 3  | 4  | 5  |
| ---------------- | ---------- | - | -- | -- | -- | -- |
| No items         | 0          | 0 | 0  | 0  | 0  | 0  |
| A                | 0          | 0 | 30 | 30 | 30 | 30 |
| A, B             | 0          | 0 | 30 | 40 | 40 | 70 |
| A, B, C          | 0          | 0 | 30 | 40 | 50 | 70 |
| A, B, C, D       | 0          | 0 | 30 | 40 | 50 | 70 |

Final result:

```
dp[4][5] = 70
```

The best selection is A + B.

## **Why is this called 0/1 Knapsack?**

Because each item has only two possible states:

- 0 = Do not select.
- 1 = Select.

You cannot select the same item repeatedly.

This is different from Unbounded Knapsack, where you can select an item multiple times.

## **Space optimization (1D DP)**

We don't need the entire 2D table.

We can use one array.

But there is one important rule:

**Iterate capacity from right to left.**

Why?

Because we must prevent the current item from being selected more than once.

```

function knapsack(weights, values, capacity) {
    const dp = new Array(capacity + 1).fill(0);

    for (let i = 0; i < weights.length; i++) {
        for (let w = capacity; w >= weights[i]; w--) {

            dp[w] = Math.max(
                dp[w],
                values[i] + dp[w - weights[i]]
            );
        }
    }

    return dp[capacity];
}

console.log(
    knapsack([2, 3, 4, 5], [30, 40, 50, 60], 5)
); // 70

```

### **Why iterate backwards?**

Consider:

```
weights = [2];
values = [30];
capacity = 4;
```

If you iterate forward:

```
dp[2] = 30
dp[3] = 30
dp[4] = 60
```

You accidentally use the same item twice.

That is not allowed in 0/1 Knapsack.

When you iterate backwards, `dp[4]` uses the old `dp[2]`, which is still zero. So the item is selected only once.

### **Complexity comparison**

| Approach | Time     | Auxiliary space |
| -------- | -------- | --------------- |
| 2D DP    | O(n × W) | O(n × W)        |
| 1D DP    | O(n × W) | O(W)            |

Here, `n` is the number of items and `W` is the capacity.

## **Important comparison: 0/1 vs Unbounded Knapsack**

| Feature        | 0/1 Knapsack             | Unbounded Knapsack        |
| -------------- | ------------------------ | ------------------------- |
| Item selection | Once or never            | Multiple times            |
| Capacity loop  | Backwards                | Forwards                  |
| DP update      | Uses previous item state | Reuses current item state |
| Typical use    | Unique objects           | Unlimited supplies        |

The loop direction is a frequent interview question.

## **Interview questions with answers**

**Q1. What does&#x20;**`dp[i][w]`**&#x20;represent?**

The maximum value achievable using the first `i` items with capacity `w`.

**Q2. Why do we use&#x20;**`Math.max()`**?**

Because we compare two choices: take the item or skip it. We want the higher total value.

**Q3. Why do we iterate backwards in 1D 0/1 Knapsack?**

To prevent selecting the same item multiple times.

**Q4. What happens if an item's weight exceeds the remaining capacity?**

We cannot take it. We use the skip option.

**Q5. What is the difference between Fractional Knapsack and 0/1 Knapsack?**

Fractional Knapsack allows taking part of an item and uses a greedy strategy. 0/1 Knapsack requires selecting the whole item or skipping it, and DP solves the general optimization problem.

**Q6. Why is the time complexity O(n × W)?**

We process `n` items and examine up to `W` capacities for each item.

# **Dynamic Programming, Part 6: Longest Common Subsequence (LCS)**

LCS is a frequently asked interview problem. It tests your understanding of DP on strings.

## **Understand the problem**

You are given two strings.

Find the length of their longest common subsequence.

A subsequence is a sequence of characters that appears in the same relative order, but the characters do not need to be next to each other.

Example:

```
const s1 = "abcde";
const s2 = "ace";
```

Common subsequences include:

- `"a"`
- `"ac"`
- `"ae"`
- `"ace"`

The longest is `"ace"`.

Answer: 3

### **Subsequence vs substring**

This distinction is important.

| Subsequence                           | Substring                               |
| ------------------------------------- | --------------------------------------- |
| Characters need not be adjacent       | Characters must be adjacent             |
| Relative order must remain            | Relative order must remain              |
| `"ace"` is a subsequence of `"abcde"` | `"ace"` is not a substring of `"abcde"` |
| `"bcd"` is also a subsequence         | `"bcd"` is a substring                  |

## **Understand the DP decision**

Compare the last characters of both strings.

There are two possibilities.

**Case 1: Characters match**

Example:

```
s1 = "abc"
s2 = "ac"
```

Last characters:

```
c == c
```

We include that matching character.

dp[i][j] = 1 + dp[i-1][j-1]

**Case 2: Characters don't match**

Example:

```
s1 = "abc"
s2 = "ad"
```

Last characters:

```
c != d
```

We have two choices:

- Ignore the last character of `s1`.
- Ignore the last character of `s2`.

Take the larger result.

dp[i][j] = max(dp[i-1][j],dp[i][j-1])

## **3. Define the DP state**

Let:

```
dp[i][j]
```

represent the LCS length between:

- The first `i` characters of string 1.
- The first `j` characters of string 2.

Base cases:

dp[0][j]=0

dp[i][0]=0

If either string is empty, there is no common subsequence.

## **Tabulation solution**

```

function longestCommonSubsequence(s1, s2) {
    const m = s1.length;
    const n = s2.length;

    const dp = Array.from(
        { length: m + 1 },
        () => new Array(n + 1).fill(0)
    );

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {

            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(
                    dp[i - 1][j],
                    dp[i][j - 1]
                );
            }
        }
    }

    return dp[m][n];
}

console.log(
    longestCommonSubsequence("abcde", "ace")
); // 3

```

## **Dry run**

Input:

```
s1 = "abc"
s2 = "ac"
```

We compare the characters and fill the DP table.

Rows represent prefixes of s1. Columns represent prefixes of s2.

|       | Empty | a | c |
| ----- | ----- | - | - |
| Empty | 0     | 0 | 0 |
| a     | 0     | 1 | 1 |
| b     | 0     | 1 | 1 |
| c     | 0     | 1 | 2 |

Let's understand the important cells.

- `dp[1][1]`: `a === a`, so `1 + 0 = 1`.
- `dp[2][2]`: `b !== c`, so `max(1, 1) = 1`.
- `dp[3][2]`: `c === c`, so `1 + dp[2][1] = 2`.

Final answer:

```
dp[3][2] = 2
```

The LCS is `"ac"`.

## **6. Complexity**

Let `m` and `n` be the lengths of the two strings.

- Time complexity: O(m × n).
- Auxiliary space: O(m × n).

We calculate each DP cell once.

## **Can we optimize space?**

Yes.

Each row depends only on:

- The previous row.
- The current row's previous column.

So we can use two arrays.

```

function longestCommonSubsequence(s1, s2) {
    const m = s1.length;
    const n = s2.length;

    let prev = new Array(n + 1).fill(0);
    let curr = new Array(n + 1).fill(0);

    for (let i = 1; i <= m; i++) {
        curr[0] = 0;

        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                curr[j] = 1 + prev[j - 1];
            } else {
                curr[j] = Math.max(
                    prev[j],
                    curr[j - 1]
                );
            }
        }

        [prev, curr] = [curr, prev];
    }

    return prev[n];
}

console.log(
    longestCommonSubsequence("abcde", "ace")
); // 3

```

Complexity:

- Time: O(m × n).
- Auxiliary space: O(n).

This version returns the length, not the actual subsequence.

## **How to find the actual LCS?**

Sometimes the interviewer asks:

"Return the longest common subsequence, not only its length."

We can use the full DP table and trace backwards.

```

function getLCS(s1, s2) {
    const m = s1.length;
    const n = s2.length;

    const dp = Array.from(
        { length: m + 1 },
        () => new Array(n + 1).fill(0)
    );

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(
                    dp[i - 1][j],
                    dp[i][j - 1]
                );
            }
        }
    }

    let i = m;
    let j = n;
    let result = [];

    while (i > 0 && j > 0) {
        if (s1[i - 1] === s2[j - 1]) {
            result.push(s1[i - 1]);
            i--;
            j--;
        } else if (dp[i - 1][j] >= dp[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }

    return result.reverse().join("");
}

console.log(getLCS("abcde", "ace")); // "ace"

```

When characters match, add the character and move diagonally.

When they don't match, move toward the neighboring cell with the larger DP value.

If both values are equal, either direction is valid. Different choices might produce different LCS strings of the same maximum length.

## **Common interview questions with answers**

**Q1. What is a subsequence?**

A sequence formed by deleting zero or more characters without changing the relative order of the remaining characters.

**Q2. Why do we use a 2D DP array?**

Because the answer depends on prefixes of two different strings. We need one dimension for each string.

**Q3. Why do we use&#x20;**`i-1`**&#x20;and&#x20;**`j-1`**&#x20;to access characters?**

The DP table starts at index 1 to represent prefixes. JavaScript strings start at index 0.

**Q4. What happens when characters match?**

We add 1 to the LCS of the two prefixes excluding those matching characters.

**Q5. What happens when characters don't match?**

We discard one character from either string and choose the larger LCS result.

**Q6. What is the difference between LCS and Longest Common Substring?**

LCS allows gaps between matching characters. A common substring must be continuous. Their DP transitions differ.

## **Important patterns learned so far**

| Problem         | DP decision                   |
| --------------- | ----------------------------- |
| Fibonacci       | Add previous two results      |
| Climbing Stairs | Count possible previous steps |
| House Robber    | Take or skip                  |
| Coin Change     | Minimize or count             |
| 0/1 Knapsack    | Take or skip under capacity   |
| LCS             | Match or discard a character  |

# **Dynamic Programming, Part 7: Longest Increasing Subsequence (LIS)**

LIS is a common Google-style coding interview problem.

It tests DP, arrays, binary search, and optimization.

## **Understand the problem**

You are given an array of numbers.

Find the length of the longest strictly increasing subsequence.

Example:

```
const nums = [10, 9, 2, 5, 3, 7, 101, 18];
```

One longest increasing subsequence is:

```
2 → 3 → 7 → 101
```

Another is:

```
2 → 3 → 7 → 18
```

Both have length 4.

Answer: 4

Remember:

- The elements must remain in their original relative order.
- They do not need to be adjacent.
- Strictly increasing means the next number must be greater, not equal.

## **Understand the DP state**

We define:

```
dp[i]
```

as the length of the longest increasing subsequence ending specifically at index `i`.

Example:

```
nums = [10, 9, 2, 5, 3, 7]
```

At index 5, the value is 7.

The longest increasing subsequence ending at 7 is:

```
2 → 3 → 7
```

Therefore:

```
dp[5] = 3
```

## **Find the recurrence relation**

For every position `i`, check all previous positions `j`.

If:

```
nums[j] < nums[i]
```

we can append `nums[i]` to an increasing subsequence ending at `j`.

So:

dp[i] = max(dp[i], dp[j]+1)

We initialize every DP value to 1 because every element forms an increasing subsequence of length 1 by itself.

The final answer is:

max(dp)

Why not simply return `dp[n-1]`?

Because the longest subsequence might end at any index.

## **Approach 1: Dynamic Programming O(n²)**

```

function lengthOfLIS(nums) {
    const n = nums.length;

    if (n === 0) return 0;

    const dp = new Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {

            if (nums[j] < nums[i]) {
                dp[i] = Math.max(
                    dp[i],
                    dp[j] + 1
                );
            }
        }
    }

    return Math.max(...dp);
}

console.log(
    lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])
); // 4

```

## **Dry run**

Let's use a smaller array:

```
nums = [3, 1, 2, 5, 4];
```

Initially:

```
dp = [1, 1, 1, 1, 1]
```

Now process each element.

| Index | Number | Increasing subsequence ending here | dp[i] |
| ----- | ------ | ---------------------------------- | ----- |
| 0     | 3      | [3]                                | 1     |
| 1     | 1      | [1]                                | 1     |
| 2     | 2      | [1, 2]                             | 2     |
| 3     | 5      | [1, 2, 5]                          | 3     |
| 4     | 4      | [1, 2, 4]                          | 3     |

Final DP array:

```
[1, 1, 2, 3, 3]
```

Therefore:

```
Maximum length = 3
```

Possible answers include `[1, 2, 5]` and `[1, 2, 4]`.

### **Complexity**

- Time: O(n²).
- Auxiliary space: O(n).

The outer loop processes each element. The inner loop checks all previous elements.

## **Approach 2: Optimized O(n log n)**

Can we improve O(n²)?

Yes. We use binary search.

First, create an empty array called `tails`.

`tails[i]` stores the smallest possible ending value of an increasing subsequence of length `i + 1`, among the elements processed so far.

This is not necessarily an actual subsequence.

Example:

```
nums = [3, 1, 2, 5, 4];
```

Process each number.

**Step 1: Process 3**

3

tails = [3]

**Step 2: Process 1**

1

Replace 3 with 1. A smaller ending value is better.

tails = [1]

**Step 3: Process 2**

1

2

2 extends the increasing sequence.

tails = [1, 2]

**Step 4: Process 5**

1

2

5

5 extends the sequence.

tails = [1, 2, 5]

**Step 5: Process 4**

1

2

4

Replace 5 with 4. The length remains 3.

tails = [1, 2, 4]

Final answer:

```
tails.length = 3
```

### **Why replace 5 with 4?**

Both sequences have length 3:

```
[1, 2, 5]
[1, 2, 4]
```

The second sequence has a smaller ending value.

This gives us a better chance of extending the sequence with future numbers.

### **The binary search rule**

For each number:

- If it is greater than every value in `tails`, append it.
- Otherwise, replace the first value greater than or equal to it.

That position is called the lower bound.

## **Optimized JavaScript solution**

```

function lengthOfLIS(nums) {
    const tails = [];

    for (const num of nums) {
        let left = 0;
        let right = tails.length;

        // Find the first position where tails[pos] >= num
        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        tails[left] = num;
    }

    return tails.length;
}

console.log(
    lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])
); // 4

```

Complexity:

- Time: O(n log n).
- Auxiliary space: O(n).

We process `n` elements. Each binary search takes O(log n).

Important

The `tails` array does not necessarily contain the actual LIS. It helps us calculate its length.

If an interviewer asks for the actual subsequence, we need to maintain predecessor indices and reconstruct it.

## **Interview questions with answers**

**Q1. What is a subsequence?**

A sequence formed by deleting zero or more elements without changing the relative order of the remaining elements.

**Q2. Why initialize every&#x20;**`dp[i]`**&#x20;to 1?**

Every individual element forms an increasing subsequence of length 1.

**Q3. Why return the maximum DP value instead of the last value?**

The longest increasing subsequence might end at any position.

**Q4. Why does the optimized approach replace larger values?**

A smaller ending value gives us more opportunities to extend an increasing subsequence later.

**Q5. Why use binary search?**

The `tails` array remains sorted. Binary search finds the correct replacement position in O(log n).

**Q6. What happens with duplicate values?**

For a strictly increasing subsequence, duplicates do not extend its length. Using the first value greater than or equal to the current number handles this correctly.

**Q7. What is the difference between the two approaches?**

| Approach      | Time       | Auxiliary space |
| ------------- | ---------- | --------------- |
| DP            | O(n²)      | O(n)            |
| Binary search | O(n log n) | O(n)            |

## **Another important DP pattern**

LIS teaches us a useful interview lesson:

Sometimes you can optimize a DP solution by maintaining a smaller, useful representation of previous results.

You don't always need to store the full DP table.

# **Dynamic Programming, Part 8: Grid DP**

Grid DP problems involve moving through a 2D matrix while following certain movement rules.

We'll cover two important interview problems:

1. Unique Paths. Count the number of ways to reach the destination.
2. Minimum Path Sum. Find the path with the smallest total cost.

## **Part 1: Unique Paths**

### **Understand the problem**

You are given a grid with `m` rows and `n` columns.

You start at the top-left cell and need to reach the bottom-right cell.

You can move only:

- Right.
- Down.

Find the total number of unique paths.

Example: 3 rows and 3 columns.

## **S**

## **→**

## **→**

## **↓**

## **↘**

## **↓**

## **↓**

## **→**

## **D**

S = Start, D = Destination. Arrows illustrate possible movement directions.

There are 6 unique paths.

Answer: 6

### **Understand the DP relationship**

To reach any cell, you must come from one of two directions:

- The cell above.
- The cell to the left.

Therefore:

dp[i][j] = dp[i-1][j] + dp[i][j-1]

This means:

Number of ways to reach the current cell = ways from above + ways from left.

### **Base cases**

You can reach every cell in the first row in only one way, by moving right.

You can reach every cell in the first column in only one way, by moving down.

```
dp[0][j] = 1;
dp[i][0] = 1;
```

### **Tabulation solution**

```

function uniquePaths(m, n) {
    const dp = Array.from(
        { length: m },
        () => new Array(n).fill(1)
    );

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] =
                dp[i - 1][j] + dp[i][j - 1];
        }
    }

    return dp[m - 1][n - 1];
}

console.log(uniquePaths(3, 3)); // 6

```

### **Dry run**

For a 3 × 3 grid:

Initially:

```
1  1  1
1  1  1
1  1  1
```

Calculate the remaining cells.

| Cell     | Calculation | Result |
| -------- | ----------- | ------ |
| dp[1][1] | 1 + 1       | 2      |
| dp[1][2] | 1 + 2       | 3      |
| dp[2][1] | 2 + 1       | 3      |
| dp[2][2] | 3 + 3       | 6      |

Final DP table:

```
1  1  1
1  2  3
1  3  6
```

Answer:

```
dp[2][2] = 6;
```

### **Complexity**

- Time: O(m × n).
- Auxiliary space: O(m × n).

### **Space optimization**

We only need the previous row and the current row.

In fact, one array is enough.

```

function uniquePaths(m, n) {
    const dp = new Array(n).fill(1);

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[j] = dp[j] + dp[j - 1];
        }
    }

    return dp[n - 1];
}

console.log(uniquePaths(3, 3)); // 6

```

Why does this work?

- `dp[j]` still contains the value from above.
- `dp[j - 1]` contains the updated value from the left.
- Adding them gives the number of ways to reach the current cell.

Complexity:

- Time: O(m × n).
- Auxiliary space: O(n).

## **Part 2: Minimum Path Sum**

### **Understand the problem**

You are given a grid containing numbers.

Start at the top-left cell and reach the bottom-right cell.

You can move only right or down.

Find the minimum possible sum of all values along the path, including the starting and ending cells.

Example:

```
const grid = [
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1]
];
```

Two possible paths:

**Path A**

## **1**

## **3**

## **1**

## **5**

## **1**

## **2**

## **1**

Not a valid path because it would require moving up or left at some point.

**Valid minimum path**

## **1**

## **1**

## **4**

## **2**

## **1**

# **9**

1 + 1 + 4 + 2 + 1 = 9

### **Understand the DP relationship**

To reach a cell, you can come from:

- Above.
- Left.

But unlike Unique Paths, we don't add both values.

We choose the smaller previous path sum.

dp[i][j] = grid[i][j] + min(dp[i-1][j],dp[i][j-1])

This gives the minimum cost to reach the current cell.

### **Base cases**

Starting cell:

```
dp[0][0] = grid[0][0];
```

First row: You can only come from the left.

```
dp[0][j] = grid[0][j] + dp[0][j - 1];
```

First column: You can only come from above.

```
dp[i][0] = grid[i][0] + dp[i - 1][0];
```

### **Tabulation solution**

```

function minPathSum(grid) {
    const m = grid.length;
    const n = grid[0].length;

    const dp = Array.from(
        { length: m },
        () => new Array(n).fill(0)
    );

    dp[0][0] = grid[0][0];

    // First row
    for (let j = 1; j < n; j++) {
        dp[0][j] = grid[0][j] + dp[0][j - 1];
    }

    // First column
    for (let i = 1; i < m; i++) {
        dp[i][0] = grid[i][0] + dp[i - 1][0];
    }

    // Remaining cells
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = grid[i][j] +
                Math.min(
                    dp[i - 1][j],
                    dp[i][j - 1]
                );
        }
    }

    return dp[m - 1][n - 1];
}

const grid = [
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1]
];

console.log(minPathSum(grid)); // 7

```

The correct minimum path is:

```
1 → 3 → 1 → 1 → 1
```

Total:

1+3+1+1+1=7

Correct answer: 7

### **Dry run**

Original grid:

```
1  3  1
1  5  1
4  2  1
```

DP table after calculations:

```
1  4  5
2  7  6
6  8  7
```

Explanation:

- `dp[1][1] = 5 + min(4, 2) = 7`
- `dp[1][2] = 1 + min(5, 7) = 6`
- `dp[2][1] = 2 + min(7, 6) = 8`
- `dp[2][2] = 1 + min(6, 8) = 7`

Final answer:

```
dp[2][2] = 7;
```

### **Complexity**

- Time: O(m × n).
- Auxiliary space: O(m × n).

### **Space optimization**

We can solve it using one array.

```

function minPathSum(grid) {
    const m = grid.length;
    const n = grid[0].length;

    const dp = new Array(n).fill(Infinity);

    dp[0] = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (j === 0) {
                dp[j] = dp[j] + grid[i][j];
            } else {
                dp[j] = grid[i][j] +
                    Math.min(dp[j], dp[j - 1]);
            }
        }
    }

    return dp[n - 1];
}

console.log(minPathSum([
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1]
])); // 7

```

Here:

- `dp[j]` is the previous row's value from above.
- `dp[j - 1]` is the current row's updated value from the left.

Complexity:

- Time: O(m × n).
- Auxiliary space: O(n).

## **Compare both problems**

| Feature         | Unique Paths         | Minimum Path Sum            |
| --------------- | -------------------- | --------------------------- |
| Goal            | Count paths          | Minimize path cost          |
| Transition      | Add                  | Add current cell to minimum |
| Base case       | First row/column = 1 | Cumulative sums             |
| Time            | O(m × n)             | O(m × n)                    |
| Space optimized | O(n)                 | O(n)                        |

## **Two more important grid DP problems**

### **A. Unique Paths with Obstacles**

Some grid cells contain obstacles. You cannot enter those cells.

The transition is:

dp[i][j] = dp[i-1][j] + dp[i][j-1] 

But if the current cell is blocked:

```
dp[i][j] = 0;
```

For example:

```
const grid = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];
```

Here, `1` represents an obstacle.

Answer: 2 paths.

### **B. Triangle Minimum Path Sum**

You are given a triangle of numbers.

Start at the top and move to one of the two adjacent numbers in the next row.

Find the minimum path sum.

Example:

```
const triangle = [
    [2],
    [3, 4],
    [6, 5, 7],
    [4, 1, 8, 3]
];
```

Minimum path:

```
2 → 3 → 5 → 1
```

Answer: 11.

This is another common DP pattern.

## **Interview questions with answers**

**Q1. Why do we use a 2D DP array for grid problems?**

Because the result for each cell depends on its position and previously calculated neighboring cells.

**Q2. Why do Unique Paths and Minimum Path Sum have different transitions?**

Unique Paths counts all possible ways, so we add both directions. Minimum Path Sum chooses the cheaper direction, so we take the minimum.

**Q3. Why do we initialize the first row and first column separately?**

Those cells have only one possible direction of entry.

**Q4. Why does the one-array optimization work?**

We update the array from left to right. The current position still holds the value from above, while the previous position holds the updated value from the left.

**Q5. What is the time complexity for an m × n grid?**

O(m × n), because we process every cell once.

**Q6. What happens when a cell is blocked in Unique Paths with Obstacles?**

Its DP value becomes zero because no valid path can pass through it.

## **DP patterns covered so far**

| Problem          | Main technique           |
| ---------------- | ------------------------ |
| Fibonacci        | Previous two states      |
| Climbing Stairs  | Count choices            |
| House Robber     | Take or skip             |
| Coin Change      | Minimum or count         |
| 0/1 Knapsack     | Capacity-based decisions |
| LCS              | Compare two strings      |
| LIS              | Increasing subsequence   |
| Unique Paths     | Grid path counting       |
| Minimum Path Sum | Grid optimization        |

# **Dynamic Programming, Part 9: Edit Distance**

We'll learn three important DP problems:

1. Edit Distance.
2. Subset Sum.
3. Partition Equal Subset Sum.

These problems appear frequently in coding interviews.

## **Part 1: Edit Distance**

### **Understand the problem**

You are given two strings.

Find the minimum number of operations required to convert the first string into the second.

You are allowed three operations:

- Insert a character.
- Delete a character.
- Replace a character.

Example:

```
word1 = "horse";
word2 = "ros";
```

One possible conversion:

```
horse
  ↓ Replace h with r
rorse
  ↓ Delete first r
orse
  ↓ Delete e
ors
```

This takes 3 operations, but there is a better conversion:

```
horse
  ↓ Delete h
orse
  ↓ Replace r with s
osse
  ↓ Delete e
oss
```

That also takes 3 operations. The minimum edit distance is 3.

Answer: 3

### **Understand the DP state**

Define:

```
dp[i][j]
```

as the minimum operations required to convert:

- The first `i` characters of `word1`.
- Into the first `j` characters of `word2`.

### **Three possible operations**

Suppose the current characters are different.

```
word1 = "ca"
word2 = "ba"
```

At the first character, `c` and `b` differ.

We have three choices.

**Choice 1: Insert**

Insert the required character into `word1`.

Cost:

1+dp[i][j-1]

**Choice 2: Delete**

Delete the current character from `word1`.

Cost:

1+dp[i-1][j]

**Choice 3: Replace**

Replace the current character in `word1`.

Cost:

1 + dp[i-1][j-1] 

Choose the minimum.

dp[i][j] = 1 + min { dp[i][j-1]
                   { dp[i-1][j]
                   { dp[i-1][j-1]

If the current characters match, no operation is needed:

dp[i][j] = dp[i-1][j-1]

### **Base cases**

If the first string is empty, we must insert all characters of the second string.

```
dp[0][j] = j;
```

If the second string is empty, we must delete all characters of the first string.

```
dp[i][0] = i;
```

### **JavaScript solution**

```

function minDistance(word1, word2) {
    const m = word1.length;
    const n = word2.length;

    const dp = Array.from(
        { length: m + 1 },
        () => new Array(n + 1).fill(0)
    );

    // Convert word1 prefix to an empty string
    for (let i = 0; i <= m; i++) {
        dp[i][0] = i;
    }

    // Convert empty string to word2 prefix
    for (let j = 0; j <= n; j++) {
        dp[0][j] = j;
    }

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {

            if (word1[i - 1] === word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i][j - 1],     // Insert
                    dp[i - 1][j],     // Delete
                    dp[i - 1][j - 1]  // Replace
                );
            }
        }
    }

    return dp[m][n];
}

console.log(minDistance("horse", "ros")); // 3

```

### **Complexity**

Let `m` and `n` be the lengths of the strings.

- Time: O(m × n).
- Auxiliary space: O(m × n).

We can optimize space to O(min(m,n)) using two rows because each cell depends only on the previous row and the current row's previous cell.

### **Interview questions**

**Q1. What are the three operations in Edit Distance?**

Insert, delete, and replace.

**Q2. Why do matching characters have no additional cost?**

Because they already match. We reuse the result for the two shorter prefixes.

**Q3. Why is the answer the minimum of three choices?**

Because we want the fewest operations, and each operation represents a possible way to make progress.

## **Part 2: Subset Sum**

### **Understand the problem**

You are given an array of positive integers and a target sum.

Determine whether some subset of the array adds up to the target.

Example:

```
const nums = [3, 4, 5, 2];
const target = 9;
```

One valid subset is:

```
4 + 5 = 9
```

Answer: true

Another example:

```
nums = [3, 4, 5, 2];
target = 20;
```

No subset adds up to 20.

Answer: `false`.

### **Understand the decision**

For every number, we have two choices:

1. Include the number.
2. Exclude the number.

Suppose the current target is `t`, and the current number is `num`.

If we exclude it, the remaining target stays `t`.

If we include it, the remaining target becomes `t - num`.

Therefore:

dp[i][t] = dp[i-1][t] OR dp[i-1][t-num]

The second choice is valid only if `num <= t`.

Here, `OR` means at least one choice must produce a valid subset.

### **Define the DP state**

```
dp[i][t]
```

means:

Can we form sum `t` using the first `i` numbers?

Base cases:

- Sum zero is always possible by choosing an empty subset.
- A positive sum is impossible using zero numbers.

### **Tabulation solution**

```

function subsetSum(nums, target) {
    const n = nums.length;

    const dp = Array.from(
        { length: n + 1 },
        () => new Array(target + 1).fill(false)
    );

    // Sum zero is always possible
    for (let i = 0; i <= n; i++) {
        dp[i][0] = true;
    }

    for (let i = 1; i <= n; i++) {
        for (let t = 1; t <= target; t++) {

            // Exclude current number
            dp[i][t] = dp[i - 1][t];

            // Include current number if it fits
            if (nums[i - 1] <= t) {
                dp[i][t] =
                    dp[i][t] ||
                    dp[i - 1][t - nums[i - 1]];
            }
        }
    }

    return dp[n][target];
}

console.log(subsetSum([3, 4, 5, 2], 9));  // true
console.log(subsetSum([3, 4, 5, 2], 20)); // false

```

### **Dry run**

Input:

```
nums = [3, 4, 5];
target = 9;
```

The DP table:

| Numbers considered | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| ------------------ | - | - | - | - | - | - | - | - | - | - |
| None               | T | F | F | F | F | F | F | F | F | F |
| 3                  | T | F | F | T | F | F | F | F | F | F |
| 3, 4               | T | F | F | T | T | F | F | T | F | F |
| 3, 4, 5            | T | F | F | T | T | T | F | T | T | T |

The final cell is true.

Why?

Because:

```
4 + 5 = 9
```

### **Complexity**

Let `n` be the number of elements and `target` the target sum.

- Time: O(n × target).
- Auxiliary space: O(n × target).

This is called pseudo-polynomial time because the complexity depends on the numeric target, not only on the number of input elements.

### **Space optimization**

We can use a one-dimensional DP array.

Important rule: Iterate the target backwards.

Why? Each number must be used at most once.

```

function subsetSum(nums, target) {
    const dp = new Array(target + 1).fill(false);

    dp[0] = true;

    for (const num of nums) {
        for (let t = target; t >= num; t--) {
            dp[t] = dp[t] || dp[t - num];
        }
    }

    return dp[target];
}

console.log(subsetSum([3, 4, 5, 2], 9)); // true

```

Complexity:

- Time: O(n × target).
- Auxiliary space: O(target).

This version assumes positive integer values.

### **Interview questions**

**Q1. Why is&#x20;**`dp[i][0] = true`**?**

Because we can always form sum zero by selecting no elements.

**Q2. Why do we use OR?**

Because either including or excluding the current number is enough to form the target.

**Q3. Why iterate backwards in the optimized version?**

To prevent the same number from being reused multiple times.

**Q4. Can this solution handle negative numbers?**

No. This standard DP implementation assumes positive integers. Negative numbers require a different state representation.

## **Part 3: Partition Equal Subset Sum**

### **Understand the problem**

You are given an array of positive integers.

Determine whether you can divide it into two subsets with equal sums.

Example:

```
const nums = [1, 5, 11, 5];
```

Total sum:

```
1 + 5 + 11 + 5 = 22
```

Each subset must have:

```
22 / 2 = 11
```

Possible partition:

```
Subset 1: [11]
Subset 2: [1, 5, 5]
```

Both have sum 11.

Answer: true

### **Find the connection to Subset Sum**

Instead of directly finding two subsets, ask:

Can we find one subset whose sum equals half of the total?

If we find one, the remaining elements automatically form the other equal-sum subset.

Therefore:

target = totalSum/2 

We can reuse our Subset Sum solution.

### **Important condition**

If the total sum is odd, equal partitioning is impossible.

Example:

```
nums = [1, 2, 4]
total = 7
```

We cannot divide 7 into two equal integer sums.

Return `false`.

### **JavaScript solution**

```

function canPartition(nums) {
    const total = nums.reduce(
        (sum, num) => sum + num,
        0
    );

    if (total % 2 !== 0) {
        return false;
    }

    const target = total / 2;

    const dp = new Array(target + 1).fill(false);
    dp[0] = true;

    for (const num of nums) {
        for (let t = target; t >= num; t--) {
            dp[t] = dp[t] || dp[t - num];
        }
    }

    return dp[target];
}

console.log(canPartition([1, 5, 11, 5])); // true
console.log(canPartition([1, 2, 4]));     // false

```

### **Complexity**

Let `n` be the number of elements and `S` the total sum.

- Time: O(n × S).
- Auxiliary space: O(S).

More precisely, the DP uses O(S/2) space, which is O(S).

### **Interview questions**

**Q1. Why do we check whether the total sum is odd?**

An odd total cannot be divided into two equal integer sums.

**Q2. Why do we only search for half the total?**

If one subset has half the total, the remaining elements must also have half.

**Q3. Why can we reuse Subset Sum?**

Partition Equal Subset Sum is a special case of Subset Sum where the target is half of the total.

## **Compare the three problems**

| Problem                    | Goal                          | Main DP technique       |
| -------------------------- | ----------------------------- | ----------------------- |
| Edit Distance              | Minimum string operations     | Insert, delete, replace |
| Subset Sum                 | Find a subset with target sum | Include or exclude      |
| Partition Equal Subset Sum | Split into equal sums         | Subset Sum with total/2 |

## **Important DP patterns to remember**

- If the problem asks for minimum operations, look for `Math.min()`.
- If it asks whether a target sum is possible, look for Boolean DP.
- If each item is selected once or not at all, think 0/1 DP.
- If two strings are compared, consider a two-dimensional DP table.
- If a problem asks for equal partitioning, calculate half the total and reduce it to Subset Sum.

# **Dynamic Programming, Part 10: Advanced DP Problems**

We’ll cover three important problems:

1. Maximum Product Subarray
2. Longest Palindromic Subsequence
3. Matrix Chain Multiplication

These introduce three useful DP techniques: tracking multiple states, interval DP, and optimizing decisions over ranges.

## **Maximum Product Subarray**

**Problem:** Given an integer array, find a contiguous subarray with the largest product. Return the product.

Example:

```
const nums = [2, 3, -2, 4];
```

The maximum product is `6`, from `[2, 3]`.

### **Why is this different from Maximum Subarray Sum?**

For maximum sum, a negative number reduces the current sum.

For maximum product, a negative number can turn a negative product into a large positive product.

Example:

```
[-2, 3, -4]
```

The product of the entire array is:

```
(-2) × 3 × (-4) = 24
```

If we only track the maximum product, we might lose a useful negative product.

We must track two values:

- `maxProduct`: maximum product ending at the current position.
- `minProduct`: minimum product ending at the current position.

Why track the minimum?

Because multiplying a very negative product by another negative number creates a large positive product.

### **Approach**

At every element, consider three possibilities:

1. Start a new subarray with the current number.
2. Extend the previous maximum product.
3. Extend the previous minimum product.

The recurrence is:

max_i = max(nums[i], nums[i]* max_(i-1), nums[i] * min_(i-1))

min_i = min(nums[i], nums[i] * max_(i-1), nums[i] * min_(i-1))

### **JavaScript solution**

```

function maxProduct(nums) {
    let maxProduct = nums[0];
    let minProduct = nums[0];
    let result = nums[0];

    for (let i = 1; i < nums.length; i++) {
        const current = nums[i];

        const candidates = [
            current,
            current * maxProduct,
            current * minProduct
        ];

        maxProduct = Math.max(...candidates);
        minProduct = Math.min(...candidates);

        result = Math.max(result, maxProduct);
    }

    return result;
}

console.log(maxProduct([2, 3, -2, 4])); // 6
console.log(maxProduct([-2, 3, -4]));  // 24

```

### **Dry run**

Input:

```
[-2, 3, -4]
```

| Current | Maximum product ending here | Minimum product ending here | Overall result |
| ------- | --------------------------- | --------------------------- | -------------- |
| -2      | -2                          | -2                          | -2             |
| 3       | 3                           | -6                          | 3              |
| -4      | 24                          | -12                         | 24             |

At the final element:

```
-4 × -6 = 24
```

So the answer is `24`.

### **Complexity**

- Time: O(n), one traversal.
- Auxiliary space: O(1), only a few variables.

### **Interview questions and answers**

**Q1. Why do we track both maximum and minimum products?**

Because multiplying a negative minimum product by another negative number can produce the maximum product.

**Q2. Is this a sliding-window problem?**

No. A normal sliding window does not work reliably because negative numbers and zeros change the product unpredictably. We use dynamic programming with two running states.

**Q3. What happens when the array contains zero?**

Zero resets the product possibilities. The algorithm handles this by considering the current number alone as one of the candidates.

## **Longest Palindromic Subsequence (LPS)**

**Problem:** Find the length of the longest subsequence that reads the same forward and backward.

Example:

```
const s = "bbbab";
```

One longest palindromic subsequence is:

```
bbbb
```

Answer: `4`.

### **First, understand subsequence**

A subsequence preserves character order but does not require adjacent characters.

For example, in:

```
abcde
```

`ace` is a subsequence.

`aec` is not, because the character order changes.

A palindrome reads the same in both directions.

Examples:

```
aba
abba
racecar
```

### **DP state**

Let:

```
dp[i][j]
```

represent the length of the longest palindromic subsequence inside the substring from index `i` to index `j`.

### **Recurrence**

There are two cases.

**Case 1: Both end characters match**

If:

```
s[i] === s[j]
```

We include both characters.

dp[i][j] = 2 + dp[i+1][j-1]

**Case 2: End characters do not match**

We have two choices:

- Ignore the left character.
- Ignore the right character.

Take the better result.

dp[i][j] = max(dp[i+1][j], dp[i][j-1])

**Base case**

A single character is always a palindrome.

dp[i][i] = 1

An empty substring has length zero.

### **JavaScript solution**

```

function longestPalindromeSubseq(s) {
    const n = s.length;

    if (n === 0) return 0;

    const dp = Array.from(
        { length: n },
        () => Array(n).fill(0)
    );

    // Every single character is a palindrome.
    for (let i = 0; i < n; i++) {
        dp[i][i] = 1;
    }

    // Process substrings by increasing length.
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i <= n - len; i++) {
            const j = i + len - 1;

            if (s[i] === s[j]) {
                dp[i][j] = 2 + (
                    len === 2 ? 0 : dp[i + 1][j - 1]
                );
            } else {
                dp[i][j] = Math.max(
                    dp[i + 1][j],
                    dp[i][j - 1]
                );
            }
        }
    }

    return dp[0][n - 1];
}

console.log(longestPalindromeSubseq("bbbab")); // 4
console.log(longestPalindromeSubseq("cbbd"));  // 2

```

### **Dry run**

Input:

```
bbbab
```

The characters at the two ends match:

```
b b b a b
↑       ↑
```

We include both outer `b` characters.

Then we solve the smaller substring:

```
bbba
```

Its longest palindromic subsequence is `bbb`, length 3.

Therefore:

```
2 + 3 = 5
```

Correction: the substring inside the outer characters is `bb a`, namely `"bba"`, whose longest palindromic subsequence is `"bb"` with length 2.

So the correct result is:

```
2 + 2 = 4
```

### **Complexity**

- Time: O(n²), we fill an n × n table.
- Space: O(n²), for the DP table.

### **Interview questions and answers**

**Q1. What is the difference between longest palindromic substring and subsequence?**

- Substring: characters must be adjacent.
- Subsequence: characters must retain order, but gaps are allowed.

**Q2. Why do we process increasing substring lengths?**

Because `dp[i][j]` depends on smaller intervals such as `dp[i+1][j-1]`, `dp[i+1][j]`, and `dp[i][j-1]`.

**Q3. What is the relationship between LPS and LCS?**

LPS length can also be found by calculating the Longest Common Subsequence between the original string and its reverse.

## **Matrix Chain Multiplication**

This problem is about finding the most efficient order to multiply matrices.

You are given multiple matrices. Matrix multiplication is associative, meaning you can change the grouping without changing the final result.

However, different groupings require different numbers of multiplication operations.

### **Example**

Suppose we have three matrices:

- A: 10 × 30
- B: 30 × 5
- C: 5 × 60

We need to calculate:

```
A × B × C
```

There are two possible groupings.

**Option 1: (A × B) × C**

First multiply A and B:

```
10 × 30 × 5 = 1,500 operations
```

The result has dimensions 10 × 5.

Then multiply that result by C:

```
10 × 5 × 60 = 3,000 operations
```

Total:

```
1,500 + 3,000 = 4,500
```

**Option 2: A × (B × C)**

First multiply B and C:

```
30 × 5 × 60 = 9,000 operations
```

The result has dimensions 30 × 60.

Then multiply A by that result:

```
10 × 30 × 60 = 18,000 operations
```

Total:

```
9,000 + 18,000 = 27,000
```

**Option 1 is better: 4,500 operations instead of 27,000.**

### **DP state**

Suppose the dimensions array is:

```
const p = [10, 30, 5, 60];
```

This represents:

```
A1 = 10 × 30
A2 = 30 × 5
A3 = 5 × 60
```

Define:

```
dp[i][j]
```

as the minimum multiplication cost needed to multiply matrices from `i` through `j`.

### **Recurrence**

Try every possible split position `k`.

dp[i][j] =   min   (dp[i][k] + dp[k+1][j] + p[i-1]p[k]p[j])
            i<=k<j 

The three parts mean:

1. Cost to multiply the left group.
2. Cost to multiply the right group.
3. Cost to multiply the two resulting matrices.

**Base case**

A single matrix requires no multiplication.

dp[i][i] = 0

### **JavaScript solution**

```

function matrixChainMultiplication(p) {
    const n = p.length - 1;

    const dp = Array.from(
        { length: n + 1 },
        () => Array(n + 1).fill(0)
    );

    // len is the number of matrices in the current range.
    for (let len = 2; len <= n; len++) {
        for (let i = 1; i <= n - len + 1; i++) {
            const j = i + len - 1;

            dp[i][j] = Infinity;

            for (let k = i; k < j; k++) {
                const cost =
                    dp[i][k] +
                    dp[k + 1][j] +
                    p[i - 1] * p[k] * p[j];

                dp[i][j] = Math.min(
                    dp[i][j],
                    cost
                );
            }
        }
    }

    return dp[1][n];
}

console.log(
    matrixChainMultiplication([10, 30, 5, 60])
); // 4500

```

### **Dry run**

For:

```
[10, 30, 5, 60]
```

There are three matrices.

First, calculate costs for groups of two:

```
A1 × A2 = 10 × 30 × 5 = 1500

A2 × A3 = 30 × 5 × 60 = 9000
```

Then calculate the group of three.

Split after A1:

```
A1 × (A2 × A3)

0 + 9000 + (10 × 30 × 60)
= 27000
```

Split after A2:

```
(A1 × A2) × A3

1500 + 0 + (10 × 5 × 60)
= 4500
```

Choose the minimum:

```
min(27000, 4500) = 4500
```

### **Complexity**

For n matrices:

- Time: O(n³), because we consider ranges and split positions.
- Space: O(n²), for the DP table.

### **Interview questions and answers**

**Q1. Why do we try every split position?**

Each split creates a different multiplication order. We need to compare all possible groupings to find the minimum cost.

**Q2. Why is this called interval DP?**

Because each state represents a continuous range of matrices, from index `i` to index `j`.

**Q3. Does the order of matrices change?**

No. We only change the grouping. The original matrix order stays the same.

## **Revision: Three DP patterns**

| Problem                         | DP technique                     | Time  | Space |
| ------------------------------- | -------------------------------- | ----- | ----- |
| Maximum Product Subarray        | Track maximum and minimum states | O(n)  | O(1)  |
| Longest Palindromic Subsequence | Interval DP                      | O(n²) | O(n²) |
| Matrix Chain Multiplication     | Interval DP with split points    | O(n³) | O(n²) |

## **What you should remember**

- Maximum Product Subarray needs both maximum and minimum running products.
- LPS compares the two ends of a substring.
- Matrix Chain Multiplication tries every possible split.
- Interval DP usually solves smaller ranges before larger ranges.

# **Dynamic Programming, Part 11: Stock Buy and Sell Problems**

Stock problems are common in coding interviews. They test how well you define DP states and track decisions over time.

## **Best Time to Buy and Sell Stock**

**Problem:** You are given an array where each element represents a stock price on a particular day.

You can:

- Buy once.
- Sell once.
- Buy before you sell.

Find the maximum profit. If no profit is possible, return `0`.

Example:

```
const prices = [7, 1, 5, 3, 6, 4];
```

The best decision:

- Buy at price `1`.
- Sell at price `6`.
- Profit = `6 - 1 = 5`.

### **Approach 1: Brute force**

Try every possible buying day and every later selling day.

```

function maxProfitBrute(prices) {
    let maxProfit = 0;

    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            const profit = prices[j] - prices[i];

            maxProfit = Math.max(maxProfit, profit);
        }
    }

    return maxProfit;
}

console.log(maxProfitBrute([7, 1, 5, 3, 6, 4])); // 5

```

Complexity:

- Time: O(n²).
- Space: O(1).

### **Approach 2: Optimized one-pass solution**

Instead of trying every pair, maintain:

- `minPrice`: lowest price seen so far.
- `maxProfit`: highest profit found so far.

For each day:

1. Calculate profit if you sell today.
2. Update the maximum profit.
3. Update the minimum price.

```

function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let price of prices) {
        const profit = price - minPrice;

        maxProfit = Math.max(maxProfit, profit);
        minPrice = Math.min(minPrice, price);
    }

    return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5

```

### **Dry run**

| Day | Price | Minimum price so far | Profit if sold today | Maximum profit |
| --- | ----- | -------------------- | -------------------- | -------------- |
| 1   | 7     | 7                    | 0                    | 0              |
| 2   | 1     | 1                    | -6                   | 0              |
| 3   | 5     | 1                    | 4                    | 4              |
| 4   | 3     | 1                    | 2                    | 4              |
| 5   | 6     | 1                    | 5                    | 5              |
| 6   | 4     | 1                    | 3                    | 5              |

Answer: `5`.

Complexity:

- Time: O(n).
- Space: O(1).

## **Best Time to Buy and Sell Stock II**

**Problem:** You are allowed to buy and sell multiple times.

Rules:

- You must sell before buying again.
- You can hold only one stock at a time.
- You can complete as many transactions as you want.

Example:

```
const prices = [7, 1, 5, 3, 6, 4];
```

Best transactions:

- Buy at 1, sell at 5. Profit = 4.
- Buy at 3, sell at 6. Profit = 3.

Total profit:

```
4 + 3 = 7
```

### **Greedy approach**

Collect every positive increase between consecutive days.

Why?

Every upward movement contributes to the total profit. Adding all positive increases gives the same profit as buying at the beginning of each upward run and selling at its end.

```

function maxProfitMultiple(prices) {
    let profit = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) {
            profit += prices[i] - prices[i - 1];
        }
    }

    return profit;
}

console.log(
    maxProfitMultiple([7, 1, 5, 3, 6, 4])
); // 7

```

### **Dry run**

| Previous price | Current price | Action         | Profit |
| -------------- | ------------- | -------------- | ------ |
| 7              | 1             | No transaction | 0      |
| 1              | 5             | Add increase   | 4      |
| 5              | 3             | No transaction | 4      |
| 3              | 6             | Add increase   | 7      |
| 6              | 4             | No transaction | 7      |

Complexity:

- Time: O(n).
- Space: O(1).

### **DP approach**

We can also solve this using two states:

- `hold`: maximum profit when holding a stock.
- `cash`: maximum profit when not holding a stock.

Initially:

```
hold = -prices[0]
cash = 0
```

For each new day:

newHold = max(hold, cash-price)

newCash = max(cash, hold+price)

Important: Calculate both new values using the previous day's states.

```

function maxProfitDP(prices) {
    let hold = -prices[0];
    let cash = 0;

    for (let i = 1; i < prices.length; i++) {
        const price = prices[i];

        const newHold = Math.max(
            hold,
            cash - price
        );

        const newCash = Math.max(
            cash,
            hold + price
        );

        hold = newHold;
        cash = newCash;
    }

    return cash;
}

console.log(maxProfitDP([7, 1, 5, 3, 6, 4])); // 7

```

Complexity:

- Time: O(n).
- Space: O(1).

## **Best Time to Buy and Sell Stock with Cooldown**

**Problem:** You can complete multiple transactions, but after selling a stock, you must wait one full day before buying again.

Example:

```
const prices = [1, 2, 3, 0, 2];
```

One optimal sequence:

- Day 1: Buy at 1.
- Day 2: Sell at 2. Profit = 1.
- Day 3: Cooldown.
- Day 4: Buy at 0.
- Day 5: Sell at 2. Profit = 2.

Total profit = `3`.

### **Define three states**

For each day:

1. `hold`: Maximum profit when holding a stock.
2. `sold`: Maximum profit when selling today.
3. `rest`: Maximum profit when not holding a stock and not selling today.

### **Transitions**

To hold a stock today:

- Continue holding yesterday.
- Buy today after being in the rest state yesterday.

hold_i = max(hold_(i-1), rest_(i-1)-price_i)

To sell today:

sold_i = hold_(i-1) + price_i

To rest today:

- Continue resting.
- Stay in cooldown after selling yesterday.

rest_i = max(rest_(i-1), sold_(i-1))

### **JavaScript solution**

```

function maxProfitCooldown(prices) {
    if (prices.length === 0) return 0;

    let hold = -prices[0];
    let sold = -Infinity;
    let rest = 0;

    for (let i = 1; i < prices.length; i++) {
        const price = prices[i];

        const newHold = Math.max(
            hold,
            rest - price
        );

        const newSold = hold + price;

        const newRest = Math.max(
            rest,
            sold
        );

        hold = newHold;
        sold = newSold;
        rest = newRest;
    }

    return Math.max(sold, rest);
}

console.log(
    maxProfitCooldown([1, 2, 3, 0, 2])
); // 3

```

### **Dry run**

| Day | Price | Hold | Sold | Rest |
| --- | ----- | ---- | ---- | ---- |
| 1   | 1     | -1   | -∞   | 0    |
| 2   | 2     | -1   | 1    | 0    |
| 3   | 3     | -1   | 2    | 1    |
| 4   | 0     | 1    | -1   | 2    |
| 5   | 2     | 1    | 3    | 2    |

The final answer is:

```
max(sold, rest) = max(3, 2) = 3
```

We exclude `hold` because the problem asks for completed profit. An unsold stock does not count as realized profit.

Complexity:

- Time: O(n).
- Space: O(1).

## **Best Time to Buy and Sell Stock III**

Hard

**Problem:** You can complete at most two transactions.

You must sell before buying again.

Example:

```
const prices = [3, 3, 5, 0, 0, 3, 1, 4];
```

One optimal sequence:

- Buy at 3, sell at 5. Profit = 2.
- Buy at 0, sell at 4. Profit = 4.

Total profit = `6`.

### **Four-state DP approach**

Track four states:

| State   | Meaning                       |
| ------- | ----------------------------- |
| `buy1`  | Best profit after first buy   |
| `sell1` | Best profit after first sell  |
| `buy2`  | Best profit after second buy  |
| `sell2` | Best profit after second sell |

Initially:

```
buy1 = -Infinity
sell1 = 0
buy2 = -Infinity
sell2 = 0
```

Transitions:

buy1 = max(buy1,-price)

sell1 = max(sell1,buy1+price)

buy2 = max(buy2,sell1-price)

sell2 = max(sell2,buy2+price)

### **JavaScript solution**

```

function maxProfitTwoTransactions(prices) {
    let buy1 = -Infinity;
    let sell1 = 0;

    let buy2 = -Infinity;
    let sell2 = 0;

    for (const price of prices) {
        buy1 = Math.max(buy1, -price);
        sell1 = Math.max(sell1, buy1 + price);

        buy2 = Math.max(buy2, sell1 - price);
        sell2 = Math.max(sell2, buy2 + price);
    }

    return sell2;
}

console.log(
    maxProfitTwoTransactions(
        [3, 3, 5, 0, 0, 3, 1, 4]
    )
); // 6

```

This update order works because each state represents the best possible result up to the current day. The zero-profit option in `sell1` and `sell2` allows skipping transactions.

Complexity:

- Time: O(n).
- Space: O(1).

## **Comparison of all four problems**

| Problem             | Transaction rule        | Technique      | Time | Space |
| ------------------- | ----------------------- | -------------- | ---- | ----- |
| Stock I             | One transaction         | Greedy         | O(n) | O(1)  |
| Stock II            | Unlimited               | Greedy or DP   | O(n) | O(1)  |
| Stock with Cooldown | Unlimited, one-day wait | Three-state DP | O(n) | O(1)  |
| Stock III           | At most two             | Four-state DP  | O(n) | O(1)  |

## **Interview questions and answers**

**Q1. Why does Stock I need only one traversal?**

Because we only need the lowest price before the current day and the best profit found so far.

**Q2. Why does Stock II allow adding every positive price difference?**

Because there is no transaction limit or cooldown. Every consecutive upward movement contributes to the maximum possible profit.

**Q3. Why does the cooldown problem need three states?**

Because holding, selling today, and resting have different rules. In particular, buying after selling requires a cooldown day.

**Q4. Why does Stock III use four states?**

Because we need to track the best result at each stage of two transactions: first buy, first sell, second buy, second sell.

**Q5. What changes if the problem allows at most K transactions?**

We track states for each transaction count. A common DP formulation uses `dp[t][i]`, the maximum profit using at most `t` transactions up to day `i`. The straightforward solution takes O(Kn) time and O(Kn) space. Optimized implementations reduce space to O(K).

## **Key takeaway**

Stock problems become easier when you ask:

- Am I holding a stock?
- Have I sold a stock?
- How many transactions have I completed?
- Is there a cooldown or transaction limit?

These questions help you define the DP states.

# **Dynamic Programming, Part 12: DP on Trees**

So far, most DP problems used arrays, strings, or grids.

Now we'll apply DP to binary trees.

The main idea is simple:

1. Solve a problem for the left subtree.
2. Solve it for the right subtree.
3. Combine both answers to solve the current node.

This is often called **Tree DP** or **DP on Trees**.

## **Maximum Path Sum in a Binary Tree**

**Problem:** Find the maximum sum of any non-empty path in a binary tree.

A path:

- Can start and end at any nodes.
- Must follow parent-child connections.
- Cannot visit the same node twice.
- Does not need to pass through the root.

Example tree:

###                              **-10**

###             **9**                                        **20**

###                                               **15**                 **7**


The maximum path is:

```
15 → 20 → 7
```

Answer:

```
15 + 20 + 7 = 42
```

### **Understand the two values**

At every node, calculate:

1. Maximum path sum that can be extended to its parent.
2. Maximum path sum found anywhere in its subtree.

Why two values?

A path returned to the parent can use only one child branch. Otherwise, it would create a fork.

But a complete maximum path passing through the current node can use both branches.

### **Formula**

Let:

```
leftGain = maximum path gain from left child
rightGain = maximum path gain from right child
```

Ignore negative contributions:

leftGain = max(0, leftGain)

rightGain = max(0, rightGain)

Maximum path through the current node:

node.val + leftGain + rightGain

Maximum gain returned to the parent:

node.val + max(leftGain,rightGain)

### **JavaScript solution**

```

function maxPathSum(root) {
    let answer = -Infinity;

    function dfs(node) {
        if (node === null) return 0;

        const leftGain = Math.max(0, dfs(node.left));
        const rightGain = Math.max(0, dfs(node.right));

        const pathThroughNode =
            node.val + leftGain + rightGain;

        answer = Math.max(answer, pathThroughNode);

        return node.val + Math.max(leftGain, rightGain);
    }

    dfs(root);

    return answer;
}

```

### **Dry run**

At node `20`:

```
leftGain = 15
rightGain = 7

Path through 20 = 15 + 20 + 7 = 42

Return to parent = 20 + max(15, 7)
                 = 35
```

At root `-10`:

```
leftGain = 9
rightGain = 35

Path through root = -10 + 9 + 35
                  = 34
```

The maximum answer remains `42`.

Complexity:

- Time: O(n), each node is visited once.
- Auxiliary space: O(h), recursion stack, where h is tree height.
- Worst-case space: O(n) for a skewed tree.
- Balanced-tree space: O(log n).

Important: Initializing `answer` to `-Infinity` handles trees containing only negative values.

## **House Robber III**

You learned the normal House Robber problem earlier.

In that problem, houses were arranged in an array.

Now houses are arranged in a binary tree.

**Problem:** Each node represents a house containing some money.

You cannot rob two directly connected houses.

Find the maximum money you can collect.

Example:

###                                 **3**

###                 **2**                          **3**

###                 **3**                          **1**


The tree represents:

```
        3
       / \
      2   3
       \   \
        3   1
```

Best choice:

- Rob the root: 3.
- Rob the two grandchildren: 3 and 1.

Total:

```
3 + 3 + 1 = 7
```

### **DP states**

For every node, return two values:

- `rob`: maximum money if we rob this node.
- `skip`: maximum money if we skip this node.

If we rob the current node, we must skip its children.

rob = node.val + left.skip + right.skip

If we skip the current node, we choose the better result from each child.

skip = max(left.rob,left.skip) + max(right.rob,right.skip)

### **JavaScript solution**

```

function robTree(root) {
    function dfs(node) {
        if (node === null) {
            return [0, 0];
        }

        const [leftRob, leftSkip] = dfs(node.left);
        const [rightRob, rightSkip] = dfs(node.right);

        const rob =
            node.val + leftSkip + rightSkip;

        const skip =
            Math.max(leftRob, leftSkip) +
            Math.max(rightRob, rightSkip);

        return [rob, skip];
    }

    const [rob, skip] = dfs(root);

    return Math.max(rob, skip);
}

```

### **Dry run**

For the root node `3`:

Left subtree:

```
Node 2:
Rob = 2 + 0 + 3 = 5
Skip = 3

Returns [5, 3]
```

Right subtree:

```
Node 3:
Rob = 3 + 0 + 1 = 4
Skip = 1

Returns [4, 1]
```

At the root:

```
Rob = 3 + 3 + 1 = 7

Skip = max(5, 3) + max(4, 1)
     = 5 + 4
     = 9
```

The correct result for this example is `9`, by robbing nodes `2` and `3` on the second level? Those nodes are not adjacent to each other, but both are children of the root, so they are not directly connected to each other. Therefore, robbing both is valid.

The maximum is:

```
2 + 3 + 3 + 1 = 9
```

Correction: the root is skipped, and all four other nodes are selected. The result is `9`.

Complexity:

- Time: O(n).
- Auxiliary space: O(h) for recursion.

## **Binary Tree Maximum Independent Set**

This is closely related to House Robber III.

An independent set is a group of tree nodes where no two selected nodes share an edge.

If every node has a weight, find the maximum total weight of an independent set.

The same two-state DP works:

- Include current node: exclude both children.
- Exclude current node: independently choose the better result from each child.

This is the general graph/tree concept behind House Robber III.

## **Tree DP: How to recognize it**

Look for problems where:

- You need the best answer for each subtree.
- The current node's answer depends on its children's answers.
- You need to choose between including and excluding a node.
- You need to combine information from left and right subtrees.

A useful design process:

1. Decide what information the parent needs from each child.
2. Define the return value from your recursive function.
3. Write the recurrence for the current node.
4. Define the null-node base case.
5. Combine results and update any global answer.

## **Interview questions and answers**

**Q1. Why do we use DFS for tree DP?**

DFS visits children before calculating the parent. This gives us the children's results when we process the current node.

**Q2. Why does Maximum Path Sum need a global answer?**

The best path can pass through any node. It does not have to start at the root or end at the root.

**Q3. Why does Maximum Path Sum ignore negative child contributions?**

A negative contribution reduces the path sum. We get a better path by starting from the current node instead.

**Q4. Why does House Robber III return two values?**

The parent needs to know the best result when the child is robbed and when it is skipped. One value is insufficient to make the parent's decision.

**Q5. What is the time complexity of these tree DP problems?**

O(n), because each node is processed once and each node performs constant-time calculations.

## **Revision**

| Problem                 | States                           | Time |
| ----------------------- | -------------------------------- | ---- |
| Maximum Path Sum        | Extendable gain + global maximum | O(n) |
| House Robber III        | Rob + skip                       | O(n) |
| Maximum Independent Set | Include + exclude                | O(n) |

# **Dynamic Programming, Part 13: Bitmask DP**

Bitmask DP is an advanced technique used when a problem involves selecting, visiting, or assigning a subset of items.

Common applications include:

- Travelling Salesperson Problem (TSP).
- Assigning jobs to people.
- Visiting every city exactly once.
- Finding the minimum cost of selecting a group of tasks.
- Counting arrangements of a small set of elements.

Before writing DP code, let's understand bit manipulation.

## **What is a bitmask?**

A bit is a binary digit. It can be either `0` or `1`.

For example:

```
Decimal: 5
Binary:  101
```

Each bit represents whether an item is selected.

Suppose we have four tasks:

```
Task:  A  B  C  D
Bit:   0  0  0  0
```

A bitmask of:

```
1010
```

means:

- A: Not selected.
- B: Selected.
- C: Not selected.
- D: Selected.

Bits are conventionally read from right to left when mapping them to indices: bit 0 represents A, bit 1 represents B, and so on.

### **Common bit operations**

Assume:

```
let mask = 5; // Binary 0101
```

**Check whether an item is selected**

```
const isSelected = (mask & (1 << 2)) !== 0;

console.log(isSelected); // true
```

**Add an item**

```
mask = mask | (1 << 1);

console.log(mask); // 7, binary 0111
```

**Remove an item**

```
mask = mask & ~(1 << 2);

console.log(mask); // 3, binary 0011
```

**Toggle an item**

```
mask = mask ^ (1 << 0);

console.log(mask); // 2, binary 0010
```

**Count selected items**

For small masks, we can check every bit:

```
function countSetBits(mask) {
    let count = 0;

    while (mask > 0) {
        count += mask & 1;
        mask >>= 1;
    }

    return count;
}

console.log(countSetBits(13)); // 3
```

Here, `13` is `1101`, which contains three set bits.

## **Bitmask DP: Assign tasks to people**

**Problem:** You have three people and three tasks.

Each person has a different cost for completing each task.

You must assign exactly one task to each person. Each task must be assigned to exactly one person.

Find the minimum total cost.

Example:

```
const cost = [
    [9, 2, 7],
    [6, 4, 3],
    [5, 8, 1]
];
```

The rows represent people. The columns represent tasks.

| Person   | Task A | Task B | Task C |
| -------- | ------ | ------ | ------ |
| Person 1 | 9      | 2      | 7      |
| Person 2 | 6      | 4      | 3      |
| Person 3 | 5      | 8      | 1      |

One optimal assignment:

- Person 1 → Task B, cost 2.
- Person 2 → Task A, cost 6.
- Person 3 → Task C, cost 1.

Total:

2+6+1=9

### **Step 1: Define the DP state**

We need to remember which tasks have already been assigned.

Use a bitmask:

```
000 = No tasks assigned
001 = Task A assigned
010 = Task B assigned
100 = Task C assigned
```

Define:

```
dp[mask] = minimum cost to assign the first
           numberOfSetBits(mask) people
           using the selected tasks
```

For three tasks, there are:

2^3=8

possible masks.

### **Step 2: Determine the current person**

The number of selected tasks tells us how many people we have already assigned.

```
const person = countSetBits(mask);
```

For example:

```
mask = 101

Selected tasks = 2
Already assigned people = 2
Next person = Person 3 (index 2)
```

### **Step 3: Try every unassigned task**

If a task is not selected, assign it to the current person.

The transition is:

dp[newMask] = min(dp[newMask], dp[mask]+cost[person][task])

### **JavaScript solution**

```

function minimumAssignmentCost(cost) {
    const n = cost.length;
    const totalMasks = 1 << n;

    const dp = Array(totalMasks).fill(Infinity);

    dp[0] = 0;

    for (let mask = 0; mask < totalMasks; mask++) {
        const person = countSetBits(mask);

        if (person === n) continue;

        for (let task = 0; task < n; task++) {
            const bit = 1 << task;

            // Skip already assigned tasks.
            if ((mask & bit) !== 0) continue;

            const newMask = mask | bit;

            dp[newMask] = Math.min(
                dp[newMask],
                dp[mask] + cost[person][task]
            );
        }
    }

    return dp[totalMasks - 1];
}

function countSetBits(mask) {
    let count = 0;

    while (mask > 0) {
        count += mask & 1;
        mask >>= 1;
    }

    return count;
}

const cost = [
    [9, 2, 7],
    [6, 4, 3],
    [5, 8, 1]
];

console.log(minimumAssignmentCost(cost)); // 9

```

### **Dry run**

Initially:

```
mask = 000
dp[000] = 0
```

Person 1 gets three possible choices:

| Assignment | New mask | Cost |
| ---------- | -------- | ---- |
| Task A     | 001      | 9    |
| Task B     | 010      | 2    |
| Task C     | 100      | 7    |

Now consider:

```
mask = 010
```

Person 1 has already received Task B.

Person 2 can choose:

- Task A: `2 + 6 = 8`, new mask `011`.
- Task C: `2 + 3 = 5`, new mask `110`.

Continue until all three tasks are assigned.

The final mask is:

```
111
```

Its minimum cost is:

```
9
```

### **Complexity**

Let n be the number of people and tasks.

- Number of masks: 2^n.
- For each mask, try n tasks.
- Time: O(n × 2ⁿ).
- Space: O(2ⁿ).

This is much better than checking all n! assignments for sufficiently large n, though it still grows exponentially.

## **Travelling Salesperson Problem (TSP)**

**Problem:** A salesperson must:

1. Start from a city.
2. Visit every other city exactly once.
3. Return to the starting city.
4. Minimize total travel cost.

Example cost matrix:

```
const graph = [
    [0, 10, 15, 20],
    [10, 0, 35, 25],
    [15, 35, 0, 30],
    [20, 25, 30, 0]
];
```

Each matrix entry represents the travel cost between two cities.

We start from city `0`.

### **DP state**

Define:

```
dp[mask][city]
```

as the minimum cost to:

- Start at city 0.
- Visit all cities represented by `mask`.
- Finish at `city`.

For example:

```
mask = 1011
city = 3
```

means cities 0, 1 and 3 have been visited, and the salesperson is currently at city 3.

### **Base case**

Initially, only city 0 is visited.

```
dp[0001][0] = 0
```

All other states start at infinity.

### **Transition**

Suppose we are currently at city `u`.

We want to travel to an unvisited city `v`.

dp[mask U {v}][v] = min( dp[mask U {v}][v], dp[mask][u]+ graph[u][v] )

After visiting all cities, return to city 0.

### **JavaScript solution**

```

function travellingSalesperson(graph) {
    const n = graph.length;
    const totalMasks = 1 << n;

    const dp = Array.from(
        { length: totalMasks },
        () => Array(n).fill(Infinity)
    );

    // Start at city 0.
    dp[1][0] = 0;

    for (let mask = 1; mask < totalMasks; mask++) {
        for (let u = 0; u < n; u++) {
            if ((mask & (1 << u)) === 0) continue;
            if (dp[mask][u] === Infinity) continue;

            for (let v = 0; v < n; v++) {
                // Skip cities already visited.
                if ((mask & (1 << v)) !== 0) continue;

                const newMask = mask | (1 << v);

                dp[newMask][v] = Math.min(
                    dp[newMask][v],
                    dp[mask][u] + graph[u][v]
                );
            }
        }
    }

    const fullMask = totalMasks - 1;
    let answer = Infinity;

    // Return to the starting city.
    for (let city = 1; city < n; city++) {
        answer = Math.min(
            answer,
            dp[fullMask][city] + graph[city][0]
        );
    }

    return answer;
}

const graph = [
    [0, 10, 15, 20],
    [10, 0, 35, 25],
    [15, 35, 0, 30],
    [20, 25, 30, 0]
];

console.log(travellingSalesperson(graph)); // 80

```

One optimal route:

```
City 0 → City 1 → City 3 → City 2 → City 0
```

Total cost:

```
10 + 25 + 30 + 15 = 80
```

### **Complexity**

- Time: O(n² × 2ⁿ).
- Space: O(n × 2ⁿ).

This solution is practical for relatively small n, not hundreds of cities.

## **Important Bitmask DP concepts**

\| Concept              | Meaning                               |\
\|----------------------|---------------------------------------|\
\| `1 << n`             | Creates a bit representing position n |\
\| `1 << n` total masks | Number of subsets for n items         |\
\| `mask & bit`         | Check whether an item is selected     |\
\| `mask | bit`         | Add an item                           |\
\| `mask ^ bit`         | Toggle an item                        |\
\| `countSetBits(mask)` | Count selected items                  |\
\| `fullMask`           | All items selected, `(1 << n) - 1`    |

### **Common interview questions and answers**

**Q1. Why do we use bitmasks instead of arrays or Sets?**

A bitmask stores the selected/unselected status of many items in a single integer. For small n, checking and updating membership is efficient.

**Q2. Why are there&#x20;**2^n**&#x20;masks?**

Each of the n items has two choices: selected or not selected.

Therefore:

2 * 2 * ... * 2 = 2^n 

**Q3. Is Bitmask DP suitable for large inputs?**

Usually not. Its state space grows exponentially. It is most useful when n is small, often around 15 to 20, depending on memory and transition costs.

**Q4. What is the difference between normal DP and Bitmask DP?**

Normal DP often tracks quantities such as an index, amount, or position. Bitmask DP additionally tracks which elements of a small set have already been selected or visited.

**Q5. Why does TSP need both a mask and a current city?**

The mask tells us which cities we have visited. The current city tells us where we are. Both are necessary to calculate the next travel cost.

# **Dynamic Programming, Part 14: State Machine DP and Space Optimization**

This lesson connects several DP concepts you've already learned.

We'll cover:

1. State Machine DP.
2. DP with multiple dimensions.
3. Space optimization.
4. How to identify the right DP pattern in interviews.

## **State Machine DP**

A state machine represents a problem using a set of possible states and transitions between them.

In DP, each state stores the best result achievable under a particular condition.

You've already used this idea in stock problems.

For example, in Stock with Cooldown, we had:

- `hold`: Holding a stock.
- `sold`: Sold a stock today.
- `rest`: Not holding a stock and resting.

Each state had different possible transitions.

Let's study another example.

### **Problem: Maximum Profit with Transaction Fee**

You are given stock prices and a transaction fee.

Rules:

- You can buy and sell multiple times.
- You can hold only one stock at a time.
- Every completed transaction charges a fee.
- Find the maximum profit.

Example:

```
const prices = [1, 3, 2, 8, 4, 9];
const fee = 2;
```

An optimal transaction:

- Buy at 1.
- Sell at 8.
- Profit = 8 - 1 - 2 = 5.

Another transaction:

- Buy at 4.
- Sell at 9.
- Profit = 9 - 4 - 2 = 3.

Total profit = `8`.

### **Define two states**

`hold` means the maximum profit when holding a stock.

`cash` means the maximum profit when not holding a stock.

Initially:

```
hold = -prices[0]
cash = 0
```

Why is `hold` negative?

Because buying a stock costs money.

### **State transitions**

To hold a stock today, either:

- Continue holding yesterday.
- Buy today using yesterday's cash.

newHold = max(hold, cash-price)

To have cash today, either:

- Continue without holding.
- Sell the stock today and pay the transaction fee.

newCash = max(cash, hold+price-fee)

### **JavaScript solution**

```

function maxProfitWithFee(prices, fee) {
    let hold = -prices[0];
    let cash = 0;

    for (let i = 1; i < prices.length; i++) {
        const price = prices[i];

        const newHold = Math.max(
            hold,
            cash - price
        );

        const newCash = Math.max(
            cash,
            hold + price - fee
        );

        hold = newHold;
        cash = newCash;
    }

    return cash;
}

console.log(
    maxProfitWithFee([1, 3, 2, 8, 4, 9], 2)
); // 8

```

### **Complexity**

- Time: O(n).
- Auxiliary space: O(1).

### **Interview questions and answers**

**Q1. Why do we use two states?**

Because the available actions depend on whether we currently hold a stock.

**Q2. Why do we calculate&#x20;**`newHold`**&#x20;and&#x20;**`newCash`**&#x20;separately?**

Both transitions must use the previous day's state values. Updating one state too early can affect the calculation of the other.

**Q3. Where should the transaction fee be deducted?**

Either when buying or when selling, provided you deduct it exactly once per completed transaction. This implementation deducts it when selling.

## **DP with Multiple Dimensions**

Some problems require more than one changing variable to describe a state.

For example:

- Current array index.
- Remaining capacity.
- Number of transactions completed.

In these cases, we use multidimensional DP.

You have already seen this in 0/1 Knapsack and LCS.

Let's study another example.

### **Problem: Maximum Profit with at Most K Stock Transactions**

You receive:

```
const prices = [3, 2, 6, 5, 0, 3];
const k = 2;
```

You can complete at most two transactions.

The maximum profit is:

```
Buy at 2, sell at 6 = 4
Buy at 0, sell at 3 = 3

Total = 7
```

### **Define the states**

Let:

```
dp[day][transactions][holding]
```

represent the maximum profit up to a particular day.

Here:

- `day` is the current day.
- `transactions` is the number of completed sells.
- `holding` is either 0 or 1.

For simplicity, we'll use a space-optimized version.

Define:

- `buy[t]`: Best profit after buying a stock when we have completed t transactions.
- `sell[t]`: Best profit after selling a stock, completing transaction t.

Initially:

```
buy[t] = -Infinity
sell[t] = 0
```

For every price:

buy[t] = max(buy[t], sell[t-1]-price)

sell[t] = max(sell[t], buy[t]+price)

The buying transition uses the profit after t-1 completed transactions. Selling completes transaction t.

### **JavaScript solution**

```

function maxProfitKTransactions(k, prices) {
    const n = prices.length;

    if (n === 0 || k === 0) return 0;

    // If k is large enough, transactions are effectively unlimited.
    if (k >= Math.floor(n / 2)) {
        let profit = 0;

        for (let i = 1; i < n; i++) {
            profit += Math.max(
                0,
                prices[i] - prices[i - 1]
            );
        }

        return profit;
    }

    const buy = Array(k + 1).fill(-Infinity);
    const sell = Array(k + 1).fill(0);

    for (const price of prices) {
        for (let t = 1; t <= k; t++) {
            buy[t] = Math.max(
                buy[t],
                sell[t - 1] - price
            );

            sell[t] = Math.max(
                sell[t],
                buy[t] + price
            );
        }
    }

    return sell[k];
}

console.log(
    maxProfitKTransactions(2, [3, 2, 6, 5, 0, 3])
); // 7

```

### **Complexity**

For n days and at most k transactions:

- Time: O(nk).
- Space: O(k).

The unlimited-transactions shortcut works because at most \\(\lfloor n/2 \rfloor\\) complete buy-sell pairs are possible.

## **Space Optimization in DP**

Many DP solutions use a large two-dimensional array. But sometimes, the current state only depends on one or two previous states.

If so, we don't need to keep the entire table.

Let's revisit LCS.

### **Original LCS approach**

You learned:

dp[i][j]

stores the LCS length for the first i characters of one string and first j characters of another.

The transition:

If characters match:

dp[i][j] = 1 + dp[i-1][j-1] 

Otherwise:

dp[i][j]= max(dp[i-1][j],dp[i][j-1])

The complete table uses:

- Time: O(mn).
- Space: O(mn).

But notice something.

To calculate the current row, we only need:

- Previous row.
- Current row's previous value.

We don't need every older row.

### **Optimized LCS solution**

```

function lcsOptimized(text1, text2) {
    const m = text1.length;
    const n = text2.length;

    let prev = Array(n + 1).fill(0);

    for (let i = 1; i <= m; i++) {
        const curr = Array(n + 1).fill(0);

        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                curr[j] = 1 + prev[j - 1];
            } else {
                curr[j] = Math.max(
                    prev[j],
                    curr[j - 1]
                );
            }
        }

        prev = curr;
    }

    return prev[n];
}

console.log(lcsOptimized("abcde", "ace")); // 3

```

### **Complexity comparison**

| Approach      | Time  | Space |
| ------------- | ----- | ----- |
| Full DP table | O(mn) | O(mn) |
| Two-row DP    | O(mn) | O(n)  |

The time complexity remains the same. We reduce memory usage.

## **One-dimensional DP optimization**

You have already seen this in 0/1 Knapsack.

Let's understand why the loop direction matters.

Suppose:

```
const weights = [2];
const values = [10];
const capacity = 4;
```

There is only one item. You are allowed to select it once.

### **Incorrect: Ascending capacity**

```
for (let w = 2; w <= capacity; w++) {
    dp[w] = Math.max(
        dp[w],
        dp[w - 2] + 10
    );
}
```

This produces:

```
dp[2] = 10
dp[3] = 10
dp[4] = 20
```

It incorrectly selects the same item twice.

### **Correct: Descending capacity**

```
for (let w = capacity; w >= 2; w--) {
    dp[w] = Math.max(
        dp[w],
        dp[w - 2] + 10
    );
}
```

Now:

```
dp[2] = 10
dp[3] = 10
dp[4] = 10
```

The item is used at most once.

### **Remember this rule**

| Problem            | Capacity iteration |
| ------------------ | ------------------ |
| 0/1 Knapsack       | Descending         |
| Unbounded Knapsack | Ascending          |

Why?

- Descending prevents the current item from being reused in the same iteration.
- Ascending allows the current item to contribute repeatedly.

## **How to recognize a DP problem in interviews**

Look for these signals:

| Signal                          | Possible DP pattern     |
| ------------------------------- | ----------------------- |
| Count the number of ways        | Counting DP             |
| Find minimum or maximum cost    | Optimization DP         |
| Select or skip items            | Knapsack / House Robber |
| Compare two strings             | LCS / Edit Distance     |
| Move through a grid             | Grid DP                 |
| Solve smaller ranges            | Interval DP             |
| Visit subsets of items          | Bitmask DP              |
| Parent depends on child results | Tree DP                 |
| Different conditions or modes   | State Machine DP        |
| Previous results repeat         | Memoization             |

## **Interview questions and answers**

**Q1. What is State Machine DP?**

It represents a problem using states such as holding, not holding, bought, sold, or completed a certain number of transactions. Each state has transitions to other states.

**Q2. When should you optimize DP space?**

When the current state depends only on a limited number of previous states, such as the previous row or previous two values.

**Q3. Does space optimization change time complexity?**

Usually not. It reduces memory usage while preserving the same transitions.

**Q4. Why does 0/1 Knapsack use descending iteration?**

To prevent the same item from being selected multiple times during one iteration.

**Q5. How do you design a multidimensional DP state?**

Identify every variable needed to describe the subproblem. For example, an index, remaining capacity, and transaction count may all be needed.


# **Bit Manipulation, Part 1: Binary Numbers and Bitwise Operators**

Bit Manipulation means working directly with the individual bits of a number.

Computers represent numbers internally using binary digits: `0` and `1`.

Bit manipulation is useful in:

- Coding interviews.
- Bitmask DP.
- Optimizing certain operations.
- Checking whether numbers are even or odd.
- Finding unique elements.
- Representing sets efficiently.
- Permission and flag systems.

Let's start from zero.

## **Decimal vs Binary**

You normally use the decimal number system.

Decimal uses 10 digits:

```
0 1 2 3 4 5 6 7 8 9
```

Binary uses only two digits:

```
0 1
```

Each binary position represents a power of 2.

Consider:

```
Binary:  1 0 1 1
Position 3 2 1 0
```

Calculate its decimal value:

(1 * 2^3)+(0 * 2^2)+(1 * 2^1)+(1 * 2^0)

=8+0+2+1=11 

Therefore:

```
Binary 1011 = Decimal 11
```

### **Common binary numbers**

| Decimal | Binary |
| ------- | ------ |
| 0       | 0000   |
| 1       | 0001   |
| 2       | 0010   |
| 3       | 0011   |
| 4       | 0100   |
| 5       | 0101   |
| 6       | 0110   |
| 7       | 0111   |
| 8       | 1000   |
| 9       | 1001   |
| 10      | 1010   |
| 15      | 1111   |

## **Convert Decimal to Binary**

To convert a decimal number into binary, repeatedly divide by 2 and record the remainders.

Example: Convert 13 to binary.

| Division | Quotient | Remainder |
| -------- | -------- | --------- |
| 13 ÷ 2   | 6        | 1         |
| 6 ÷ 2    | 3        | 0         |
| 3 ÷ 2    | 1        | 1         |
| 1 ÷ 2    | 0        | 1         |

Read the remainders from bottom to top:

```
13 = 1101
```

### **JavaScript conversion**

```
console.log((13).toString(2)); // "1101"
console.log((10).toString(2)); // "1010"
console.log((7).toString(2));  // "111"
```

Convert binary to decimal:

```
console.log(parseInt("1101", 2)); // 13
console.log(parseInt("1010", 2)); // 10
```

## **Bitwise Operators in JavaScript**

JavaScript provides several bitwise operators.

The main ones are:

| Operator | Name                         | Purpose                               |
| -------- | ---------------------------- | ------------------------------------- |
| `&`      | AND                          | Both bits must be 1                   |
| `\\|`    | OR                           | At least one bit must be 1            |
| `^`      | XOR                          | Bits must be different                |
| `~`      | NOT                          | Inverts bits                          |
| `<<`     | Left Shift                   | Shifts bits left                      |
| `>>`     | Sign-propagating right shift | Shifts bits right, preserving sign    |
| `>>>`    | Zero-fill right shift        | Shifts bits right, filling with zeros |

JavaScript converts ordinary Number operands to 32-bit integers for these operations. We'll discuss the implications later.

## **AND Operator (**`&`**)**

AND returns `1` only when both bits are `1`.

Truth table:

| A | B | A & B |
| - | - | ----- |
| 0 | 0 | 0     |
| 0 | 1 | 0     |
| 1 | 0 | 0     |
| 1 | 1 | 1     |

Example:

```
  5 = 0101
  3 = 0011
      ----
      0001
```

Therefore:

```
console.log(5 & 3); // 1
```

Why?

Only the rightmost bit is `1` in both numbers.

### **Common use: Check whether a number is odd or even**

The last binary bit tells us whether a number is odd or even.

```
Even numbers end in 0.
Odd numbers end in 1.
```

Therefore:

```
function isEven(n) {
    return (n & 1) === 0;
}

console.log(isEven(10)); // true
console.log(isEven(7));  // false
```

This works for ordinary 32-bit integer values.

## **OR Operator (**`|`**)**

OR returns `1` when at least one bit is `1`.

Truth table:

| A | B | A \| B |
| - | - | ------ |
| 0 | 0 | 0      |
| 0 | 1 | 1      |
| 1 | 0 | 1      |
| 1 | 1 | 1      |

Example:

```
  5 = 0101
  3 = 0011
      ----
      0111
```

Therefore:

```
console.log(5 | 3); // 7
```

### **Common use: Set a particular bit**

Suppose:

```
let num = 5; // 0101
```

We want to set bit position 1.

```
num = num | (1 << 1);

console.log(num); // 7
```

Explanation:

```
num       = 0101
1 << 1    = 0010
              OR
           ----
           0111
```

The bit at position 1 becomes `1`.

If it was already `1`, it stays `1`.

## **XOR Operator (**`^`**)**

XOR returns `1` when the two bits are different.

Truth table:

| A | B | A ^ B |
| - | - | ----- |
| 0 | 0 | 0     |
| 0 | 1 | 1     |
| 1 | 0 | 1     |
| 1 | 1 | 0     |

Example:

```
  5 = 0101
  3 = 0011
      ----
      0110
```

Therefore:

```
console.log(5 ^ 3); // 6
```

### **Important XOR properties**

These properties appear frequently in coding interviews.

**Property 1: A number XOR itself is zero.**

```
console.log(5 ^ 5); // 0
```

**Property 2: XOR with zero gives the same number.**

```
console.log(5 ^ 0); // 5
```

**Property 3: XOR is reversible.**

```
const a = 5;
const b = 3;

console.log((a ^ b) ^ b); // 5
```

Why?

(A XOR B) XOR B = A

The two occurrences of B cancel each other.

### **Common interview use: Find the unique element**

**Problem:** Every number appears twice except one. Find the number that appears once.

Example:

```
const arr = [2, 3, 5, 3, 2];
```

Answer: `5`.

XOR all elements:

```
2 ^ 3 ^ 5 ^ 3 ^ 2
```

Rearrange:

```
(2 ^ 2) ^ (3 ^ 3) ^ 5
```

Since equal numbers XOR to zero:

```
0 ^ 0 ^ 5 = 5
```

JavaScript solution:

```

function findUnique(arr) {
    let result = 0;

    for (const num of arr) {
        result ^= num;
    }

    return result;
}

console.log(findUnique([2, 3, 5, 3, 2])); // 5

```

Complexity:

- Time: O(n).
- Auxiliary space: O(1).

## **NOT Operator (**`~`**)**

NOT flips every bit.

```
0 becomes 1
1 becomes 0
```

Example:

```
console.log(~5); // -6
```

Why does it return `-6` instead of a positive number?

JavaScript uses signed 32-bit integer representation for this operation.

The mathematical identity is:

~n = -(n+1)

Therefore:

~5 =-(5+1) = -6

Remember this identity for interviews.

## **Left Shift (**`<<`**)**

Left shift moves bits to the left.

Example:

```
console.log(5 << 1); // 10
```

Binary representation:

```
5       = 0101
5 << 1  = 1010
```

For ordinary positive integers within the safe 32-bit range:

n << 1 = n * 2

Another example:

```
console.log(5 << 2); // 20
```

Because:

5 * 2^2 = 20

### **Important expression:&#x20;**`1 << n`

This creates a number with bit position n set.

```
console.log(1 << 0); // 1
console.log(1 << 1); // 2
console.log(1 << 2); // 4
console.log(1 << 3); // 8
console.log(1 << 4); // 16
```

You'll use this expression frequently in Bit Manipulation and Bitmask DP.

## **9. Right Shift (**`>>`**)**

Right shift moves bits to the right.

Example:

```
console.log(10 >> 1); // 5
```

Binary:

```
10      = 1010
10 >> 1 = 0101
```

For non-negative integers:

n >> 1 =  [n/2]

Another example:

```
console.log(20 >> 2); // 5
```

Because:

20/2^2=5

For negative numbers, `>>` preserves the sign bit. `>>>` instead fills with zeros, so the result is interpreted as unsigned.

## **10. Quick Reference**

| Expression | Result | Meaning                                      |
| ---------- | ------ | -------------------------------------------- |
| `5 & 3`    | 1      | AND                                          |
| `5 \\| 3`  | 7      | OR                                           |
| `5 ^ 3`    | 6      | XOR                                          |
| `~5`       | -6     | NOT                                          |
| `5 << 1`   | 10     | Multiply by 2                                |
| `10 >> 1`  | 5      | Divide by 2, floor for non-negative integers |
| `1 << 3`   | 8      | Set bit position 3                           |

## **Important JavaScript limitation**

Bitwise operators on JavaScript Number values use 32-bit integer conversion.

For example:

- Signed bitwise results are represented in the range -2^(31) to 2^(31)-1.
- Shift counts are effectively reduced modulo 32.
- `1 << 31` produces `-2147483648`.
- `1 << 32` produces `1`, not 2^(32).

For larger integer bit manipulation, JavaScript also provides `BigInt` bitwise operators.

## **Interview questions and answers**

**Q1. What is the result of&#x20;**`6 & 3`**?**

```
6 = 0110
3 = 0011
    ----
    0010
```

Answer: `2`.

**Q2. What is the result of&#x20;**`6 | 3`**?**

```
0110
0011
----
0111
```

Answer: `7`.

**Q3. What is the result of&#x20;**`6 ^ 3`**?**

```
0110
0011
----
0101
```

Answer: `5`.

**Q4. What is&#x20;**`1 << 4`**?**

Answer: `16`, because it sets bit position 4.

**Q5. Why does&#x20;**`~10`**&#x20;return&#x20;**`-11`**?**

Because:

~n = -(n+1)

So:

~10 = -11

**Q6. Why does XOR help find a unique element?**

Because duplicate values cancel each other when XORed. The remaining value is the unique number.

## **Bit Manipulation Part 2: Common Bit Tricks**

In this lesson, you’ll learn how to check, set, clear, and toggle individual bits. Then we’ll use these operations to solve common interview problems.

### **Check whether a bit is set**

Use AND (`&`) with a bitmask.

```
function isBitSet(n, i) {
    return (n & (1 << i)) !== 0;
}

console.log(isBitSet(10, 1)); // true
console.log(isBitSet(10, 2)); // false
```

Dry run:

```
n = 10       = 1010
1 << 1       = 0010

    1010
AND 0010
---------
    0010
```

The result is not zero, so bit position 1 is set.

Bit positions start at zero, from the right.

```
Binary:  1  0  1  0
Position:3  2  1  0
```

### **Set a bit**

Setting a bit means changing it to `1`, regardless of its current value.

Use OR (`|`).

```
function setBit(n, i) {
    return n | (1 << i);
}

console.log(setBit(8, 1)); // 10
```

Dry run:

```
8       = 1000
1 << 1  = 0010

    1000
 OR 0010
--------
    1010 = 10
```

### **Clear a bit**

Clearing a bit means changing it to `0`.

Use AND (`&`) with the inverted bitmask (`~`).

```
function clearBit(n, i) {
    return n & ~(1 << i);
}

console.log(clearBit(10, 1)); // 8
```

Dry run:

```
n          = 1010
1 << 1     = 0010
~(1 << 1)  = ...1101

    1010
 AND ...1101
-----------
    1000 = 8
```

### **Toggle a bit**

Toggling means:

- `0` becomes `1`.
- `1` becomes `0`.

Use XOR (`^`).

```
function toggleBit(n, i) {
    return n ^ (1 << i);
}

console.log(toggleBit(10, 1)); // 8
console.log(toggleBit(10, 0)); // 11
```

For `10`, binary `1010`:

- Toggle position 1: `1010` becomes `1000`.
- Toggle position 0: `1010` becomes `1011`.

### **Remove the rightmost set bit**

A set bit is a bit whose value is `1`.

Use:

```
n & (n - 1)
```

This removes the rightmost `1` bit.

Example:

```
n       = 12 = 1100
n - 1   = 11 = 1011

    1100
 AND 1011
---------
    1000 = 8
```

JavaScript:

```
console.log(12 & (12 - 1)); // 8
console.log(10 & (10 - 1)); // 8
```

This trick is useful for counting set bits.

### **Isolate the rightmost set bit**

Use:

```
n & -n
```

This keeps only the rightmost `1` bit.

Example:

```
n  = 12 = 1100
-n =     ...0100

    1100
 AND ...0100
-----------
    0100 = 4
```

JavaScript:

```
console.log(12 & -12); // 4
console.log(10 & -10); // 2
```

### **Check whether a number is a power of 2**

A positive power of 2 has exactly one set bit.

Examples:

```
1  = 0001
2  = 0010
4  = 0100
8  = 1000
16 = 10000
```

Use:

```
function isPowerOfTwo(n) {
    return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(8));  // true
console.log(isPowerOfTwo(16)); // true
console.log(isPowerOfTwo(12)); // false
console.log(isPowerOfTwo(0));  // false
```

Why does it work?

A number with exactly one set bit becomes zero when we remove its rightmost set bit.

```
8       = 1000
8 - 1   = 0111

    1000
 AND 0111
---------
    0000
```

The `n > 0` condition is important because zero also satisfies the bitwise expression, but zero is not a power of 2.

### **Count the number of set bits**

Example: `13` in binary is `1101`.

It contains three set bits.

**Method 1: Check every bit**

```
function countSetBits(n) {
    let count = 0;

    while (n > 0) {
        if ((n & 1) === 1) {
            count++;
        }

        n = n >> 1;
    }

    return count;
}

console.log(countSetBits(13)); // 3
```

Time complexity: O(log n), because we process each binary digit.

Space complexity: O(1).

**Method 2: Brian Kernighan's Algorithm**

This method removes one set bit during every iteration.

```
function countSetBits(n) {
    let count = 0;

    while (n > 0) {
        n = n & (n - 1);
        count++;
    }

    return count;
}

console.log(countSetBits(13)); // 3
```

Dry run:

```
13 = 1101
     1101 & 1100 = 1100

12 = 1100
     1100 & 1011 = 1000

8  = 1000
     1000 & 0111 = 0000
```

The loop runs three times. Therefore, the answer is `3`.

Time complexity: O(k), where k is the number of set bits. This is often faster than checking every bit when the number contains few set bits.

Space complexity: O(1).

### **Important JavaScript limitation**

JavaScript's normal Number bitwise operators work with signed 32-bit integers.

Keep these points in mind:

- The examples above assume non-negative integers within the signed 32-bit range.
- `1 << 31` produces `-2147483648`.
- `1 << 32` behaves like `1 << 0`, because the shift count is reduced modulo 32.
- For larger integer bit manipulation, use `BigInt` and BigInt bitwise operators. Do not mix BigInt and Number in the same bitwise operation.

### **Interview questions with answers**

**Q1. How do you check whether the third bit is set?**

```
(n & (1 << 3)) !== 0
```

**Q2. How do you turn on the second bit?**

```
n | (1 << 2)
```

**Q3. How do you turn off the second bit?**

```
n & ~(1 << 2)
```

**Q4. What does&#x20;**`n & (n - 1)`**&#x20;do?**

It removes the rightmost set bit.

**Q5. Why is&#x20;**`n & (n - 1)`**&#x20;useful for checking powers of 2?**

A positive power of 2 contains exactly one set bit. Removing it produces zero.

**Q6. Which is faster for counting set bits, checking every bit or Brian Kernighan's algorithm?**

Brian Kernighan's algorithm performs one iteration per set bit. It is more efficient when the number of set bits is small.

### **Quick revision**

\| Operation | Expression |\
\|---|---|\
\| Check bit | `n & (1 << i)` |\
\| Set bit | `n | (1 << i)` |\
\| Clear bit | `n & ~(1 << i)` |\
\| Toggle bit | `n ^ (1 << i)` |\
\| Remove rightmost set bit | `n & (n - 1)` |\
\| Isolate rightmost set bit | `n & -n` |\
\| Check power of 2 | `n > 0 && (n & (n - 1)) === 0` |\
\| Count set bits | Brian Kernighan's algorithm |

## **Bit Manipulation Part 3: Common Interview Problems**

Let's apply bit manipulation to problems frequently asked in coding interviews.

### **Find the number that appears once**

**Problem:**

An array contains numbers where every number appears twice, except one number. Find the number that appears once.

Example:

```
const arr = [4, 1, 2, 1, 2];
```

Expected output:

```
4
```

**Approach: XOR**

Remember these properties:

- `a ^ a = 0`
- `a ^ 0 = a`
- XOR is commutative and associative.

Therefore, duplicate numbers cancel each other.

```
function singleNumber(arr) {
    let result = 0;

    for (let num of arr) {
        result = result ^ num;
    }

    return result;
}

console.log(singleNumber([4, 1, 2, 1, 2])); // 4
```

Dry run:

```
0 ^ 4 = 4
4 ^ 1 = 5
5 ^ 2 = 7
7 ^ 1 = 6
6 ^ 2 = 4
```

Answer: 4

Complexity:

- Time: O(n)
- Auxiliary space: O(1)

This is a common Google-style DSA problem.

### **Find two numbers that appear once**

**Problem:**

Every number appears twice, except two numbers. Find those two unique numbers.

```
const arr = [2, 4, 7, 9, 2, 4];
```

Expected output: `7` and `9`.

**Step 1: XOR all numbers.**

Duplicates cancel.

```
2 ^ 4 ^ 7 ^ 9 ^ 2 ^ 4
= 7 ^ 9
= 14
```

The XOR result is `14`, which is binary `1110`.

**Step 2: Find the rightmost set bit.**

```
let xor = 14;
let rightmostSetBit = xor & -xor;

console.log(rightmostSetBit); // 2
```

Binary representation:

```
14 = 1110
 2 = 0010
```

This bit differs between the two unique numbers.

**Step 3: Divide numbers into two groups.**

- Group 1: Numbers with this bit set.
- Group 2: Numbers with this bit unset.

XOR each group separately.

```
function twoSingleNumbers(arr) {
    let xor = 0;

    for (let num of arr) {
        xor ^= num;
    }

    let bit = xor & -xor;

    let first = 0;
    let second = 0;

    for (let num of arr) {
        if ((num & bit) !== 0) {
            first ^= num;
        } else {
            second ^= num;
        }
    }

    return [first, second];
}

console.log(twoSingleNumbers([2, 4, 7, 9, 2, 4]));
// [7, 9]
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1)

The output order is not important.

### **Find the missing number using XOR**

**Problem:**

An array contains distinct numbers from `0` to `n`, with one number missing.

```
const arr = [3, 0, 1];
```

Expected output: `2`.

**Approach:**

XOR all numbers from `0` to `n`, then XOR all array elements.

Matching numbers cancel.

```
function missingNumber(arr) {
    let result = arr.length;

    for (let i = 0; i < arr.length; i++) {
        result ^= i;
        result ^= arr[i];
    }

    return result;
}

console.log(missingNumber([3, 0, 1])); // 2
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1)

This avoids the possibility of arithmetic sum overflow in languages with fixed-width integer types. JavaScript's Number arithmetic has different precision considerations.

### **Check whether a number is odd or even**

The last binary bit determines whether a number is odd or even.

- Even number: last bit is `0`.
- Odd number: last bit is `1`.

```
function isEven(n) {
    return (n & 1) === 0;
}

console.log(isEven(10)); // true
console.log(isEven(7));  // false
```

Time: O(1).

### **Swap two numbers using XOR**

XOR allows swapping two integer values without a temporary variable.

```
let a = 5;
let b = 9;

a = a ^ b;
b = a ^ b;
a = a ^ b;

console.log(a); // 9
console.log(b); // 5
```

Why does it work?

Let the original values be A and B.

```
a = A ^ B
b = (A ^ B) ^ B = A
a = (A ^ B) ^ A = B
```

Important: This is mainly an interview trick. In real JavaScript code, use a temporary variable or destructuring:

```
[a, b] = [b, a];
```

### **Find whether a number is a power of 4**

A power of 4 must satisfy two conditions:

1. It must be a positive power of 2.
2. Its single set bit must be at an even position, counting from position zero.

```
function isPowerOfFour(n) {
    return (
        n > 0 &&
        (n & (n - 1)) === 0 &&
        (n & 0x55555555) !== 0
    );
}

console.log(isPowerOfFour(16)); // true
console.log(isPowerOfFour(8));  // false
console.log(isPowerOfFour(64)); // true
```

Why `0x55555555`?

Its binary pattern has `1` at every even bit position:

```
0101 0101 0101 0101 ...
```

This mask helps verify that the single set bit is in an even position.

This implementation assumes a positive signed 32-bit integer.

### **Find the XOR of numbers from 1 to N**

A useful pattern:

```
function xorFromOneToN(n) {
    switch (n % 4) {
        case 0: return n;
        case 1: return 1;
        case 2: return n + 1;
        case 3: return 0;
    }
}

console.log(xorFromOneToN(5)); // 1
```

The pattern repeats every four numbers:

| N % 4 | XOR from 1 to N |
| ----- | --------------- |
| 0     | N               |
| 1     | 1               |
| 2     | N + 1           |
| 3     | 0               |

For example:

```
1 ^ 2 ^ 3 ^ 4 ^ 5
= 1
```

Time: O(1).

## **Interview questions with answers**

**Q1. Why does XOR help find a unique number?**

Because equal numbers cancel each other: `a ^ a = 0`. XOR with zero preserves the remaining number.

**Q2. How do you find two unique numbers in an array where all others appear twice?**

XOR all elements. Isolate one set bit in the XOR result. Divide the array based on that bit and XOR each group separately.

**Q3. What is the time complexity of finding a unique number using XOR?**

O(n) time and O(1) auxiliary space.

**Q4. Can XOR detect whether two numbers are different?**

Yes. `a ^ b` is zero when the values are equal, and nonzero when they differ.

**Q5. Is XOR swapping recommended in production code?**

No. Use a temporary variable or JavaScript destructuring. XOR swapping is mainly useful for understanding bitwise operations.

## **What you should remember**

| Problem            | Main technique           |
| ------------------ | ------------------------ |
| One unique number  | XOR all elements         |
| Two unique numbers | XOR + bit grouping       |
| Missing number     | XOR indices and values   |
| Odd/even           | `n & 1`                  |
| Swap values        | XOR properties           |
| Power of 4         | Power of 2 + bitmask     |
| XOR from 1 to N    | Pattern based on `n % 4` |

Note: These examples use JavaScript's 32-bit bitwise operations. For large integer inputs, use `BigInt` with suitable BigInt versions of the operations.

## **Bit Manipulation Part 4: Bitmasking and Subsets**

Bitmasking is an important technique in DSA. It uses individual bits to represent whether an item is selected, present, or enabled.

It is especially useful for:

- Generating all subsets.
- Tracking visited elements.
- Solving small-state problems.
- Dynamic programming with bitmasks.
- Representing permissions and feature flags.

### **What is a bitmask?**

A bitmask is a number whose binary digits represent the state of different items.

Suppose you have three elements:

```
const arr = ["A", "B", "C"];
```

We use three bits to represent whether each element is selected.

```
Bit position:  2  1  0
Element:       C  B  A
```

For example:

```
Mask: 101
```

This means:

- A is selected.
- B is not selected.
- C is selected.

Therefore, the subset is:

```
[A, C]
```

### **Generate all subsets using bitmasks**

For an array of length `n`, the total number of subsets is:

2^n 

Why?

Each element has two choices:

- Include it.
- Exclude it.

For three elements:

2^3 = 8

The eight subsets are:

| Mask | Binary | Subset      |
| ---- | ------ | ----------- |
| 0    | 000    | `[]`        |
| 1    | 001    | `[A]`       |
| 2    | 010    | `[B]`       |
| 3    | 011    | `[A, B]`    |
| 4    | 100    | `[C]`       |
| 5    | 101    | `[A, C]`    |
| 6    | 110    | `[B, C]`    |
| 7    | 111    | `[A, B, C]` |

**JavaScript implementation**

```
function generateSubsets(arr) {
    const n = arr.length;
    const total = 1 << n;

    const result = [];

    for (let mask = 0; mask < total; mask++) {
        const subset = [];

        for (let i = 0; i < n; i++) {
            if ((mask & (1 << i)) !== 0) {
                subset.push(arr[i]);
            }
        }

        result.push(subset);
    }

    return result;
}

console.log(generateSubsets(["A", "B", "C"]));
```

Output:

```
[
  [],
  ["A"],
  ["B"],
  ["A", "B"],
  ["C"],
  ["A", "C"],
  ["B", "C"],
  ["A", "B", "C"]
]
```

**Understand the inner condition:**

```
(mask & (1 << i)) !== 0
```

It checks whether element `i` is selected in the current subset.

For `mask = 5`:

```
5 = 101

i = 0: 101 & 001 = 001  Selected
i = 1: 101 & 010 = 000  Not selected
i = 2: 101 & 100 = 100  Selected
```

So the subset is `[A, C]`.

Complexity:

- Time: O(n × 2ⁿ), because we examine n elements for each of the 2ⁿ masks.
- Auxiliary space: O(n) for the current subset, excluding the output.
- Output space: O(n × 2ⁿ) in the worst case.

### **Check whether a subset exists with a given sum**

Problem:

Given an array, determine whether any subset has a sum equal to the target.

```
const arr = [2, 4, 6];
const target = 6;
```

The answer is `true`, because `[2, 4]` and `[6]` both have sum 6.

We can examine every subset using bitmasks.

```
function hasSubsetSum(arr, target) {
    const n = arr.length;
    const total = 1 << n;

    for (let mask = 0; mask < total; mask++) {
        let sum = 0;

        for (let i = 0; i < n; i++) {
            if ((mask & (1 << i)) !== 0) {
                sum += arr[i];
            }
        }

        if (sum === target) {
            return true;
        }
    }

    return false;
}

console.log(hasSubsetSum([2, 4, 6], 6)); // true
console.log(hasSubsetSum([2, 4, 6], 5)); // false
```

Complexity:

- Time: O(n × 2ⁿ).
- Auxiliary space: O(1).

This brute-force bitmask approach works well for small arrays.

For larger arrays, use the Dynamic Programming subset-sum approach we studied earlier.

### **Count the number of selected elements**

Use the bitwise trick:

```
mask & (mask - 1)
```

Each operation removes one set bit.

```
function countSelected(mask) {
    let count = 0;

    while (mask > 0) {
        mask = mask & (mask - 1);
        count++;
    }

    return count;
}

console.log(countSelected(13)); // 3
```

Why 3?

```
13 = 1101
       ↑ ↑↑
```

There are three set bits, meaning three selected elements.

Time complexity: O(k), where k is the number of set bits.

### **Generate subsets of a specific size**

Problem:

Generate only subsets containing exactly two elements.

```
function subsetsOfSizeK(arr, k) {
    const n = arr.length;
    const total = 1 << n;
    const result = [];

    for (let mask = 0; mask < total; mask++) {
        if (countSelected(mask) !== k) {
            continue;
        }

        const subset = [];

        for (let i = 0; i < n; i++) {
            if ((mask & (1 << i)) !== 0) {
                subset.push(arr[i]);
            }
        }

        result.push(subset);
    }

    return result;
}

function countSelected(mask) {
    let count = 0;

    while (mask > 0) {
        mask &= mask - 1;
        count++;
    }

    return count;
}

console.log(subsetsOfSizeK([1, 2, 3], 2));
```

Output:

```
[
  [1, 2],
  [1, 3],
  [2, 3]
]
```

### **Represent permissions using bitmasks**

Bitmasking also appears in real software applications.

Suppose an application has three permissions:

```
const READ = 1;    // 001
const WRITE = 2;   // 010
const DELETE = 4;  // 100
```

A user with READ and WRITE permissions has:

```
let permissions = READ | WRITE;
```

Binary:

```
001
OR 010
-----
011
```

Check permissions:

```
function hasPermission(permissions, permission) {
    return (permissions & permission) !== 0;
}

console.log(hasPermission(permissions, READ));   // true
console.log(hasPermission(permissions, WRITE));  // true
console.log(hasPermission(permissions, DELETE)); // false
```

Add a permission:

```
permissions |= DELETE;
```

Remove a permission:

```
permissions &= ~WRITE;
```

Toggle a permission:

```
permissions ^= READ;
```

This pattern is useful for feature flags, access permissions, and compact state representation.

### **Important bitmask formulas**

| Task                | Expression                     |
| ------------------- | ------------------------------ |
| Check bit i         | `mask & (1 << i)`              |
| Set bit i           | `mask \\| (1 << i)`            |
| Clear bit i         | `mask & ~(1 << i)`             |
| Toggle bit i        | `mask ^ (1 << i)`              |
| Count selected bits | `mask & (mask - 1)` repeatedly |
| Check empty mask    | `mask === 0`                   |
| All n bits set      | `(1 << n) - 1`                 |

For the last formula, if `n = 4`:

```
1 << 4 = 10000
10000 - 1 = 01111
```

The mask `1111` represents all four elements selected.

### **JavaScript limitation**

The expression `1 << n` uses signed 32-bit bitwise operations.

- It is suitable for small bitmask problems.
- Do not rely on it for large `n`.
- For larger masks, use `BigInt`, such as `1n << BigInt(n)`.
- BigInt and Number values cannot be mixed in bitwise operations.

### **Interview questions with answers**

**Q1. How many subsets does an array of length 5 have?**

2^5 = 32

**Q2. What does binary mask&#x20;**`1011`**&#x20;represent?**

It selects the elements at positions 0, 1, and 3.

**Q3. Why do we use&#x20;**`mask & (1 << i)`**?**

To check whether bit position `i` is set.

**Q4. What is the complexity of generating all subsets?**

O(n × 2ⁿ) time because we inspect n bits for each mask.

**Q5. When is bitmasking useful in interviews?**

When you need to represent a small collection of selected items, visited states, or combinations efficiently.

**Q6. Is bitmasking always better than a Set or array?**

No. Bitmasking is compact and fast for small, fixed collections. Sets and arrays are more flexible for larger or dynamic collections.

## **Bit Manipulation Part 5: Advanced Interview Problems**

Let's cover some problems that combine XOR, bit positions, and bitmasking.

### **Find the XOR of a range from L to R**

Problem:

Calculate:

L XOR (L+1) XOR ... XOR R

Example:

```
L = 3;
R = 6;
```

Expected result:

```
3 ^ 4 ^ 5 ^ 6 = 6
```

**Approach: Prefix XOR**

Define:

X(n) = 1 XOR 2 XOR ... XOR n

The pattern repeats every four numbers:

| n % 4 | X(n)  |
| ----- | ----- |
| 0     | n     |
| 1     | 1     |
| 2     | n + 1 |
| 3     | 0     |

Therefore:

X(L,R)=X(R) XOR X(L-1)

Why?

The numbers from 1 to L-1 cancel out when we XOR both prefix results.

JavaScript:

```
function xorFromOneToN(n) {
    switch (n % 4) {
        case 0: return n;
        case 1: return 1;
        case 2: return n + 1;
        case 3: return 0;
    }
}

function rangeXOR(L, R) {
    return xorFromOneToN(R) ^ xorFromOneToN(L - 1);
}

console.log(rangeXOR(3, 6)); // 6
console.log(rangeXOR(2, 5)); // 1
```

Complexity:

- Time: O(1)
- Space: O(1)

### **Find the XOR of all elements except the current element**

Problem:

Given an array, return an array where each position contains the XOR of all other elements.

Example:

```
[1, 2, 3, 4]
```

Expected output:

```
[5, 6, 7, 0]
```

Why?

```
Index 0: 2 ^ 3 ^ 4 = 5
Index 1: 1 ^ 3 ^ 4 = 6
Index 2: 1 ^ 2 ^ 4 = 7
Index 3: 1 ^ 2 ^ 3 = 0
```

**Approach: Total XOR**

Let `total` be the XOR of every element.

The XOR of all elements except `arr[i]` is:

result[i] = total XOR arr[i]

Because:

a XOR a=0

Code:

```
function xorExceptSelf(arr) {
    let total = 0;

    for (let num of arr) {
        total ^= num;
    }

    const result = [];

    for (let num of arr) {
        result.push(total ^ num);
    }

    return result;
}

console.log(xorExceptSelf([1, 2, 3, 4]));
// [5, 6, 7, 0]
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1), excluding the output array.
- Output space: O(n).

### **Find the missing and repeating number using XOR**

Problem:

An array contains numbers from 1 to n.

One number is missing, and another number appears twice.

```
const arr = [1, 2, 2, 4];
```

Expected result:

```
Missing = 3
Repeating = 2
```

**Approach: XOR partitioning**

Step 1. XOR all numbers from 1 to n and all array elements.

The duplicate `2` and missing `3` remain:

```
xor = 2 ^ 3 = 1
```

Step 2. Isolate a set bit.

```
let bit = xor & -xor;
```

Step 3. Divide both the array values and expected values into two groups based on this bit. XOR each group.

Step 4. The two resulting candidates are the missing and repeating numbers. Check which one occurs in the array.

Code:

```
function findMissingAndRepeating(arr) {
    const n = arr.length;
    let xor = 0;

    for (let i = 1; i <= n; i++) {
        xor ^= i;
    }

    for (let num of arr) {
        xor ^= num;
    }

    const bit = xor & -xor;

    let first = 0;
    let second = 0;

    for (let i = 1; i <= n; i++) {
        if ((i & bit) !== 0) {
            first ^= i;
        } else {
            second ^= i;
        }
    }

    for (let num of arr) {
        if ((num & bit) !== 0) {
            first ^= num;
        } else {
            second ^= num;
        }
    }

    const repeating = arr.includes(first) ? first : second;
    const missing = repeating === first ? second : first;

    return { missing, repeating };
}

console.log(findMissingAndRepeating([1, 2, 2, 4]));
// { missing: 3, repeating: 2 }
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1), excluding the returned object.

This solution assumes the input contains exactly one missing number and one duplicated number.

### **Find the maximum XOR of two numbers**

Problem:

Find the maximum XOR produced by any two elements.

```
const arr = [3, 10, 5, 25, 2, 8];
```

Expected result:

```
28
```

Because:

```
5  = 00101
25 = 11001

XOR 11100 = 28
```

A brute-force approach checks every pair.

```
function maximumXORBrute(arr) {
    let max = 0;

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            max = Math.max(max, arr[i] ^ arr[j]);
        }
    }

    return max;
}

console.log(maximumXORBrute([3, 10, 5, 25, 2, 8]));
// 28
```

Complexity:

- Time: O(n²)
- Space: O(1).

An advanced optimized solution uses a binary trie. It processes bits from most significant to least significant and greedily tries to choose the opposite bit to maximize XOR.

For non-negative 32-bit integers, here is an implementation:

```
class TrieNode {
    constructor() {
        this.children = [null, null];
    }
}

function maximumXOR(arr) {
    const root = new TrieNode();

    // Insert numbers into the binary trie.
    for (let num of arr) {
        let node = root;

        for (let i = 30; i >= 0; i--) {
            const bit = (num >>> i) & 1;

            if (!node.children[bit]) {
                node.children[bit] = new TrieNode();
            }

            node = node.children[bit];
        }
    }

    let answer = 0;

    // Find the best XOR partner for each number.
    for (let num of arr) {
        let node = root;
        let currentXOR = 0;

        for (let i = 30; i >= 0; i--) {
            const bit = (num >>> i) & 1;
            const opposite = 1 - bit;

            if (node.children[opposite]) {
                currentXOR |= (1 << i);
                node = node.children[opposite];
            } else {
                node = node.children[bit];
            }
        }

        answer = Math.max(answer, currentXOR);
    }

    return answer;
}

console.log(maximumXOR([3, 10, 5, 25, 2, 8]));
// 28
```

Complexity:

- Time: O(31n), effectively O(n) for 31-bit non-negative inputs.
- Space: O(31n), effectively O(n).

The code uses bits 30 through 0. It assumes all numbers are non-negative signed 32-bit integers.

### **Find the complement of a number**

Problem:

Flip every bit from the most significant set bit through the least significant bit.

Example:

```
5 = 101
```

Its complement is:

```
010 = 2
```

We need a mask containing the same number of `1` bits as the binary length of the number.

```
function findComplement(n) {
    if (n === 0) return 1;

    let mask = 0;
    let temp = n;

    while (temp > 0) {
        mask = (mask << 1) | 1;
        temp = temp >> 1;
    }

    return n ^ mask;
}

console.log(findComplement(5));  // 2
console.log(findComplement(10)); // 5
```

For `n = 5`:

```
Number:      101
Mask:        111
XOR:         010
Answer:        2
```

Complexity:

- Time: O(log n)
- Space: O(1).

### **Interview questions with answers**

Q1. What is the XOR of a number with itself?

Answer: Zero.

```
console.log(7 ^ 7); // 0
```

Q2. How do you calculate XOR from L to R in constant time?

Answer:

```
xorFromOneToN(R) ^ xorFromOneToN(L - 1)
```

Q3. How do you find the maximum XOR of two array elements efficiently?

Answer: Use a binary trie and greedily select the opposite bit at each position.

Q4. Why does XOR partitioning help find two unique numbers?

Answer: The XOR of the two unique numbers is nonzero. Any set bit in that result identifies a position where the two numbers differ. That bit separates them into different groups.

Q5. What is the difference between XOR and OR?

Answer:

- XOR returns `1` when the two bits differ.
- OR returns `1` when at least one bit is `1`.

Q6. What is the complexity of the binary trie maximum XOR solution?

Answer: O(31n) time and O(31n) space for 31-bit integers.

## **Bit Manipulation Part 6: Final Concepts and Interview Patterns**

### **Check whether a number is a power of 2**

We covered this earlier. Let's understand another way to recognize the pattern.

A positive power of 2 has exactly one set bit.

```
1  = 0001
2  = 0010
4  = 0100
8  = 1000
16 = 10000
```

Code:

```
function isPowerOfTwo(n) {
    return n > 0 && (n & (n - 1)) === 0;
}
```

Time: O(1). Space: O(1).

### **Find the position of the rightmost set bit**

Problem:

Given a positive integer, find the position of its rightmost set bit, counting positions from 1.

Example:

```
n = 12
Binary = 1100
```

The rightmost set bit is at position 3.

**Approach 1: Shift until the last bit is 1**

```
function rightmostSetBitPosition(n) {
    if (n === 0) return 0;

    let position = 1;

    while ((n & 1) === 0) {
        n = n >> 1;
        position++;
    }

    return position;
}

console.log(rightmostSetBitPosition(12)); // 3
console.log(rightmostSetBitPosition(10)); // 2
```

Time: O(log n). Space: O(1).

**Approach 2: Isolate the bit**

```
function rightmostSetBit(n) {
    return n & -n;
}

console.log(rightmostSetBit(12)); // 4
```

This returns the bit's value, not its position.

For example:

```
12 = 1100
          ↑
Position = 3
Bit value = 4
```

### **Check whether two numbers have opposite signs**

For signed 32-bit integers, the sign bit is the leftmost bit.

If two numbers have different signs, their XOR has its sign bit set.

```
function haveOppositeSigns(a, b) {
    return (a ^ b) < 0;
}

console.log(haveOppositeSigns(5, -3));  // true
console.log(haveOppositeSigns(-5, -3)); // false
console.log(haveOppositeSigns(5, 3));   // false
```

Time: O(1). Space: O(1).

This is a 32-bit bitwise trick. For general JavaScript Number values, use `Math.sign()` instead:

```
function haveOppositeSigns(a, b) {
    return Math.sign(a) !== Math.sign(b) &&
           a !== 0 && b !== 0;
}
```

### **Add two numbers without using&#x20;**`+`

This is a classic interview problem.

We use two operations:

- XOR calculates the sum without carrying.
- AND followed by left shift calculates the carry.

Consider:

```
5 = 0101
3 = 0011
```

First, XOR:

```
  0101
^ 0011
------
  0110 = 6
```

Then, calculate carry:

```
  0101
& 0011
------
  0001

Carry = 0001 << 1
      = 0010
```

Now add the intermediate result and carry again.

```
  0110
^ 0010
------
  0100

Carry = (0110 & 0010) << 1
      = 0100
```

Repeat:

```
  0100
^ 0100
------
  0000

Carry = (0100 & 0100) << 1
      = 1000
```

Repeat:

```
  0000
^ 1000
------
  1000

Carry = 0
```

Final answer: 8.

JavaScript implementation:

```
function addWithoutPlus(a, b) {
    while (b !== 0) {
        let carry = (a & b) << 1;

        a = a ^ b;
        b = carry;
    }

    return a;
}

console.log(addWithoutPlus(5, 3)); // 8
console.log(addWithoutPlus(7, 9)); // 16
```

Complexity: O(1) for fixed-width 32-bit integers, because at most a fixed number of bit positions are processed.

Important: This implementation uses JavaScript's signed 32-bit bitwise arithmetic. Its result is a signed 32-bit integer. It is not a general-purpose replacement for JavaScript's `+` operator.

### **Divide two integers using bit shifting**

Problem:

Divide two non-negative integers without using multiplication, division, or modulo.

Example:

```
dividend = 20
divisor = 3

Answer = 6
Remainder = 2
```

**Idea:**

Instead of subtracting 3 repeatedly, subtract the largest shifted multiple of 3 that fits.

```
3 << 2 = 12
20 - 12 = 8

3 << 1 = 6
8 - 6 = 2

3 << 0 = 3
2 < 3, stop
```

The quotient is:

```
4 + 2 = 6
```

Code:

```
function divideIntegers(dividend, divisor) {
    if (divisor === 0) {
        throw new Error("Division by zero");
    }

    if (dividend < 0 || divisor < 0) {
        throw new Error("Use non-negative integers");
    }

    let quotient = 0;
    let remainder = dividend;

    for (let i = 30; i >= 0; i--) {
        if ((divisor << i) <= remainder) {
            remainder -= divisor << i;
            quotient += 1 << i;
        }
    }

    return { quotient, remainder };
}

console.log(divideIntegers(20, 3));
// { quotient: 6, remainder: 2 }
```

Time: O(32), effectively O(1) for 32-bit integers. Space: O(1).

This version assumes non-negative signed 32-bit integer inputs and a positive divisor. It is an interview illustration, not a general division implementation.

### **Common interview patterns**

| Problem clue                          | Technique                |
| ------------------------------------- | ------------------------ |
| Every number appears twice except one | XOR                      |
| Two numbers appear once               | XOR + partition          |
| Check whether a bit is set            | AND                      |
| Turn on a bit                         | OR                       |
| Turn off a bit                        | AND + NOT                |
| Flip a bit                            | XOR                      |
| Count set bits                        | Brian Kernighan          |
| Check power of 2                      | `n & (n - 1)`            |
| Isolate rightmost set bit             | `n & -n`                 |
| Generate every subset                 | Bitmask                  |
| Find maximum pair XOR                 | Binary Trie              |
| Add without `+`                       | XOR + carry              |
| Divide using shifts                   | Left shift + subtraction |

### **Interview questions with answers**

**Q1. What does&#x20;**`n & -n`**&#x20;return?**

It isolates the rightmost set bit.

For example:

```
12 = 1100
12 & -12 = 0100 = 4
```

**Q2. How do you remove the rightmost set bit?**

```
n & (n - 1)
```

**Q3. How do XOR and AND help add two numbers?**

XOR calculates the sum without carry. AND identifies carry positions. Shift the carry left by one position and repeat until no carry remains.

**Q4. What is the difference between bit position and bit value?**

For `1100`:

- Rightmost set bit position, counting from 1: 3.
- Rightmost set bit value: 4.

**Q5. Why is bit manipulation useful?**

It represents multiple Boolean states compactly and supports efficient operations on individual bits.

## **Bit Manipulation: Interview Revision and Coding Problems**

Let's revise the topic through common interview problems. Each question includes its solution and explanation.

### **Part 1. Basic coding problems**

**Problem 1. Check whether a number is odd or even.**

```
function checkEvenOdd(n) {
    return (n & 1) === 0 ? "Even" : "Odd";
}

console.log(checkEvenOdd(12)); // Even
console.log(checkEvenOdd(7));  // Odd
```

Explanation:

- Last bit `0` means even.
- Last bit `1` means odd.

Complexity: O(1) time, O(1) space.

**Problem 2. Check whether the bit at position i is set.**

```
function checkBit(n, i) {
    return (n & (1 << i)) !== 0;
}

console.log(checkBit(10, 1)); // true
console.log(checkBit(10, 2)); // false
```

Explanation: Create a mask with one set bit at position `i`. AND checks whether the corresponding bit in `n` is set.

Complexity: O(1) time, O(1) space.

**Problem 3. Set, clear, and toggle a bit.**

```
function setBit(n, i) {
    return n | (1 << i);
}

function clearBit(n, i) {
    return n & ~(1 << i);
}

function toggleBit(n, i) {
    return n ^ (1 << i);
}

console.log(setBit(8, 1));    // 10
console.log(clearBit(10, 1)); // 8
console.log(toggleBit(10, 0));// 11
```

Explanation:

- OR turns the selected bit on.
- AND with an inverted mask turns it off.
- XOR flips it.

Complexity: O(1) time and space for each operation.

### **Part 2. Common interview problems**

**Problem 4. Find the unique element when all other elements appear twice.**

Input:

```
[5, 3, 5, 2, 3]
```

Output: `2`

Solution:

```
function singleNumber(arr) {
    let result = 0;

    for (let num of arr) {
        result ^= num;
    }

    return result;
}

console.log(singleNumber([5, 3, 5, 2, 3])); // 2
```

Explanation: Duplicate values cancel because `a ^ a = 0`.

Complexity: O(n) time, O(1) auxiliary space.

**Problem 5. Find two unique elements when all other elements appear twice.**

Input:

```
[1, 2, 1, 3, 2, 5]
```

Output: `3` and `5`.

Solution:

```
function twoUniqueNumbers(arr) {
    let xor = 0;

    for (let num of arr) {
        xor ^= num;
    }

    const bit = xor & -xor;

    let first = 0;
    let second = 0;

    for (let num of arr) {
        if ((num & bit) !== 0) {
            first ^= num;
        } else {
            second ^= num;
        }
    }

    return [first, second];
}

console.log(twoUniqueNumbers([1, 2, 1, 3, 2, 5]));
// [3, 5]
```

Explanation:

1. XOR all values. The result is `3 ^ 5`.
2. Find a bit where these two values differ.
3. Separate the array into two groups based on that bit.
4. XOR each group.

Complexity: O(n) time, O(1) auxiliary space.

**Problem 6. Check whether a number is a power of 2.**

```
function isPowerOfTwo(n) {
    return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(32)); // true
console.log(isPowerOfTwo(18)); // false
```

Explanation: A positive power of 2 contains exactly one set bit. `n & (n - 1)` removes that bit.

Complexity: O(1) time and space.

**Problem 7. Count set bits.**

Input: `13`

Binary: `1101`

Output: `3`

Solution:

```
function countSetBits(n) {
    let count = 0;

    while (n > 0) {
        n &= n - 1;
        count++;
    }

    return count;
}

console.log(countSetBits(13)); // 3
```

Explanation: Every iteration removes one set bit.

Complexity: O(k), where k is the number of set bits. O(1) space.

**Problem 8. Generate all subsets using bitmasks.**

Input:

```
[1, 2, 3]
```

Output:

```
[]
[1]
[2]
[1, 2]
[3]
[1, 3]
[2, 3]
[1, 2, 3]
```

Solution:

```
function generateSubsets(arr) {
    const n = arr.length;
    const total = 1 << n;
    const result = [];

    for (let mask = 0; mask < total; mask++) {
        const subset = [];

        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) {
                subset.push(arr[i]);
            }
        }

        result.push(subset);
    }

    return result;
}

console.log(generateSubsets([1, 2, 3]));
```

Explanation: Each bit represents whether an element is included.

Complexity: O(n × 2ⁿ) time, O(n) auxiliary space excluding output.

**Problem 9. Find the XOR of numbers from L to R.**

Input: `L = 3`, `R = 6`

Output: `2`

Correction to the earlier lesson: `3 ^ 4 ^ 5 ^ 6` equals `4`, not `6` or `2`.

Solution:

```
function xorFromOneToN(n) {
    switch (n % 4) {
        case 0: return n;
        case 1: return 1;
        case 2: return n + 1;
        case 3: return 0;
    }
}

function rangeXOR(L, R) {
    return xorFromOneToN(R) ^ xorFromOneToN(L - 1);
}

console.log(rangeXOR(3, 6)); // 4
```

Explanation: XOR of the prefix up to R with the prefix up to L-1 cancels all earlier numbers.

Complexity: O(1) time and space.

### **Part 3. Important theory questions**

**Q10. What is the difference between AND, OR, and XOR?**

| Operator | Result is 1 when        |
| -------- | ----------------------- |
| AND `&`  | Both bits are 1         |
| OR `\\|` | At least one bit is 1   |
| XOR `^`  | Both bits are different |

**Q11. What does&#x20;**`~n`**&#x20;return?**

For JavaScript's 32-bit bitwise representation:

```
console.log(~5); // -6
```

Formula:

~n = -(n+1)

**Q12. What is the difference between&#x20;**`>>`**&#x20;and&#x20;**`>>>`**?**

- `>>` preserves the sign bit.
- `>>>` fills the left side with zeros.

**Q13. What is the difference between&#x20;**`n & (n - 1)`**&#x20;and&#x20;**`n & -n`**?**

- `n & (n - 1)` removes the rightmost set bit.
- `n & -n` isolates the rightmost set bit.

**Q14. What is bitmasking?**

Bitmasking uses binary bits to represent multiple Boolean states in a single number.

**Q15. What is the maximum number of subsets for n elements?**

2^n

**Q16. What is Brian Kernighan's algorithm?**

It counts set bits by repeatedly applying:

```
n = n & (n - 1);
```

Each iteration removes one set bit.

## **Final Bit Manipulation revision sheet**

| Concept                   | Remember                       |
| ------------------------- | ------------------------------ |
| AND                       | `&`                            |
| OR                        | `\\|`                          |
| XOR                       | `^`                            |
| NOT                       | `~`                            |
| Left shift                | `<<`                           |
| Right shift               | `>>`                           |
| Zero-fill right shift     | `>>>`                          |
| Check bit                 | `n & (1 << i)`                 |
| Set bit                   | `n \\| (1 << i)`               |
| Clear bit                 | `n & ~(1 << i)`                |
| Toggle bit                | `n ^ (1 << i)`                 |
| Remove rightmost set bit  | `n & (n - 1)`                  |
| Isolate rightmost set bit | `n & -n`                       |
| Power of 2                | `n > 0 && (n & (n - 1)) === 0` |
| Count set bits            | Brian Kernighan                |
| Unique element            | XOR                            |
| Generate subsets          | Bitmask                        |
| Maximum pair XOR          | Binary Trie                    |

Important JavaScript reminder: These Number bitwise operations use signed 32-bit integers. For larger integer bitmasks, use BigInt and BigInt-compatible operations.
