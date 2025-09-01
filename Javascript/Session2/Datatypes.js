/**
 * Primative and Non primative 
 * 
 * Number-any number with deciamla or nont is consider as number 
 * 
 */


let mynum=5;
console.log(mynum) 
console.log(typeof(mynum));

mynum=-5;
console.log(mynum)
console.log(typeof(mynum));

mynum=0.005;
console.log(mynum)
console.log(typeof(mynum));

//anythign in double or singl cote is string 
let mystr="this is demo";
console.log(typeof(mystr));
let mystr1='this is demo';
console.log(typeof(mystr1));

//conconated two ways + and 

let updatestr=mystr+"added"
console.log(updatestr);

let updatestr1=`${mystr} addedagain`
console.log(updatestr1);

updatestr=mystr.concat("this is using concate function")
console.log(updatestr);
