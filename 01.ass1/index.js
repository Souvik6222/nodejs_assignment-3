const express = require("express");
const app = express()

const students = [
    { id: 1, name: "Aarav Sharma", branch: "CSE", semester: 8, cgpa: 9.3 },
    { id: 2, name: "Ishita Verma", branch: "IT", semester: 7, cgpa: 8.9 },
    { id: 3, name: "Rohan Kulkarni", branch: "ECE", semester: 6, cgpa: 8.4 },
    { id: 4, name: "Meera Iyer", branch: "CSE", semester: 8, cgpa: 9.1 },
    { id: 5, name: "Kunal Deshmukh", branch: "IT", semester: 5, cgpa: 7.8 },
    { id: 6, name: "Ananya Reddy", branch: "CSE", semester: 6, cgpa: 8.7 },
    { id: 7, name: "Vikram Patil", branch: "ECE", semester: 7, cgpa: 8.2 },
    { id: 8, name: "Priyanka Nair", branch: "AI", semester: 4, cgpa: 8.8 },
    { id: 9, name: "Harsh Mehta", branch: "Data Science", semester: 5, cgpa: 8.0 },
    { id: 10, name: "Neha Gupta", branch: "CSE", semester: 6, cgpa: 7.9}
];


//4 GET route
app.get("/", (req,res)=>{
    res.send("HI, Welcome to Assignment-1")
})

//route-1
app.get("/students", (req,res)=>{
    res.status(200).json(students);
})
//route-2
app.get("/students/topper", (req,res)=>{
    if(students.length===0){
        return res.status(404).json({message: "NO students found"});
    }
    const sorted = [...students].sort((a,b)=>b.cgpa-a.cgpa);
    res.status(200).json(sorted[0]);
})
//route-3
app.get("/students/average", (req,res)=>{
    const totalCGPA = students.reduce((sum,students)=>{
        return sum + students.cgpa;
    },0);
    const average = totalCGPA/students.length;

    res.status(200).json({
        averageCGPA:average.toFixed(2)
    });
})
//route-4
app.get("/students/count", (req,res)=>{
    let count = 0;
    students.forEach(()=>{           //we can use .length method also.
        count= count+1;
    });

    res.status(200).json({
        totalStudents: count
    });
})


//dynamic route
//route-5
app.get("/students/:id", (req,res)=>{
    const studentID = Number(req.params.id);
    const index = students.findIndex(
        s => s.id === studentID
    );
    if(index === -1){
        return res.status(404).json({message: "user not found"});
    }
    else{
        return res.status(200).json(students[index])
    }
})


//route-6
app.get("/students/branch/:branchName", (req,res)=>{
    const branch = req.params.branchName.toLowerCase();
    const  stu_branch= students.filter(u=> u.branch.toLowerCase() === branch);
    
    return res.status(200).json(stu_branch);
})



app.listen(3000,()=>{
    console.log("server started at port 3000");
})