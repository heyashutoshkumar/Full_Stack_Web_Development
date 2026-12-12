// Conversion To Nummber

let score1 = "33"
let score2 = "33a"
let score3 = null
let score4 
let convertedScore1 = Number(score1)
let convertedScore2 = Number(score2)
let convertedScore3 = Number(score3)
let convertedScore4 

console.log("Converted Values :")
console.log(convertedScore1)
console.log(convertedScore2)
console.log(convertedScore3)
console.log(convertedScore4)
console.log("\nConverted Values Datatype :")
console.log( typeof convertedScore1)
console.log( typeof convertedScore2)
console.log( typeof convertedScore3)
console.log( typeof convertedScore4)

//Note: 
// string of numbers => Number
// String of characte => NaN
// Null => 0/number
// Undefind => Undefined

//-----------------------------------------------------------------------------------------------------------------------

// Conversion in Boolean

let isLogged1 = true
let isLogged2 = false
let isLogged3 = 222
let isLogged4 = ""
let isLogged5 = null
let boolisLogged1 = Boolean(true)
let boolisLogged2 = Boolean(false)
let boolisLogged3 = Boolean("222")
let boolisLogged4 = Boolean("")
let boolisLogged5 = Boolean(null)

console.log("Converted Values :")
console.log(boolisLogged1)
console.log(boolisLogged2)
console.log(boolisLogged3)
console.log(boolisLogged4)
console.log(boolisLogged5)
console.log((Boolean(undefined)))
console.log("\nConverted Values Datatype :")
console.log( typeof boolisLogged1)
console.log( typeof boolisLogged2)
console.log( typeof boolisLogged3)
console.log( typeof boolisLogged4)
console.log( typeof boolisLogged4)
console.log(typeof (Boolean(undefined)))

// Note : 
// string => true
// "" => false
// null => false
// undefined => false

//----------------------------------------------------------------------------------------------------------------------
// Conversion To String :
let age = 18
let newAge = String(age)
console.log()

