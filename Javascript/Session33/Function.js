/***
 * Fucntions ; block of code with some instructions 
 * 
 * Keyword called-fucntion
 * 1.let <variable> =fucntion(){}
 * 2.fucntion <funcationanme>(){}
 * 3.Arrow function : ()=>{}
 */
console.log(Math.random());


let display= function(var1,var2)
{
    let sum=var1+var2;
    console.log(sum);
    return sum;
}

display(1,2)

//2.
function display2(var1,var2)
{
    return var1+var2;
}

console.log(display2(1,5));

// 3. Arrow fuction 
let sum =(var1,var2)=>{return var1+var2};
console.log(sum(3,4));



function fun1(fun2)
{
   
     console.log("fun1") 
      fun2();
}

fun1(()=>{
   console.log("fun2") 
})