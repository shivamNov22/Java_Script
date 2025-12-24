//comparison operator like < > <= >=
// for equality check use == or ===

// in case of comparison operator null treated as 0 but in case of equality operator is not converting into 0 means equality and comparison work differently

console.log(null > 0); //false(0>0)
console.log(null == 0); //false
console.log(null >= 0); //true (0>=0)

//== only check the value not type(datatype)
//=== check value and data type both
console.log("2" == 2); //true
console.log("3" === 3); //false
