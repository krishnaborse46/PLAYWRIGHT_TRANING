/**
 * 
 * Array: is collection of items(items can same or different type)
 * Array is only type of collection in JS 
 * 
 * hetrogenous-diff typees of itms 
 * homogenous-same type of items 
 * 
 */

let mynum=[1,2,3,"krish",false]

console.log(typeof(mynum))
//start wiith 0 index and lenghth to prnt total no 
console.log(mynum[3]);
console.log(mynum.length);

mynum[2]=5
console.log(mynum);

//push add at arrray end 

mynum.push(4)
console.log(`${mynum} with length ${mynum.length}`);    
//add element at begening 
mynum.unshift("playwright")
console.log(`${mynum} with length ${mynum.length}`);    
//pop removing at end 

mynum.pop()
console.log(`${mynum} with length ${mynum.length}`);    

mynum.shift()//remove first element 
console.log(`${mynum} with length ${mynum.length}`); 

//adding removing from between 
//Splice():is used to use to add given index and also use for element givene iindex

let fruits=["apple","banana","chiku","mango"]
console.log(fruits)

fruits.splice(2,1)//start declount index -it delets index starting from 2 and 1 element 
console.log(fruits)

fruits.splice(2,1)//start declount index -it delets index starting from 2 and 1 element 
console.log(fruits)

fruits.splice(2,2)//start declount index -it delets index starting from 2 and 1 element 
console.log(fruits)


fruits.splice(2,0,"Grapes")//3 parameter will add the fruits in between 
console.log(fruits)

fruits.splice(2,0,"Grapes","Orange")//3 parameter will add the fruits in between 
console.log(fruits)

//validate the conetent in array first matching 
console.log(fruits.includes("Grapes"))
console.log(fruits.includes("Grapes",6))//4 is index from where to start 

//write for loop to search first matching element in array 

//Adding the element of arrya join attas as seperator 

let myfruit=["grapes","cheeko"]

console.log(fruits.join("-"));

console.log(fruits.concat(myfruit))

let hetro=[1,2,3,"karbj","tarbuj"]

console.log(fruits.concat(hetro))

//iterate arrays 
/**
 * 
 * for loop
 * forEach
 * filter
 * Map
 */

//1.
for(let index=0;index<myfruit.length;index++)
{
    console.log(index)
}
//2. Map with upper case
let upper=myfruit.map((value)=>{
    return value.toUpperCase()
//console.log(value)
})

console.log(upper);
//map with lowser

let lower=myfruit.map((value)=>{
return value.toLowerCase()
})

console.log(lower)

// 3 for Each

fruits.forEach((value)=>
{
    return value.toLowerCase()
})

console.log(fruits)

//4 Filter

let number=[1,21,3,4,5,6,7,8,9,0]
let newnoarray=number.filter((value)=>{
    return value<22
})

console.log(newnoarray)
//segrte no and sring in array s
let newnoarray1=number.filter((value,index)=>{
    console.log(index)
    console.log(typeof(value))
    return typeof(value)!="number"
})

console.log(newnoarray1)