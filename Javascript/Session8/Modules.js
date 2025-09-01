//Modules:  
/*
explicty tell what needs to exported and imported
EsModule: New Version of JS
commonjs: Older ECMA 2015 were using commonjs
Module.Export,require()
*/

import { display,vechile } from "./session1/vechile.js";

display("ESmodules")

let car=new vechile(4000,1350);

console.log(car)