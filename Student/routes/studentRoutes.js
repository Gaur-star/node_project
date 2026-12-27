const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// add student

router.post("/", async(req, res) => {
    try{
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({ message: "student added succesfully" ,
            data: student
        });
        }catch(error){
            res.status(400).json({
                message: error.message
            });
        }
    }
);

// display all student list

router.get("/", async(req, res) => {
    try{
        const student = await Student.find();
        res.status(200).json( student );
    }catch(error){
        res.status(400).json({ message: error.message });
    }
});


// to display information of single student

router.get("/:id", async(req,res) => {
    try{
        const student = await Student.findById(req.params.id);
        if(!student){
            res.status(404).json({
                message : "student not found"
            });
        }
        res.status(200).json(student);
    }catch(error){
        res.status(404).json({
            message : error.message
        });
    }
});




// To update a student details
router.put("/:id", async(req,res) => {
    try{
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, {new:true,runValidation:true});
        if(!student){
            res.status(404).json({
                message : "student not found"
            });
        }
        res.status(200).json({ 
            message: "student updated",
            data:student
        });
    }catch(error){
        res.status(404).json({
            message : error.message
        });
    }
});


// To delete a student record
router.delete("/:id", async(req,res) => {
    try{
        const student = await Student.findByIdAndDelete(req.params.id);
        if(!student){
            res.status(404).json({
                message : "student not found"
            });
        }
        res.status(200).json({ 
            message: "student deleted"
        });
    }catch(error){
        res.status(404).json({
            message : error.message
        });
    }
});



module.exports = router;