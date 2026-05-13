/*
let person={
    name:"yajatt",
    age:19,
    city:"jalandhar"
};
let{name,age}=person;
console.log(name);
console.log(age);
let student={
    name:"janit",
    marks:100
};
let{name:studentName,marks:score}=student;
console.log(studentName);
console.log(score);
const marks={
    section1:{alpha:15,beta:16},
    section2:{alpha:-31,beta:19}
};
const{section1:{alpha:alpha1,beta:beta1}}=marks;
console.log(alpha1,beta1);
let student={
    name:"ritik",
    address:{city:"jalandhar",pincode:144001}
};
let{address:{city,pincode}}=student;
console.log(city);
console.log(pincode);
let student={
    name:"yajatt",
    marks:90,
    age:19
};
let{name,...rest}=student;
console.log(name);
console.log(rest);
let obj={name:"john",age:30};
let jsonString=JSON.stringify(obj);
console.log(jsonString);
*/
let jsonData='{"name":"john","age":30}';
let obj=JSON.parse(jsonData);
console.log(obj.name);
console.log(obj.age);