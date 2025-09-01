/*class Circle
{
    get Radius()
    {
        
    }
    set
}*/

////////Inheritance 
class Animal
{
    constructor(name)
    {
        this.name=name;
        this.breed="abc"
    }
}

class Dog extends Animal
{
    constructor(name,color)
    {
        super(name);
        this.color=color
    }
}

let a1=new Animal('Bingo')
console.log(a1)

let d1=new Dog("Sheru","brown")
console.log(d1)

//////////polymorphism in JS 

