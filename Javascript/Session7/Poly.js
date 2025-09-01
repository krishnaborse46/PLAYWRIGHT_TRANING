//overloading is not working its not strick type
//tghis and example of overridding 
class Animal
{
    constructor(name)
    {
        this.name=name;
        this.breed="abc"
    }
    speak()
    {
        console.log("Animal speak")
    }
}

class Dog extends Animal
{
    constructor(name,color)
    {
        super(name);
        this.color=color
    }
    speak()//this is overriding 
    {
        console.log("dog Barks")
    }
}




let a1=new Animal('Bingo')
console.log(a1)

let d1=new Dog("Sheru","brown")
console.log(d1)

console.log(a1.speak())
console.log(d1.speak())

