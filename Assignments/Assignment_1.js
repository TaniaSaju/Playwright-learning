/*Datatype Assignments
===============================

1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.
*/
console.log("---------------------------------Question 1--------------------------------------------");
let n = 25;
console.log("The value of num is "+ n);
console.log("Type of num is "+ typeof n );

let str = "Javascript";
console.log("The value of str is "+ str);
console.log("Type of str is "+ typeof str );

let bool = true;
console.log("The value of bool is "+ bool);
console.log("Type of bool is "+ typeof bool );

let u = undefined;
console.log("The value of u is "+ u);
console.log("Type of u is "+ typeof u );

let y = null;
console.log("The value of y is "+ y);
console.log("Type of y is "+ typeof y);

let deci = 123.45;
console.log("The value of deci is ",deci);
console.log("Type of deci is "+ typeof deci );

let z = 12345678901234567890n;
console.log("The value of z is "+ z);
console.log("Type of z is "+ typeof z);

//let p = Symbol("id");
//console.log("The value of p is "+ p);
//console.log("Type of p is "+ typeof p);


console.log("---------------------------------Question 2--------------------------------------------");
/*
2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables

*/



let x = "Tania";
console.log("The value of x = " +x);

x = 100;
console.log("The value of x = " +x);

x = false;
console.log("The value of x = " +x);
 
x = undefined;
console.log("The value of x = " +x);

x = null;
console.log("The value of x = " +x);

x = 34445565667677678988998n;
console.log("The value of x = " +x);

//x = Symbol("id");
//console.log("The value of x = " +x);

x = {
    name : "Tania",
    id : 111,
    batch : "playwright"
    };
console.log("The value of name = " +x.name);
console.log("The value of name = " +x.id);
console.log("The value of name = " +x.batch);

console.log("---------------------------------Question 3--------------------------------------------");
/*

3. Predict the Output
Without running the code, predict the output:
console.log(typeof 100);//number
console.log(typeof "100");//string
console.log(typeof true);//boolean
console.log(typeof undefined);//undefined
console.log(typeof null);//object
console.log(typeof 100n);//bigInt

Then execute the program and compare your answers
*/
console.log(typeof 100);//number
console.log(typeof "100");//string
console.log(typeof true);//boolean
console.log(typeof undefined);//undefined
console.log(typeof null);//object
console.log(typeof 100n);//bigInt

console.log("---------------------------------Question 4--------------------------------------------");
/*
4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.
*/
let student = {
    name : "Tania",
    age : 30,
    percentage : 100,
    completed : true,
    grade :'A' 


};
console.log("Student name is "+student.name);
console.log("Student age is "+student.age);
console.log("Student percentage is "+student.percentage);
console.log("Student completed is "+student.completed);
console.log("Student grade is "+student.grade);

console.log("---------------------------------Question 5--------------------------------------------");
/*

5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.
Then answer:
1. What is the difference between undefined and null?
2. What does typeof userName return?
3. What does typeof userEmail return?
4. Why is typeof null considered unusual in JavaScript?

*/
let userName;
let userEmail = null;
console.log("userName is "+userName);
console.log(typeof userName);
console.log("userEmail is "+userEmail);
console.log(typeof userEmail);

//1. What is the difference between undefined and null?
console.log("undefined datatype value is not defined but null value is intentionally assigned as null")
//2. What does typeof userName return?
console.log("typeof userName returns undefined")
//3. What does typeof userEmail return?
console.log("typeof userEmail returns null")
//4. Why is typeof null considered unusual in JavaScript?
console.log("typeof null is considered unusual in JavaScript as it returns object due to a historical legacy behaviour. Null is a primitive vaule")



