/**
 * 
 * class<classname>
 * variable declaration is optional
 * Every propety and method are piblic in js class
 * class is bllueprint of creating object 
 * Access modfifier in JS class is public by default. 
 * There is not public ,private protected  
 * Class variable classname.var name that will static var name 
 */

class student
{
    #c; //ways to declare private variable 
    //connot have multiple constructors and construction overloading is not allowed:Error class my have only one constructor 
    constructor(a,b)
    {
        this.a=a;
        this.b=b;
    }
    assignc(a,b,c) //this is function
    {
        this.a=a;
        this.b=b
        this.c=c;
    }
    assignc(c)
    {
        this.#c=c;
    }
    getC()
    {
        return this.#c;
    }

}

let Student =new student(5,6);
//console.log(tyoeof(student))

console.log(Student.a)
console.log(Student.b)
Student.assignc(8,9,0) //paramter construnctor

console.log(Student)

console.log(Student.getC());




