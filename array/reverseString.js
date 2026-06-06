console.log("hello world reversed")
let str ="hello world"
let chararray = str.split(" ")
console.log(chararray[1])
let reversed = chararray.reverse()
console.log(reversed.join())

const arr = ["mango","orange","chocolaate","banana","grape"]
let [item1,item2,...rest] = arr //destructive array
console.log(rest)
// let string = rest.split(',').join('');
// console.log(string)

let copy = [...arr]
console.log(copy.indexOf("orange",0))
