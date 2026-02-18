# Flex Calc
That combines three concepts: 
+ Rest Parameters, 
+ Array Methods, and 
+ Conditional Logic

## How and Why This Works
1. The **Rest Parameter** (...numbers)

In the function definition, **...numbers** tells JavaScript: "Take every argument after the first one and bundle them into an array called numbers."

**Why**: Without this, you would have to define num1, num2, num3, etc. manually. 

The rest parameter makes your function "infinite"—it can handle 2 numbers or 2,000 numbers without changing a single line of code.

2. Handling the **"Default 0"** Requirement

The instructions ask to assume 0 if fewer than two numbers are provided.

**How**: We use the Nullish Coalescing operator (??). 

It checks if numbers[0] exists; if it doesn't, it defaults to 0.

**Why**: Even if the user calls flexCalc('+') with no numbers, the code won't crash. It will simply see 0 + 0 and return 0.

3. The Power of .reduce()

This is the "cumulative" engine of the function.

**How**: **.reduce()** takes an array and "boils it down" to a single value. 

It takes a callback function with two main parts: the accumulator (the running total) and the current value (the next number in line).

**Why**: It perfectly mimics a calculator. If you have [10, 5, 2] with a - operator:

It starts with 10.

It subtracts 5 (Total: 5).

It subtracts 2 (Total: 3).

It returns 3.

### Note
A Critical "Dev-to-Dev" Note
While this code follows your requirements perfectly, there is a mathematical "quirk" to watch out for: Multiplication by zero.

If you run flexCalc('*', 5), the requirement to "default to 0" means the function performs 5 * 0, which equals 0. In a real application, you might want the default for multiplication or division to be 1 (the identity property), but for this learning exercise, sticking to 0 demonstrates you can control the data flow!

### Assignment
Create a flexCalc function that:
1. Accepts an operator string ('+', '-', '*', '/') as its first parameter.
2. Uses rest to accept any number of numeric arguments.
3. Uses defaults to assume 0 for missing numbers (if fewer than two are provided).

Returns the cumulative result.
