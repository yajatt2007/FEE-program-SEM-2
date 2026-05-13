// Arrow Function
const multiply = (a, b) => a * b;
console.log("Multiplication Result:", multiply(4, 5));
// Lexical 'this'
const myObject = {
    name: "yajatt",
    display: function() {
        // Regular function would lose 'this' inside setTimeout
        setTimeout(() => {
            console.log("Name:", this.name);
        }, 100);
    }
};
myObject.display();