import express from "express"
import connectToDb from "./config/connectToDb.js";
import dotenv from "dotenv"
dotenv.config();
import errorMiddleware from "./middleware/errorMiddleware.js";
import userRouter from "./features/user/user.routes.js";
import todoRoutes from "./features/ToDo/ToDo.routes.js";
import jwtAuth from "./middleware/jwtAuth.js";


let server = express();
server.use(express.json())

server.use("/api/user", userRouter);
server.use("/api/todos", jwtAuth, todoRoutes);


server.listen(3001, ()=>{
    connectToDb();
    console.log("server running!")
})

server.use(errorMiddleware)