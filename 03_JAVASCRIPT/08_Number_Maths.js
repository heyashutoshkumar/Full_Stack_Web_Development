let score = 10.4115
let age = new Number(20)  // Number Object 

console.log(typeof score)
console.log(typeof age)


// Methods for the numbers :
// Fixed Number of decimal Points:
console.log(score.toFixed(2))    // Very Important !! It returns the string not a number.

// toPrecision() used to precise the number according to the given number.
console.log(score.toPrecision(3))

// Apply commas in the number. 
let price = 1000000;
console.log(price.toLocaleString("en-IN"))  

// Convert the value in the intger:
console.log(parseInt("100.76"))  // 100
console.log(parseInt(100.76))   // 100

// Convert the value to the Float
console.log(parseFloat("100.54")) // 100.54
console.log(parseFloat(100.54))   // 100.54

// Convert to string :
console.log(score.toString())
console.log(score.toString().length)

// Checking Whether int or float :
console.log(Number.isInteger(100))
console.log(Number.isInteger("100"))
console.log(Number.isNaN(NaN))


// =========================================================== MATHS OBJECT ==========================================================
// MATH : It is a JavaScript Built-in Object . Which provide various methods.

// Methods : abs , sqrt , min , max , pow , PI , round , ceil , floor, truc , random* , etc.

// abs:
console.log(Math.abs(-11.1)) // Provide the magnitude of the number without sign.
console.log(Math.abs(11.1))

// round :
console.log(Math.round(4.5))  // Round to the nearest Integer.

// Floor 
console.log(Math.floor(4.99)) 

//Ceil :
console.log(Math.ceil(4.11))

// truc :
console.log(Math.trunc(222.11213))

// Rndom used to generate the random number from 0 to 1
console.log(Math.random())
console.log(Math.floor(Math.random()*10)+1)  // Generate Between the 0 and 10  

// IMPORTANT VALUE : RANDOM VALUE BETWEEN RANGE:
let min = 10;
let max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min)

// Max and Min value
console.log(Math.min(1,2,3,4))
console.log(Math.max(1,2,3,4,5,6))