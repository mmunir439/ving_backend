const mongoose=require("mongoose");
const userSchema = new mongoose.Schema({
  fullName:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  password:{
    type:String,
  },
  mobile:{
    required:true,
    type:String
  },
  role:{
    type:String,
    required:true,
    enum:["user","customer","deliveryBoy"]
  }
},{timestamps:true});
const User = mongoose.model('User', userSchema);