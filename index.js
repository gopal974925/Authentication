const express =require("express");
const mongoose = require("mongoose");
const Path =require("path");
const app =express();
const {User} = require("./models/user");
const { create } = require("domain");
const { log } = require("console");
const bycrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
port = 3001;

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(Path.join(__dirname,"public")));


app.get("/",(req,res)=>{
    res.render('login');
})

app.get("/register",(req,res)=>{
    res.render('register');
})

app.post("/register", (req,res)=>{
    const {username,email,password,dob} = req.body;

    bycrypt.genSalt(10,async (err,salt)=>{
        
        bycrypt.hash(password,salt, async (err,hash)=>{

        const createduser= await User.create({
        username,
        email,
        password:hash,
        dob
    })
       const token = jwt.sign(email,"secretkey")

        res.cookie("token",token)
        res.redirect("/");

    }) 
})
})


app.post("/login",async (req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        res.send("Somethng Went Wrong")
    }
    console.log(user);   
    bycrypt.compare(password,user.password,(err,result)=>{
        if(result){
            const token = jwt.sign(email,"secretkey")
            res.cookie("token",token)
            res.send("Login Successfull")
        }   
        else{
            res.send("Somethng Went Wrong")
        }       
    })
})


app.get("/logout",(req,res)=>{
    res.clearCookie("token");
    res.redirect("/");
})




app.listen(port,(req,res)=>{
    console.log(`Server is running in ${port}`);
    
})