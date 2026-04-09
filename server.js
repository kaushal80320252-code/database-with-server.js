const express = require("express");
const app = express();
const database = require("./database");

app.use(express.json());

// ✅ POST API (Insert Data)
app.post("/employees1", (req, res) => {
    const { name, sallary } = req.body;

    if (!name || !sallary) {
        return res.status(400).json({
            error: "Name and sallary are required"
        });
    }

    const sql = "INSERT INTO employees1 (name, sallary) VALUES (?, ?)";

    database.query(sql, [name, sallary], (err, result) => {
        if (err) {
            return res.status(500).json({
                error: "Database error",
                details: err
            });
        }

        res.status(201).json({
            message: "Data inserted successfully",
            id: result.insertId
        });
    });
});


// ✅ GET API (Fetch Data)
app.get("/employees1", (req, res) => {
    const sql = "SELECT * FROM employees1";

    database.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: "Database error",
                details: err
            });
        }

        res.status(200).json({
            message: "Data fetch successfully",
            data: result
        });
    });
});

app.listen(3000, () => {
    console.log("server is running ....");
});

