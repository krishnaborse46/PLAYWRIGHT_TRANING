

class Randomclass
{
    #c;
    static statvar;
    constructor(a,b)
    {
        this.a=a;
        this.b=b;
    }
    assignc(c)
    {
        this.#c=c;
    }
}


let rr=new Randomclass(4,5)

console.log(rr)
rr.assignc(7);
Randomclass.statvar=7

console.log(Randomclass.statvar)