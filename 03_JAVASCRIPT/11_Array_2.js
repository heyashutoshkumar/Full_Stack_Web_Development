// Adding two Array or More Array"
let marvel_heros = ["Spiderman" , "Thor"]
let dc_heors = ["Batman","Superman"]

// Adding By push : It will treat it as a single entity :
// marvel_heros.push(dc_heors)
// console.log(marvel_heros)    // [ 'Spiderman', 'Thor', [ 'Batman', 'Superman' ] ]  Not Desired Addition

// Using Concat Method 
let all_heros = marvel_heros.concat(dc_heors)   // Return A new array withtout modifying original.
console.log(all_heros)    

// Using spread Method

let all_heros2 = [...marvel_heros , ...dc_heors]
console.log(all_heros2)
console.log(typeof all_heros2) 


// Flat Method used to recude the depth of the array. Mainly used when there is multiple array inside a arrya.
let mutliArray = [1,2,3,[4,5],6,[7,[8,[9]]]]  
console.log(mutliArray.flat(Infinity)) // Here we can give the depth upto which we want tp reduce array inside the aaray.

// Array.isArray()
console.log(Array.isArray("Ashutosh"))
console.log(Array.isArray([]))

// Array.from()
console.log(Array.from("Ashutosh"))
console.log(Array.from({name:"Ashutosh"}))   // It will empty Array because not specified we want array of key or value

// Array.of()

let var1 = 10
let var2 = 20 
console.log(Array.of(var1,var2))
