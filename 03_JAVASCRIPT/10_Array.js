// Array(Object) is used to store the The different types of values . In array we can add element.

let myArr = [0,1,2,3,4,5]
let newArr = new Array(0,1,2,3,4,5)
console.log(typeof myArr)
console.log(typeof newArr)

// Adding New element 
myArr.push(10)
console.log(myArr)

// Removing the element 
myArr.pop()
console.log(myArr)

// Adding element in the front 
myArr.unshift(10)
console.log(myArr)

// Removing element from the front
myArr.shift()
console.log(myArr)

// Checking Whether Present or not 
console.log(myArr.includes(0))

// Checking finding the index of the element
console.log(myArr.indexOf(5))


// Important Slice and Splice 
// Slice do not change original array and also last index is not included 
console.log(myArr.slice(1,4))
console.log("Original array after slice :",myArr)

// Splice changes the original and last index is included.

console.log(myArr.splice(1,4))
console.log("Original array after splice :",myArr)