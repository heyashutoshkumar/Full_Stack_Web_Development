
let checkIn = new Date(2026,11,9,13,0)
let currentDate = new Date()
console.log("Current Year :", currentDate.getFullYear())
console.log(currentDate.getDay())
console.log("Current Hour and Time :", currentDate.getHours(),":",currentDate.getMinutes())
console.log("Current Month :", currentDate.getMonth()+1)
let christmas = new Date("12-25-2026")
console.log(christmas.toLocaleDateString())