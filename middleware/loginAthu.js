import jwt from "jsonwebtoken";
import User from "../models/usereModule";


export const varify = ( async (req , res , next)=>{
    try{
        const token = res.cookies;
        if(!token){
            res.status(401).json({massage:"invalid"})
        }
        const payload =  await jwt.varify(token ,  process.env.JWT_SECRET)
        const {userName} = payload;
        const result = User.finOne({userName})
        if(!result){
            res.status(401).json({massage:"not fouend"})
        }
        next()
    }catch(error){
        res.status(400).json({massage:"Invalid creadencial"});
        console.log(error)
    }
})