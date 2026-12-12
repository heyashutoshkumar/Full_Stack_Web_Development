// Typeof Date is the object . It is the object which provide the Methods for date.

let myDate = new Date()
console.log(myDate) // Not readable Form
// Other readable form 

console.log(myDate.toLocaleString())  // 10/12/2026, 12:02:34 am
console.log(myDate.toDateString())   //  Thu Dec 10 2026
console.log(myDate.toString())      // Thu Dec 10 2026 00:04:39 GMT+0530 (India Standard Time)

// New Date Input 
let todayDate = new Date (2026,11,10)
console.log(todayDate.toLocaleDateString())

// Another way time included
let todayDate1 = new Date(2026,11,10,12,10)
console.log(todayDate1.toLocaleString())

// String Format 
let todayDate2 = new Date("2026-12-10")
console.log(todayDate.toLocaleDateString())

let todaydate3 = new Date ("12-10-2026")
console.log(todaydate3.toDateString())

// Get the Current Time 
let currentDate = Date.now()
console.log(currentDate)
console.log(Math.floor(currentDate/1000))

// Particular Date in time

console.log(Math.floor(todayDate.getTime()/1000))

// Getting Particular part of the date 

console.log(myDate.getMonth()+1)
console.log(myDate.getDate())
