// import { add as addition, sub as subtraction}  from "./math.js";
import * as mathutils from "./math.js";

let a = 10;
let b = 20;
// console.log(`The addition of ${a}, ${b} is: ${add(a,b)}`);
// console.log(`The subtraction of ${a}, ${b} is ${sub(a,b)}`);

console.log(`The addition of ${a}, ${b} is: ${mathutils.add(a,b)}`);
console.log(`The subtraction of ${a}, ${b} is ${mathutils.sub(a,b)}`);
