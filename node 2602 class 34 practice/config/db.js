// commit message: configure mongoDB connection
const mongoose = require('mongoose');

async function connectDB() {
    const uri = 'mongodb+srv://md_shoaib:12345@cluster0.hsvsadg.mongodb.net/';
    await mongoose.connect(uri);
    console.log('MongoDB Connected');
}

module.exports = connectDB;
