// Object : It is a collection of the properties stored in the form of key and value form.
// Key : Property name , Value : Property value.
let exampleObject = {
    name:"Ashutosh",
    Mobile:7078
}
console.log(exampleObject)
console.log(typeof exampleObject)

// There are two ways to create Create a Object :
let  sym = Symbol("Key") 
//Non singleton Object.
let jsUser = {
    name:"Ashutosh",
    [sym]:"Keys",
    phone:707107,
    email:"ashutosh@gmail.com",
    isLogined:true

}
// Singleton Object. Created with the help of constructor.
let jsUser2 = new Object();
jsUser2.name = "Ambar"
jsUser2.phone = 123
jsUser2.email = "ambar@gmail.com"
jsUser2.isLogined = true

console.log(jsUser2)

// Accesing the key of the object : Two ways
// 1. Dot operator and 2. [] this form 

console.log(jsUser.name)
console.log(jsUser["name"]) 

// Note : Mainly we use . for accessing but in some cases we need to use bracket like 1. Accessing the symbol 2. Key with spaces and special symbols 3. when the key is stored in the other variable.
// EX of key in variable :
let names = "name"
console.log(jsUser[names])
// console.log(jsUser.names)  // Undefined

// Symbol as a key , We have to use the [] for using symbol as a key and also same for accessing 
console.log(jsUser[sym])

// Function in the object is module:
jsUser.greet=function(){
    console.log("Hello World")   // Adding the Function in the object 
}

console.log(jsUser.greet())

// Using THIS : It help to accessa all the keys of the object 
jsUser.intro=function(){
    console.log(`Welcome back ${this.name}`)   // Adding the Function in the object 
}
console.log(jsUser.intro())

// Freez method : it helps that the further value will not change
Object.freeze(jsUser)
jsUser.name="Ashu"
console.log(jsUser) 
