require("dotenv").config();
const mongoose = require('mongoose');
async function connectDB() {
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("data base is connected successfully");
    }
    catch(error){
        console.log("data base is not connected");
    }
}
module.exports=connectDB;