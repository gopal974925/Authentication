const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/authentication")


const userSchema = new mongoose.Schema({
    userame:String,
    email:String,
    password:String,
    dob:Date
})

const User = mongoose.model("User",userSchema);
exports.User = User;