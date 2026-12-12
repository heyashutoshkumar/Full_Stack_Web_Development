const obj1 ={
    "1":"a",
    "2":"b"
}
const obj2 ={
    "3":"a",
    "4":"b"
}
// const obj3 = {obj1 , obj2} // this format Give the nested object format. { obj1: { '1': 'a', '2': 'b' }, obj2: { '1': 'a', '2': 'b' } }

// Assign Method for adding two or more object together.

 const obj3 = Object.assign({}, obj1 , obj2) // --> It is Good practice to use {} because When not used then the updation of the other object also take in first paramter object.
// const obj3 = Object.assign( obj1 , obj2)   --> Here the Result is stored in the obje3 variable as well as in obj1 also .

console.log(obj3)
console.log(obj1)

// Spread Method :
console.log({...obj1 , ...obj2})

const user = [
    {"name" : "Ashutosh", id : 1},
    {"name" : "Ambar" , id:2}
]
console.log(user[0])
console.log(user[0].name)

// Some Methods of the Object :

// 1. Array Of the Keys :
console.log(Object.keys(obj3))

// 2. Array of the Values
console.log(Object.values(obj3))

// 3. Array of the key- value:
console.log(Object.entries(obj3))


// Checking Whether the property exist or not.
console.log(user[0].hasOwnProperty("id"))

