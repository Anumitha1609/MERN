/*console.log("Hello World");
var college="KIT";
let number;
const pi=3.14;
console.log(college);
console.log(number);
console.log(pi);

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
console.log("Answer from Script:",ans);*/
// function login(event){
//     event.preventDefault();
//     let username = document.getElementById("username").value;
//     let password = document.getElementById("password").value;
//     if(username=="admin" && password=="admin123")
//         {
//         console.log("username",username);
//         console.log("password",password);
//         alert("❤️😍login successful");
//         window.location.href="indec.html";
//     }
//     else {
//         if(username!="admin" && password!="admin123")
//            {
//             alert("😒invalid username and password");
//         }
//         else if(password!="admin123")
//         {
//             alert("👍wrong password");
//         }
//         else if(username!="admin"){
//             alert("invalid username");
//         }
//     if(password.length <6){
//         alert("🤦‍♀️password must be al least 6 character long")
//     }
//     if(username==""){
//      alert("🫡username cannot be empty");
//    }
//     }}
//     else{
//         console.log("username",username);
//         console.log("password",password);
//         alert("login Failed");
//     }

   //}
// /*function addpronoun(username){
//     username="Ms."+username;
//     return username;
// }
// let name=addpronoun();
// console.log(name);*/
// let name =(username)=>{
//     username ="Ms."+username;
//     return username;
// }
// // console.log(name("alice"));
// document.addEventListener("keypress",(event)=>{
//     console.log("key",event.key);

// });
// let vowel=(string)=>
// {
//     let arr=string.split("");
//     var c=0;
//   for(var i=0;i<string.length;i++){
//     if(string[i]=="a" || string[i]=="e" || string[i]=="i" || string[i]=="o" || string[i]=="u" || string[i]=="A" || string[i]=="E" || string[i]=="I" || string[i]=="O" || string[i]=="u" ){
//         c=c+1;
//     }
//   
//   return c;
// }
// console.log(vowel("Harini"))
// class car{
//     constructor(brand,model,year){
//         this.brand=brand;
//         this.model=model;
//         this.year=year;
//     }
// }
// displayInfo()
// {
//     console.log(`car: ${this.brand} ${this.model} ,year: ${this.year}`);
// }
// var mycar=new car("toyota","camry","2020");
// console.log(mycar);
// var mycar=new car("honda","civic","2019");
// mycar.displayInfo();
//  let employee={
//         name:"Jhon",
//         age:30,
//         company:"ABC Corp"
//     };
//     employee.company="Infosys";
//     console.groupCollapsed(employee.company);
//     let language=["JavaScript","Python","Java"]
//     console.log(language);
//     let number=10;
//     console.log(number);

//     console.log("Employee Details:",employee.name,employee)

//     function student (name,dept,score)
//     {
//         this.name=name;
//         this.dept=dept;
//         this.score=score;
//         console.log("Student Details:",this.name,this.dept,this.score)
//     }
//     console.log (student("Harini","CSE",85));

// function busbooking(){
//     return new Promise((resolve,reject)=>{
//         let isbooked=true;
//         if(isbooked){
//             setTimeout(() => {
//                 resolve("bus booked successfully");
//             }, 3000);  
//         }
//         else{
//             reject("bus booking failed")
//         }
//     });
// }
// busbooking()
// .then((message)=>{
//     console.log(message);
// })

// .catch((error)=>{
//     console.log(error);
// })
async function statusCall()
{
    try{
        console.log("Fetching status...");
        await fetchData();
        console.log("Status fetched");
        console.log("Status fetched:");
    }catch(error)
    {
        console.log(error)
    }
}

statusCall();

async function statusCall(){
    try{
        let data=await fetchData();
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
}
statuscall();

