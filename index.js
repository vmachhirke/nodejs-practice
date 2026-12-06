import express from "express";
import main from "./config/db.js";
import dotenv from "dotenv";
import router from "./controllers/userController.js";
import cookieParser from "cookie-parser";

dotenv.config(); 
const app = express();
app.use(express.json());
app.use(cookieParser());

        
   app.use("/", router) 




await main()
app.listen(process.env.PORT , ()=>{
    console.log("port is conected")
}) 

