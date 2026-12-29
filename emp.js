const express = require("express");
const app = express();
app.use(express.json());
let emp = [
    {id : 1, name:"Pranav",salary: 80000},
    {id : 2, name:"Sachin",salary: 90000},
    {id : 3, name:"Praveen",salary: 100000},
    {id : 4, name:"Okendra",salary: 95000}
]
app.get('/employee',(req,res) => {
    res.json(emp);
});
app.post('/employee',(req,res) => {
    const newemp = {
        id : emp.length+1,
        name : req.body.name,
        salary : req.body.salary
    };
    emp.push(newemp);
    res.status(401).json({
        message:"New Employee is added successfully",
        epmloyee : newemp
    });
});
app.put('/employee/:id',(req,res) =>{
    const id = parseInt(req.params.id);
    const employee = emp.find(e => e.id != id);
    if(!employee){
        return res.status(404).json({
            message:"Employee is not found",
        });
    }
    employee.name = req.body.name,
    employee.salary = req.body.salary
    res.json({
        message : "Employee updated successfully",
        employee
    });

});
app.delete('/employee/:id',(req,res) =>{
    const id = parseInt(req.params.id);
    const employee = emp.filter(e => e.id != id);
    res.json({
        message:"student update successfully",
        student

    });
});
app.listen(6000,() =>{
    console.log("app is listening to the port 6000");
});