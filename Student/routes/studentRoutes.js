const express = require("express");
const router = express.Router();

const student = require("../models/Student");

// add student

router.post("/", async(req, res) => {
    try{
        const student = new Student(req.body);
        await student.save();
        req.status(201).json({ message: "student added succesfully" ,
            data: student
        });
        }catch(error){
            req.status(400).json({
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



module.exports = router;