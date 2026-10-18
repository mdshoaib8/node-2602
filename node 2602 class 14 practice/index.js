const express = require('express');
const mongoose = require('mongoose'); // ✅ সহজ ও সঠিক Import
const app = express();

// JSON() MIDDLEWARE
app.use(express.json());

// DB CONNECTION
mongoose.connect("mongodb://md_shoaib:12345@ac-wmpfrdi-shard-00-00.hsvsadg.mongodb.net:27017,ac-wmpfrdi-shard-00-01.hsvsadg.mongodb.net:27017,ac-wmpfrdi-shard-00-02.hsvsadg.mongodb.net:27017/?ssl=true&replicaSet=atlas-6f54cd-shard-0&authSource=admin&appName=Cluster0")
    .then(() => {
        console.log("Database is connected.");
    })
    .catch((err) => {
        console.log(err.message);
    });

// SCHEMA
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            minLength: [5, "Solve length problem."]
        },
        email: {
            type: String,
            required: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        gender: {
            type: String,
            required: true,
            enum: ["male", "female", "other"]
        },
    },
    {
        timestamps: true
    }
);

// MODEL
const User = mongoose.model("User", userSchema);

// ROUTE & SAVE TO DB
app.post('/create', async (req, res) => {
    try {
        const { username, email, gender } = req.body;
        const newUser = new User({
            name: username,
            email: email,
            gender: gender
        });
        await newUser.save();

        res.status(201).json({
            message: "User created successfully!",
            data: newUser
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// SERVER RUNNING
app.listen(3000, () => {
    console.log("Server is running at port: 3000");
});