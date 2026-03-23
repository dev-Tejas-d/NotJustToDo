import express from "express"
import connectToDb from "./config/connectToDb.js";
import dotenv from "dotenv"
dotenv.config();
import errorMiddleware from "./middleware/errorMiddleware.js";
import userRouter from "./features/user/user.routes.js";


let server = express();
server.use(express.json())

server.use("/api/user", userRouter);





server.listen(3001, ()=>{
    connectToDb();
    console.log("server running!")
})

server.use(errorMiddleware)