Number(); // use this to convert in number or use +before variable but not recommended
String(); // use this to convert in String
Boolean(); // use this to convert in boolean(true/false)

let num = "33abc";
console.log(Number(num));
console.log(typeof Number(num));

// similarly do this with all data type

//modulo operator % for remainder
let x = 10 % 3;
console.log(x); // remainder 1

// prefix and post fix operator
let num2 = 100;
let store = ++num2; // in prefix first increment/decre then assign value
let store2 = num2++; // first assign value then incre/decre.
let store3 = num2--;
console.table({ store, store2, store3 });
