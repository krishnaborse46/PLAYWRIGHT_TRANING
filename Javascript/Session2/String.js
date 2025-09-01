/**
 * length()
 * toUpperCase()
 * toLowerCase()
 * charAt()
 * indexOf()
 * slice(start,end)
 * replace()
 * split()
 * trim() ommit trailing or strting space
 * trimEnd() 
 * 
 */

let strdemo='playwright demo'

/*console.log(strdemo.length);

console.log(strdemo.charAt(4));//index starts with zero

console.log(strdemo.indexOf('w'))

console.log(strdemo.slice(4,8))

console.log(strdemo.replace('p','k')) //first mtching char is replace iwth it stops
console.log(strdemo.replaceAll('p','k')) //mtching char is replace iwth it all


console.log(strdemo.split(''));
console.log(strdemo.split(" "));*/
let split=(strdemo.split(" "));
console.log(strdemo.split(" ",2));//reunr array 1 is no of element we want too return back 

//console.log(strdemo.split(9));

for (let index in split )
{
    console.log(index);
}

console.log(strdemo.trimStart()) //remove staring space
console.log(strdemo.trimEnd() + "On sat sun batch ")
//console.log(strdemo.trimStart())
console.log("its a"+strdemo.trim()+"on sat sun")
