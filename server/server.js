const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://20255221_db_user:DdO3Y6cPFpSVhwRQ@aptechprojects.ns4ubnz.mongodb.net/aptech?retryWrites=true&w=majority&appName=AptechProjects")
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(console.error);


const userSchema = new mongoose.Schema({
    fullname: String,
    email: String,
    password: String,
});

const User = mongoose.model("registration", userSchema, "registration");


app.post("/register", async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json({ message: "User registration successful.", user });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});


app.listen(5000, () => console.log("Server running on port 5000"));