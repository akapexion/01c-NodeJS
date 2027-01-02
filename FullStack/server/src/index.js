import express from 'express';
import dotenv from 'dotenv'
import connectDB from './config/db.js';
import cors from 'cors'
import Student from './models/Student.js';

const app = express();

app.use(cors());
app.use(express.json());

dotenv.config();

connectDB();

app.get("/api/health", (req, res) => {
    res.send("CRMS API Serving");
})

app.post("/createstudent", async(req, res) => {
    try{
        const { fullName, email, number, dob, gender, stdId, stdClass, stdAcadYear, stdStatus  } = req.body;

        await Student.insertOne({
            fullName, email, number, dob, gender, stdId, stdClass, stdAcadYear, stdStatus
        });
    res.send({message : "Student added successfully"});
    }
    catch(err){
        console.error(err);
    }
})


app.get("/students", async(req, res) => {
    try{
       const students = await Student.find();
    res.send({message : "Student fetched successfully", students});
    }
    catch(err){
        console.error(err);
    }
})

app.put("/editstudent/:id", async(req, res) =>{
    const { name, email, stdClass, gender, status } = req.body;
    try{
        await Student.updateOne({_id : req.params.id}, {$set : {
            fullName : name,
            email : email,
            stdClass : stdClass,
            gender : gender,
            stdStatus : status
        }});

        res.send({message : "Student updated successfully"});
    }
    catch(err){
        console.error(err);
    }
})

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is serving on : ${process.env.PORT}`)
});