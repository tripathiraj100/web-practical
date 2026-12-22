const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
app.get('/',(req,res)=>{
    const data = fs.readFileSync(path.join(__dirname,"pages","home.html"),"utf8");
    res.send(data);
});
app.get('/about',(req,res)=>{
    const data = fs.readFileSync(path.join(__dirname,"pages","about.html"),"utf8");
    res.send(data);
});
app.get('/contact',(req,res)=>{
    const data = fs.readFileSync(path.join(__dirname,"pages","contact.html"),"utf8");
    res.send(data);
});
app.listen(9000,()=>{
    console.log("app is listening to the port 9000")
});