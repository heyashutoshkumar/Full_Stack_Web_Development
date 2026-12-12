// String : Immutuable
// String : Here , We are going to study the the string declration and It's function.

const string1 = "Ashutosh Kumar"  // String Literals , Primitive 
const string2 = new String ("Ashutosh")  // Created an String object , Non-Primitive 
let age = 20;
// console.log(typeof string1)
// console.log(typeof string2)
// console.log(string1 === string2) // False Because String1 string and String2 is object.

console.log("My name is " + string1 + " . My age is "+age);
// Better To use another way so that we can change the value of variable
console.log(`My name is ${string2} and my age is ${age}`)

// String Functions : Importantly When we use the string function then the original string donot change because it is primitive type it returns a copy .
// 1. String Length :
console.log(string1.length)
// 2. Upper and Lowercase :
console.log(string1.toUpperCase())
// 3. Removing Extra spaces : .trim() , .trimStart() , .trimEnd()
const tempString1 = "     Ashutosh     ";
console.log(tempString1.trim())

// Searching In String : includes("") , .indexOf("") , .startsWith("") , .endsWith("")
console.log(string1.includes("h")) //True

// Extracting a part of String :  slice() , subSrting()  .. In slice we can give negative index but in Substring we cannot.

console.log(string1.slice(0,3));
console.log(string1.substring(0,3));

// Replacement in the string : replace("","")
console.log(string1.replace("Ashutosh" , "Ambar"))

// Splitting the String : split("")  --> It returns the result in form of the array.
console.log(string1.split(" "))

// Immutuable String :
let tempString2 = "Ashu"
tempString2.toLocaleLowerCase()
console.log(tempString2)  // It will remain the original format.
tempString2=tempString2.toLocaleLowerCase()
console.log(tempString2)





