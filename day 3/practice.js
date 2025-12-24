let lang="java script"
let price=99.9;
let age=25;
let isverified=true;
age='25 years'
console.log(typeof lang);
console.log(typeof price);
console.log(typeof isverified);
console.log(typeof age);
age=String(age);//type conversion
console.log(typeof age);
console.log("Hello from function");
function greet(){
    let count=20;
    let value=10;
    return count+value;
}
var ans= greet();
console.log("Answer from Script:",ans);
