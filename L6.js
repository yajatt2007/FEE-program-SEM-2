// function greet(name){
//     console.log("hello",name)
// }
// greet("computer science");
// greet();
// function student(details){
//     console.log("name:",details.name);
//     console.log("roll no:",details.roll);
//     console.log("course:",details.course);
// }
// student({
//     roll:101,
//     course:"B.Tech",
//     name:"yajatt"
// });
// function greet(name,msg="good morning "){
//     console.log(msg+""+name);
// }
// greet("yajatt");
// greet("yajatt","welcome ");
// function add(){
//     let sum =0;
//     for(let i =0; i<arguments.length;i++){
//         sum+=arguments[i];
//     }
//     return sum;
// }
// console.log(add(10,20,30));
// function add(...numbers){
//     let sum=0;
//     for (let n of numbers){
//         sum+=n;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20));
// function update(val){
//     val=50;
// }
// let x=10;
// update(x);
// console.log(x);
// function updateArray(arr){
//     arr.push(4);
// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums);
function factorial(n){
    if(n===1){
        return 1;
    }
    return n*factorial(n - 1);
}
console.log(factorial(5));