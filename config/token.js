require("dotenv").config();
const jwt=require("jsonwebtoken");
async function genrateToken(userId){
    try{
      const token=await jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"});
      return token;
    }
    catch(error){
        console.log(error)
    }
}
module.exports=genrateToken;