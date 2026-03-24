const express=require("express");
const app=express();
const path = require('path');
const fs=require("fs");
const { log } = require("console");
// set ejs as viewengine approx same as html
app.set("view engine", "ejs");
//parsers
app.use(express.json());
app.use(express.urlencoded({extended:true}));
//parsers
app.use(express.static(path.join(__dirname,'public')));
app.get('/',function(req,res){
    fs.readdir(`./files`,function(err,files){
        console.log(files); 
        res.render("index", { files: files })
    })
})
app.get('/files/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
        // console.log(filedata);
        // res.send(filedata);
        res.render("show",{filename:req.params.filename,filedata:filedata});
    });
});
app.post('/create',function(req,res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,function(err){
        res.redirect("/");
    });
})
// app.get("/profile/:username",function(req,res) {
//     let x =req.params.username
//     res.send(` welcome ,${x}`);
// })
// app.get("/author/:username/:age",function(req,res){
//     let x=req.params.username;
//     let y=req.params.age;
//     res.send(`author is ${x} and his/her age is ${y}`);
// })
app.listen(3000,function(){
    console.log("working fine");
});
