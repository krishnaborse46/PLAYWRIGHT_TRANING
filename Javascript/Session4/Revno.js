function revno(num)
{
    let revno=0;
   // let modno;


    while(num>0)
    {
      //  modno=num%10;
        revn0=revno*10+num%10 //modno;
        num=Math.trunc(num/10);
    }
    console.log(revno);
//return revno;
}

revno(12345)