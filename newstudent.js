const express = require("express");
const app = express();
app.use(express.json());
let stu = [
    {id:1, name:"Rishank",semester: 3,branch:"AIML"},
    {id:2, name:"Rammy",semester: 3,branch:"AIML"},
    {id:3, name:"Arpit",semester: 3,branch:"CSE"},
    {id:4, name:"Shaurya",semester: 3,branch:"Mech"}
]
app.get("/student",(req,res) =>{
    res.json(stu);
});
app.post("/student",(req,res) =>{
    const newstu = {
        id: stu.length+1,
        name: req.body.name,
        semester:req.body.semester,
        branch:req.body.branch
    };
    stu.push(newstu);
    res.status(401).json({
        message:"New Student details is added successfully",
        student : newstu
    });
});
app.put('/student/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const student = stu.find(s => s.id != id);
    if(!student){
        return res.status(404).json({
            message: "Student not found"
        });
    }
    student.name = req.body.name,
    student.semster = req.body.semster,
    student.branch = req.body.branch
    res.json({
        message: "student update successfully",
        student
    });
});
app.delete('/student/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const student = stu.filter(s => s.id != id);
    res.json({
        message:"student update successfully",
        student

    });
});
app.listen(2000,() =>{
    console.log("app is listning to the port 2000");
});