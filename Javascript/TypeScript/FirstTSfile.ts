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
let myname1: string ="KRish"
console.log(typeof(myname1))

let mynumber: number=5

let Flag: boolean=true;

//no value is there it will be of any type not recommeded to use any in code 
let flag1: any
flag1=true
flag1=5 
 //union any one value of specified 
let mixedvalue : number|boolean|string

//arrays 
//in js its hetregenour ., it was keepign ant values 

let fruits: string []
fruits=['apple','mango','banana']

/**
 * Function
 * function <functionname>(parameters){}
 * 
 * let <funname> =function(paramter){}
 * 
 * arrow fun
 */
//restricted param and value to no if not restricted it will be type any
function add(a:number,b:number)
{
    return a+b;
}
console.log(add(4,5))


//overrite in function name not satic values 
function add1(a:number,b:number=0)
{
    return a+b;
}
console.log(add1(10,11)) 
/*
function add1(a:string,b:number):number
{
    return Number(a+b);
}
console.log(add(4,5))*/

//objects 

interface students
{
    name:string
    rollno: number
    branch?: string //optional to be used in blueprint for interface and not for class and not fucntion fun its defult type
}


let engg:students={
    name: "krish",
    rollno: 7,
    branch : "IT"
}
//branch is not intialize use of ?: optional 
let engg1:students={
    name: "krish",
    rollno: 7,

}

//we cann missing roll no 
let engg3:students={
    name: "krish",
    

}


