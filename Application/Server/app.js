// const express=require("express");
// const app =express();
// app.get("/",(req,res)=>{
//     res.send("Hello world");
// });
// app.get("/login",(req,res)=>{
//     res.send("Login page");
// });
// app.listen(3000,()=>{
//     console.log("Server is runing on http://localhost:3000");
// });
const express=require("express");//import express
const cors=require("cors");
const mongoose = require("mongoose");
const app=express();
app.use(cors());
app.use(express.json());//to convert into json format
// var users=[
//     {id:1,name:"alex",email:"alex@text.com"},
//     {id: 2,name: "jhon",email:"jhon@text.com"},
// ];// users is array here
mongoose 
.connect("mongodb://localhost:27017/mern-Kit")
.then(()=>{
   console.log("Mongodb Connected");
})
.catch((err)=>{
   console.error("error connecting to Mongo db");
});
const userSchema =new mongoose.Schema({
   name:{
      required: true,
      type: String,
   },
   email:{
      required: true,
      type: String,
   },
});
const UserModel=mongoose.model("User",userSchema);

// app.get("/users",(req,res)=>{
//     res.json(users);
//  });
 app.get("/users",async(req,res)=>{
   try{
      const users = await UserModel.find({});
      res.json(users);
   }catch(error){
      res.status(500).json({message: error.message});
   }
 });
app.post("/users",async(req,res)=>{
   try{
      const newUser = new UserModel(req.body);
      await newUser.save();
      res.status(201).json(newUser);
   }catch(error){
      res.status(500).json({message:error.message});
   }
});
//  app.post("/users",(req,res)=>{
//     const newUser = {...req.body};
//     users.push(newUser);//now 3 data
//     res.json(newUser);
//  });
 app.put("/users/:id",async(req,res)=>{
   //  const id = Number(req.params.id);
   //  users=users.map((u)=>(u.id===id?{...u,...req.body}:u));
   //  res.json({message:"updated"});
   try{
      const updateUser =await UserModel.findByIdAndUpdate(
         req.params.id,
         req.body
      );
      if(!updateUser){
         return res.status(404).json({message:"User not found"});
      }
      res.json(updateUser);
   }catch(error){
      res.status(500).json({message:error.message});
   }
 });
 //localhost:5000/users/id
//  app.delete("/users/:id",(req,res)=>{
//     const id=Number(req.params.id);
//     users =users.filter((u)=>u.id!==id);
//     res.json({message:"Deleted"});
//  });
 app.listen(5000,()=>{
    console.log("Server running on port 5000");
 });

