/**
 * 
 * loop: execution of code in recursive manner
 * for 
 * while condtion is check @ begenning 
 * do while 
 * for of 
 * for in 
 * 
 */

for(let i=0;i<5;i++)
    console.log(i)
let k=0
while(k<5)
{
    console.log(k)
    k++
}
k1=0
do
{
    console.log(k1)
    k1++
}while(k1<=5) 

   /* for of  base on key value par --for 
    for in --key
    Array{
    key:value
    }
    */

    let fruit =["apple","Gauva","grapes"]

    {

    }
// this for ....of 
    for(let value of fruit)
    {
        console.log(value)
    }
     for(let value in fruit)
    {
        console.log(value)
    }
    //print key and value 
    for(let key in fruit)
        console.log(`value for key ${key} is ${fruit[key]}`)

    let students=[
        {
    name:"Pranu", 
    rollno:6, 
    dept:"IT",},
    {
    name:"Krish", 
    rollno:7, 
    dept:"CM",},    
        ]



        for(let a in students)//--key
        {
            console.log(a)
        }
        for(let a of students)//--value
        {
            console.log(a)
        }
for(let key in students)
        console.log(`value for key ${key} is ${students[key]}`)
        //error handilgn
        //date and time 
        //oops concepts
            