let a=20, b=20;
console.log(a+b);


function Sum(a,b){
return a+b;
}
let End=Sum(20,20);
console.log(End);


Sum=(a,b)=>a+b;
let end2 =Sum(20,20);
console.log(end2);


(function Sum(a,b){
console.log(a+b);
})(20,20);


a+=b;
console.log(a);
