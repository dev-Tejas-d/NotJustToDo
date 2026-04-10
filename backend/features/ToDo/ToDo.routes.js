import express from "express";
import TodoController from "./ToDo.controller.js";


let todoRoutes = express.Router();
let todoController = new TodoController();

todoRoutes.post('/', (req, res, next)=>{
    todoController.addToDo(req, res, next);
})

todoRoutes.get('/', (req, res, next)=>{
    todoController.getUserTodoList(req, res, next);
})


export default todoRoutes;
