"use strict"; //for using newer version
// alert("hello") // we are using nodejs , not browser

let name = "shivam"; // string Data Type
let age = 19; // number Data Type(fast, supports decimals, limited precision)2^53 - 1
let bool = true; // boolean Data Type

// 2 ways to use bigInt data type
let bigNum = BigInt("73572364244778484");
let bigNum2 = 3563453754875634586n;

//null data type
let userRegisterd = null;

// undefined (when not initialize/define a value)
let userRegisterdNew;

//symbol
const sym1 = Symbol();
const sym2 = Symbol();

console.log(sym1 === sym2); // false
//Every Symbol() call creates a brand-new unique value.

//Symbol avoids collision

const id = Symbol("id");

const obj = {
  id: 1,
  [id]: 2,
};

console.log(obj.id); // 1
console.log(obj[id]); // 2

// example2 on symbol
const userId = Symbol("id");

const user = {
  name: "Alice",
  [userId]: 12345,
};

console.log(user.name); // Alice
console.log(user[userId]); // 12345
//✔ No naming collisions

//✔ Hidden from normal loops
for (let key in user) {
  console.log(key);
}
// Output: name (symbol is ignored)

console.log(Object.keys(user)); // ["name"]

// to check Data Type use typeOf
console.log(typeof name);
console.table({
  one: typeof undefined,
  two: typeof null,
  three: typeof bigNum,
});

// type of undefined is unedfined and type of null is object
