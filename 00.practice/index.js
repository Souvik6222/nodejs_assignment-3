const express = require("express");
const cors = require('cors');
const app = express();

app.use(cors({                                                           //CORS
    origin:["http://localhost:5173", "http://localhhost:5174"]
    // methods:["GET", "POST", "PUT", "PATCH", "DELETE"],
    // credentials:true
}));

app.use(express.json());



const users = [
    {attendance: 80, uid: 112233, total_sub: 14, bonus: 20, name:"Dax"},
    {attendance: 80, uid: 123456, total_sub: 12, bonus: 15, name:"Harsh"},
    {attendance: 80, uid: 987654, total_sub: 10, bonus: 10, name:"sammarth"}
];



//Get request
app.get("/", (req,res)=>{                                             //get home page
    res.send("hi, its the home page of the website");
})

app.get("/users",(req,res)=>{                                         //get details of all students
    res.status(200).json(users);
})

app.get("/user/:uid", (req,res)=>{                                    //get details of students with specific id
    const userID = Number(req.params.uid);
    const user = users.find(u => u.uid ===userID);

    if(!user){
        return res.status(404).json({message: "user not found"});
    }

    res.status(200).json(user);
})


//Post request
app.post("/user", (req,res)=>{

    const newUser = {
        id: users.length + 1,
        userAtt : req.body.attendance,
        userUID : req.body.uid,
        userBonus : req.body.bonus,
        userSub: req.body.total_sub,
        userName : req.body.name
    }
    
    users.push(newUser);
    
    res.status(200).json({
        message: "user created",
        user : newUser
    });
})


//PUT
app.put("/user/:id", (req, res)=>{
    const userID = Number(req.params.id);

    const index = users.findIndex(
        u=> u.uid === userID
    );

    // Replace entire user (PUT means full replace)
    users[index] = req.body;

    res.status(200).json({
        message: "Student replaced successfully",
        user : users[index]
    });
});


//Patch
app.patch("/user/:id", (req,res)=>{
    const userID = Number(req.params.id);
    const user = users.find( u=>u.uid === userID);
    
    if(!user){
        return res.status(404).json({message:"User not found"});
    }

    if(req.body.name) user.name = req.body.name;
    if(req.body.attendance !== undefined) user.attendance = req.body.attendance;    //undefined is better becuse blank means its true so we can't put 0 in any student attendence.
    

    res.status(200).json({
        message: "User updated",
        user
    });
})



//Delete
app.delete("/user/:id", (req,res)=> {
    const userID = Number(req.params.id);
    const index = users.findIndex(
        u => u.uid ===userID
    );
    if(index === -1){
        return res.status(404).json({message : "User not found"});
    }

    users.splice(index, 1);

    res.status(200).json({message: "user deleted successfully"});
});



app.listen(3000, ()=>{
    console.log("server started at port 3000");
})