// function counter(){
//     let count=0;
//     return{
// increment:function(){
//     count++;
//     console.log("count");},
// decrement:function(){
//         count--;
//         console.log(count);
//     }};
// }
// let c=counter();
// c.increment();
// c.increment();
// c.decrement();
// console.log(c.count);
// function greetFactory(greeting) {
//     return function(name) {
//         console.log(greeting + ","+ name);
//     };
// }
// let sayHello = greetFactory("Hello");
// let sayHi = greetFactory("Hi");
// sayHello("yajatt");
// sayHi("puri sahab");
// function createMultiplier(multiplier){
//     return function(number){
//         return number*multiplier;
//     };
// }
// let double = createMultiplier(2);
// let triple = createMultiplier(3);
// console.log(double(5));
// console.log(triple(5));
// let number=[1,2,3,4,5];
// let squares= number.map(num=>num*num);
// console.log(squares);
let names=["yajatt","shourya","angel","priya"];
let upperNames=names.map(name=>name.toUpperCase());
console.log(upperNames);
