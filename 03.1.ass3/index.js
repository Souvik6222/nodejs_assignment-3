const express = require("express");
const app = express();
app.use(express.json());


const states = [
    { id: 1, name: "Andhra Pradesh", population: 49386799, literacyRate: 67.02, annualBudget: 279279, gdp: 14000000 },
    { id: 2, name: "Arunachal Pradesh", population: 1383727, literacyRate: 65.38, annualBudget: 28000, gdp: 300000 },
    { id: 3, name: "Assam", population: 31205576, literacyRate: 72.19, annualBudget: 122000, gdp: 4500000 },
    { id: 4, name: "Bihar", population: 104099452, literacyRate: 61.80, annualBudget: 261885, gdp: 6500000 },
    { id: 5, name: "Chhattisgarh", population: 25545198, literacyRate: 70.28, annualBudget: 121500, gdp: 4000000 },
    { id: 6, name: "Goa", population: 1458545, literacyRate: 88.70, annualBudget: 25000, gdp: 800000 },
    { id: 7, name: "Gujarat", population: 63872399, literacyRate: 78.03, annualBudget: 243965, gdp: 21000000 },
    { id: 8, name: "Haryana", population: 25351462, literacyRate: 75.55, annualBudget: 180000, gdp: 9000000 },
    { id: 9, name: "Himachal Pradesh", population: 6864602, literacyRate: 82.80, annualBudget: 50000, gdp: 2000000 },
    { id: 10, name: "Jharkhand", population: 32988134, literacyRate: 66.41, annualBudget: 110000, gdp: 4500000 },
    { id: 11, name: "Karnataka", population: 61095297, literacyRate: 75.36, annualBudget: 275000, gdp: 18000000 },
    { id: 12, name: "Kerala", population: 33406061, literacyRate: 94.00, annualBudget: 150000, gdp: 12000000 },
    { id: 13, name: "Madhya Pradesh", population: 72626809, literacyRate: 69.32, annualBudget: 240000, gdp: 10000000 },
    { id: 14, name: "Maharashtra", population: 112374333, literacyRate: 82.34, annualBudget: 340000, gdp: 35000000 },
    { id: 15, name: "Manipur", population: 2855794, literacyRate: 79.85, annualBudget: 32000, gdp: 600000 },
    { id: 16, name: "Meghalaya", population: 2966889, literacyRate: 75.48, annualBudget: 30000, gdp: 500000 },
    { id: 17, name: "Mizoram", population: 1097206, literacyRate: 91.33, annualBudget: 25000, gdp: 400000 },
    { id: 18, name: "Nagaland", population: 1978502, literacyRate: 79.55, annualBudget: 27000, gdp: 500000 },
    { id: 19, name: "Odisha", population: 41974218, literacyRate: 72.87, annualBudget: 200000, gdp: 8000000 },
    { id: 20, name: "Punjab", population: 27743338, literacyRate: 75.84, annualBudget: 180000, gdp: 11000000 },
    { id: 21, name: "Rajasthan", population: 68548437, literacyRate: 66.11, annualBudget: 225000, gdp: 14000000 },
    { id: 22, name: "Sikkim", population: 610577, literacyRate: 81.42, annualBudget: 15000, gdp: 200000 },
    { id: 23, name: "Tamil Nadu", population: 72147030, literacyRate: 80.09, annualBudget: 300000, gdp: 22000000 },
    { id: 24, name: "Telangana", population: 35003674, literacyRate: 72.80, annualBudget: 290000, gdp: 15000000 },
    { id: 25, name: "Tripura", population: 3673917, literacyRate: 87.22, annualBudget: 25000, gdp: 700000 },
    { id: 26, name: "Uttar Pradesh", population: 199812341, literacyRate: 67.68, annualBudget: 350000, gdp: 25000000 },
    { id: 27, name: "Uttarakhand", population: 10086292, literacyRate: 78.82, annualBudget: 60000, gdp: 3000000 },
    { id: 28, name: "West Bengal", population: 91276115, literacyRate: 76.26, annualBudget: 310000, gdp: 16000000 }
];


app.get("/", (req, res) => {
    res.send("This is the home page of the website")
})

//1. All states detail
app.get("/states", (req, res) => {
    res.status(200).json(states);
})

//2. 
app.get("/states/id/:id", (req, res) => {
    const stateID = Number(req.params.id);
    const state = states.find(u => u.id === stateID);
    if (!state) { return res.status(404).json({ message: "state not found" }) }

    res.status(200).json(state);
});

//3. highest GDP state
app.get("/states/highest-gdp", (req, res) => {
    const high = [...states].sort((a, b) => b.gdp - a.gdp);
    res.status(200).json(high[0]);
})



//4. POST a new states
app.post("/states", (req, res) => {
    const state = {
        id: states.length + 1,
        name: req.body.name,
        population: req.body.population,
        literacyRate: req.body.literacyRate,
        annualBudget: req.body.annualBudget,
        gdp: req.body.gdp
    }

    states.push(state);

    res.status(200).json({
        message: "user Created",
        user: state
    });
});



//5. PUT (replace the entire state record by id)
app.put("/states/id/:id", (req, res) => {
    const stateID = Number(req.params.id);
    const index = states.findIndex(u => u.id === stateID);

    if (index === -1) {
        return res.status(404).json({ message: "state not found" });
    }

    states[index] = req.body;
    res.status(200).json({
        message: "state replaced successfully",
        state: states[index]
    })
})

//6. PUT (replace the annual budget value of a particular id)
app.put("/states/:id/budget", (req, res) => {
    const state = Number(req.params.id);
    const index = states.findIndex(u => u.id === state);

    if (index === -1) {
        return res.status(404).json({ message: "state not found" });
    }

    states[index].annualBudget = req.body.annualBudget;

    res.status(200).json({
        message: "annual budget replaced successfully",
        state: states[index]
    });
});

//7. PUT (replace the population value of a state)
app.put("/states/:id/population", (req, res) => {
    const state = Number(req.params.id);
    const index = states.findIndex(s => s.id === state);

    if (index === -1) { return res.status(404).json({ message: "state not found" }) };

    states[index].population = req.body.population;

    res.status(200).json({
        message: "replaced population successfully",
        state: states[index]
    })
})



//8. PATCH (update the literacy of a state)
app.patch("/states/:id/literacy", (req, res) => {
    const stateID = Number(req.params.id);
    const state = states.find(s => s.id === stateID);
    if (!state) {
        return res.status(404).json({ message: "state not found" })
    };

    Object.assign(state, req.body);
    // state.literacyRate = req.body.literacyRate;

    res.status(200).json({
        message: "state literacy rate updated successfully",
        state
    });
});

//9. PATCH (update only the gdp ofd te state)
app.patch("/states/:id/gdp", (req, res) => {
    const stateID = Number(req.params.id);
    const state = states.find(s => s.id === stateID);
    // console.log(state);                       //..just checking

    if (!state) {
        return res.status(404).json({ message: "state not found" });
    }

    Object.assign(state, req.body);
    // state.gdp = req.body.gdp;

    res.status(200).json({
        message: "state gpe updated",
        state
    })
})

//10. PATCH (update any state field without updating the entire object.) 
app.patch("/states/:id", (req, res) => {
    const stateID = Number(req.params.id);
    const state = states.find(s => s.id === stateID);

    if (!state) {
        return res.status(404).json({
            message: "state not found"
        });
    };

    Object.assign(state, req.body);

    res.status(200).json({
        message: "state updated successfully",
        state
    })
})



// 11. Delete a state by id
app.delete("/states/:id", (req, res) => {
    const index = states.findIndex(s => s.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "state not found" })
    };

    states.splice(index, 1);
    res.status(200).json({
        message: "State deleted successfully"
    })
})

//12. Delete by state name
app.delete("/states/name/:stateName", (req, res) => {
    const index = states.findIndex(
        s => s.name.toLowerCase() === req.params.stateName.toLowerCase()
    );

    if (index === -1) {
        return res.status(404).json({ message: "state not found" })
    };

    states.splice(index, 1)

    res.status(200).json({
        message: "State deleted successfully"
    })
})


//13. Delete state where literacy rate is less than a given value
app.delete("/states/low-literacy/:percentage", (req, res) => {
    const percentage = req.params.percentage;

    let deleteCount = 0;
    for (let i = 0; i < states.length; i++) {
        if (states[i].literacyRate < percentage) {
            states.splice(i, 1);
            deleteCount++;
            i--;
        }
    }

    res.status(200).json({
        message: `delete state with literacy rate less than ${req.params.percentage}`,
        "delete_Count": deleteCount
    })
})








app.listen(3000, () => {
    console.log("server running at port 3000")
})