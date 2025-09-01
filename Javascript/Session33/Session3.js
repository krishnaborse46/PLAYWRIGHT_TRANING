/**
NUmber and Match fnunctions
tofixed()-after decamal point 
toPrecision 
toString
NUmber
ToExpotential 

*/
let pi=3.14159
console.log(typeof(pi));

console.log(typeof(pi.toFixed(4)));

console.log(typeof(parseFloat(pi.toFixed(4))));
//toPrecision 

let prec=12345577899    
console.log(prec.toPrecision(3));//12300000000

console.log(typeof('$pi'));

console.log(pi.toString);
console.log(parseInt(pi));
console.log(parseFloat(pi));//type for both number 

console.log(Number(prec));
console.log(Number(pi));
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);


