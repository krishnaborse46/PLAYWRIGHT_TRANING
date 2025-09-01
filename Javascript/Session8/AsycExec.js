/* //1 this is call back hell
 function fun1()
{

setTimeout(()=>{
    console.log("Strat")
},3000)
}
 function fun2()
{
setTimeout(()=>{
    console.log("end")
},2000)
}*/

//await fun1()//function 2 will not wait for fun 1 to print fun 1 to completed execution .JS all method would run same time not wait 
//await fun2()


//1. Call back Hell
fun1(()=>{
    fun2()
})
//async is keyword to utilize sync way await 
///3 .Async and Await 
async function fun5()
{
//nned to retrun promise object to acheive sync 
setTimeout(()=>{
    console.log("5 Strat")
},3000)
}
 async function fun6()
{
setTimeout(()=>{
    console.log(" 6 end")
},2000)
}

await fun5();
await fun6();

async function parentfunction()
{
    await fun5();
    await fun6();
}
