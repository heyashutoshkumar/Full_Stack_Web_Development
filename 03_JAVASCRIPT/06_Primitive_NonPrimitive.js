//There are Two types of data types:

// 1. Primitive DataType (7 Types ):
// String , Number , Boolean , null , undefined , bigint , symbol

let Name = "Ashu"
const age = 18
const isMale =true
let interest = null
let address
let balance = 11223n


console.log( typeof balance)

// Non Primitive (Reference) :
// Function , Object , Array

let myObj = {
    name : "Ashutosh" ,
    age : 18
}

let myFunc = function greet(){
    console.log("Ram Ram")
}
let fav = ["Cricket" , "Badmintion"]

console.log(myFunc)   //[Function: greet]


console.log(typeof myFunc)
console.log(typeof fav)

// In primitive Values are copied not address.
let Num1=10
let Num2 = Num1
Num2= 20 
console.table([Num1, Num2])

// In Non primitive the address is used :
let obj = {
    name : "Ashu"
}
let Obj2 =obj
Obj2.name="Ashutosh"
console.log(obj)


// Note : Non-Primitive data types are object type . Where function are object function.

//  Heap : In Heap Non primitive data structures are stored in which references are passed , changing the value at one place will change everywhere.
//  Stack : In Stack Primitive data structures are stored and copy is passed rahter than the reference.


