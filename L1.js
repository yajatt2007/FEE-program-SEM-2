// console.log("happy basant punchami")
// let name="yajatt";
// let subject="javascript";
// let marks=85;
// let percentage=90;
// let ispassed=true;
// let result;
// let attendence=null;
// console.log("student name:",name);
// console.log("subject:",subject);
// console.log("marks:",marks);
// console.log("percentage:",percentage);
// console.log("is student passed?",ispassed);
// console.log("result:",result);
// console.log("attendence:",attendence);
// let student={
//     name:"yajatt",
//     subject:"javascript",
//     marks:85,
// };
// console.log(student);
// let subjects=["maths","physics","javascript"];
// console.log(subjects)
// let a=20;
// console.log(a);

// sum(10,20);
// function sum(x,y){
//     console.log(x+y);
// }
// function codeHoist(){
//     a=10;
//     let b =50;
// }
// codeHoist();
// console.log(a);
// const gfg=()=>{
//     console.log('hi');
// }
// gfg();
// const square=x=>x*x
// console.log(square(4));
// const gfg=(x,y,z)=>{
//     console.log(x+y+z);
// }
// gfg(10,20,30);
function foo(){
    let b=1;
    function inner(){
        return b;
    }
    return inner;
}
let get_func_inner=foo();
console.log(get_func_inner());
console.log(get_func_inner());
console.log(get_func_inner());


