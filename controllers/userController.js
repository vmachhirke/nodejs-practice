import express from "express";
import User from "../models/usereModule.js";
import validateUser from "../validators/userValidator.js";
import bcryct from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();


router.post("/rgistar",validateUser , async(req , res)=>{
    try{
        
        const userRespons = req.body;
        if(!userRespons){
            return res.status(400).json({massage:"data not fouend"})
        }

        const password = await bcryct.hash(userRespons.password , 10)
        if(!password){
            return res.status(400).json({massage:"not fouend"})
        }

        const rgistration = await User.create({...userRespons,
        password: password})

        console.log(rgistration)
        res.send(rgistration)

    }catch(error){
         console.error("🔥 REGISTER ERROR:", error);
        res.status(500).json({
            massage:"invelied data"
        })
    }
})

router.post("/login", async(req , res)=>{
    try{
        const {email , password}=req.body;
        const user =  await User.findOne({email})
        if(!email){
            return res.status(400).json({massage:"invalid credantical"})
        }
        const match = await bcryct.compare(password , user.password);
        if(!match){
            return res.status(400).json({massage:"invalid data"})
        }

        const token = jwt.sign(
            { id: user.userName, email: user.email },   // payload (kya store karna hai)
            process.env.JWT_SECRET,                 // secret key
            { expiresIn:"1h" }   // expiry
            );
         res.cookie("token",token);
        res.json({ success: true, message: "Login successful", token });
        console.log(token)
        console.log("usre login")
    }catch(error){
        console.log(error)
        res.send(error)
    }
    

})
export default router