const {name,changeCount,addToCart}=require("./cartModule.js");
console.log("welcome to the Node.js application!");
let l=[10,20,30,40,50];
l.forEach((value,index)=>{
    console.log(value,index);
})
console.log(11+13);

console.log(addToCart());
console.log(changeCount());
console.log(name);
