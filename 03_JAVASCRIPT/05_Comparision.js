//Comparisions in javascript is also same as in the other language but :

// == -> Here it is Loose Equality. It can convert the datatypes into a comparable form.
// === ->Here it is strict equality. Do not allow to convert the datatypes.

// comparision with null :
console.log(null == 0)    // false
console.log(null > 0)    // false
console.log(null >= 0)  // true
console.log(null == undefined) //true

// String with numbers:
console.log("2" == 2) // true 
console.log("2" > 2)  // false
console.log("a" == 2) // false
console.log(true == 1) // true
console.log(true == 2) // false
console.log(undefined == 0) // false

// Here the loose equality operator convert in the different ways. For example in == null in not converted to 0 but in other comparision like >, < ,etc are converted to 0.
