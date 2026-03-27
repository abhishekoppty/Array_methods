//JavaScript Array length - tells array length

let inventory = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
console.log("Array length:" , inventory.length); 

//JavaScript Array toString() Method - converts value to string

let inventory1 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
let inventory1String = inventory1.toString();
console.log("Array tostring():" , inventory1String);

//JavaScript Array join() Method: using " - " symbol comines the array

let inventory2 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
let result = inventory2.join(" - ");
console.log("Array join() method:" , result);

//JavaScript Array delete Operator: delete 1 or more index in an array

let inventory3 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
delete inventory3[1];
console.log("Array delete method:" , inventory3);

// JavaScript Array concat() Method: combines 2 or more arrays

let inventory4 = [" apple ", ["orange", "peach"], "banana"];
let moreFruits = ["kiwi", "mango"];
let combined = inventory4.concat(moreFruits);
console.log("Array concat():" , combined);


//JavaScript Array flat() Method: creates a new array with all sub-array elements
let inventory5 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
let flatInventory = inventory5.flat();
console.log("Array flat() method:" , flatInventory);

//JavaScript Array.push() Method: adds one or more elements to the end of an array

let inventory6 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
inventory6.push("papaya");
console.log("Push() method:" , inventory6);

//JavaScript Array.unshift() Method: adds one or more elements to the starting of an array
let inventory7 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
inventory7.unshift("avacado");
console.log("Unshift() method:" , inventory7);

//JavaScript Array.pop() Method: removes the last element from an array
let inventory8 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
let removed = inventory8.pop();
console.log("pop() method:" , inventory8);
console.log("pop() method:" , removed);

//JavaScript Array.shift() Method: removes the first element from an array
let inventory9 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
let removed1 = inventory9.shift();
console.log("shift() method:" , inventory9);
console.log("shift() method:" , removed1);

//JavaScript Array some() method: returns true if at least one element in an array passes a given test, otherwise false
let inventory10 = [" apple ", ["orange", "peach"], "banana", "kiwi", "mango"];
let hasBanana = inventory6.some(item => item === "banana");
console.log("some() method:" , hasBanana);

//JavaScript Array map() method: creates a new array by applying a function to each element of the original array.
let inventory11 = ["  apple  ", ["orange", "peach"], "banana", "kiwi", "mango"];

let newArray = inventory11.map(function(item) {
    return typeof item === "string" ? item.trim() : item;
});

console.log("map() method:" , newArray);

//JavaScript Array filter() method: creates a new array containing only the elements that pass a test implemented by a provided function

let inventory12 = ["  apple  ", ["orange", "peach"], "banana", "kiwi", "mango"];
let filteredArray = inventory12.filter(function(item) {
    return typeof item === "string";
});

console.log("filter() method:", filteredArray);

//JavaScript Array reduce() Method:
let inventory13 = ["apple", ["orange", "peach"], "banana", "kiwi", "mango"];

let totalChars = inventory13.reduce(function(acc, item) {
    if (typeof item === "string") {
        return acc + item.length;
    } else {
        return acc;
    }
}, 0);

console.log("reduce:" , totalChars); 

//JavaScript Array reverse() method

let inventory14 = ["  apple  ", ["orange", "peach"], "banana", "kiwi", "mango"];
let reversedInventory = inventory14.reverse();

console.log("Reversed array:", reversedInventory);

//JavaScript Array values() method
let inventory15 = ["apple", ["orange", "peach"], "banana", "kiwi", "mango"];
let iterator = inventory15.values();
for (let value of iterator) {
    console.log(value);
}









