const express = require("express");
const mongoose = require("mongoose");
const cors =require("cors");
const PORT = process.env.PORT || 5000;

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// mongoDB connection
mongoose.connect(process.env.Mongo_URL)
        .then(() => {
            console.log("connected successfull") 
        })
        .catch((error) => {
            console.log("error", error.message) 
        });


// default route
app.get("/", (req, res) => {
    res.send("Student crud APIs running")
});


// Student Routes import
app.use("/api/student", require("../routes/studentRoutes"));

// Server start

app.listen(PORT, () => {
    console.log(`server started at http://localhost:${PORT}`);
});