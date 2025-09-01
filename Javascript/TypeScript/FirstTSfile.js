/*what is ts
is prog lang which has strict type check
prblem is ambutiy of tyope add no ,string and combo
onject where concrete adding new is not possible in js

data hinding there was no way to hide structure
MS-stricly type couple and Wrapper over JS
JS-> tS-> Exec
JS was interperter lang  execute l;ine by line
TS compliling code and converted to interperted lang -> executed
TSC-> JS-> nodejs

NO machine interper lang -> type script lang
npm install -g typescript
node package manager -g global

type script lang is offical site /npm org
 npm install -g typescript
 tsc --version
 npm install -D typescript
 tsc filename.ts it will screate js script file
*/
//how to declare variable 
/**
 * 1.String
 * 2.NUmbers
 * 3.noolean
 * 4 any
 * 5 array
 * 6 Unions
 */
//1 let/com variable name: type 
//let myname :string
var myname1 = "KRish";
console.log(typeof (myname1));
var mynumber = 5;
var Flag = true;
//no value is there it will be of any type not recommeded to use any in code 
var flag1;
flag1 = true;
flag1 = 5;
//union any one value of specified 
var mixedvalue;
//arrays 
//in js its hetregenour ., it was keepign ant values 
var fruits;
fruits = ['apple', 'mango', 'banana'];
/**
 * Function
 * function <functionname>(parameters){}
 *
 * let <funname> =function(paramter){}
 *
 * arrow fun
 */
//restricted param and value to no if not restricted it will be type any
function add(a, b) {
    return a + b;
}
console.log(add(4, 5));
//overrite in function name not satic values 
function add1(a, b) {
    if (b === void 0) { b = 0; }
    return a + b;
}
console.log(add1(10, 11));
var engg = {
    name: "krish",
    rollno: 7,
    branch: "IT"
};
//branch is not intialize use of ?: optional 
var engg1 = {
    name: "krish",
    rollno: 7,
};
//we cann missing roll no 
var engg3 = {
    name: "krish",
};
