/**
 * if
 * ternairy 
 * else
 * nestedif 
 * Switch  break default continue 
 */
//if
let mynum=4
if (mynum!=4)
    console.log("this no is not match")
else 
    console.log("this no is match")
let flag=true
//ternitary 
function validate(flag)
{
(flag)? console.log("this is met"): console.log("this is not met")
}
validate(flag)

let month=4
switch(month)
{
case 1:  
        console.log("Jan")
case 2:
        console.log("Feb")
case 4: 
        console.log("April")
        break

default :
        console.log("Its out of Scope")

}