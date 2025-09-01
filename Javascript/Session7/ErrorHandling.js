/**
 * Error occur in a program that coccurns dusring the exec of progra 
 * 
 * 2 Keywors to handle 
 * Try
 * catch
 * finally 
 * throw
 * fun((divide(5))direct call function isteat use aroow fun1((n))=>{}
 */
function div(n)
{
    try{
                let a=n1/5;
                return a
        }
    catch(err)
    {
        throw err
    console.log(err.name)
    }
    finally
    {
        console.log("Finally: Will all Ways Exec")
    }
}
console.log(div(5))
console.log("Next line code")

function fun1(n)
{
    try{
      div(5);
        }
    catch(err){
        //console.log("Error thrown from fun 1"+err)
    }
    }   

fun1(5)