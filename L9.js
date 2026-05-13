// let numbers=[1,2,3,4,5];
// let evenNumbers=numbers.filter(num=>num%2===0);
// console.log(evenNumbers);
// let marks=[35,80,90,25,60];
// let passed=marks.filter(mark=>mark>=40);
// console.log(passed);
// let student=[
//     {name:"yajatt",marks:85},
//     {name:"chirag",marks:69},
//     {name:"kirti",marks:95}
// ];
// let topStudents=student.filter(student=>student.marks>70);
// console.log(topStudents);
// setTimeout(function(){
//     console.log("hello after 3 seconds");
// },3000);
// setTimeout(()=>{
//     console.log("welcome yajatt ! ");
// },2000);
let timer=setTimeout(()=>{
    console.log("this will not run");
},5000);
clearTimeout(timer);