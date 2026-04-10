import ToDoRepository from "./ToDo.repository.js";
import catchAsync from "../../utils/catchAsync.js";
import AppError from "../../utils/appError.js";

export default class TodoController {
  constructor() {
    this.todoRepo = new ToDoRepository();
  }

  addToDo = catchAsync(async (req, res, next) => {
    let userId = req.userId;
    let todoDetail = req.body;
    todoDetail.userId = userId;
    let result = await this.todoRepo.addTodo(todoDetail);
    if (!result) {
      throw new AppError("Unable to create todo", 400);
    }
    res.status(202).json({ success: true, message: result });
  });

  addProjectTodo = catchAsync(async (req, res) => {
    let projectId = req.params.id;
    let userId = req.userId;
    let todoDetail = req.body;
    todoDetail.userId = userId;
    todoDetail.projectId = projectId;

    let result = await this.todoRepo.addTodo(todoDetail);
    if (!result) {
      throw new AppError("Unable to create todo", 400);
    }
    res.status(202).json({ success: true, message: result });
  });
  

  getTodo = catchAsync(async (req, res, next) => {
    let todos = await this.todoRepo.getTodos();
    if (!todos) {
      throw new AppError("Todo is empty", 404);
    }
    res.status(200).json({
      success: true,
      message: "Todos are retrived successfully",
      result: todos,
    });
  });

  getUserTodoList = catchAsync(async (req, res, next) => {
    let userId = req.userId;

    let result = await this.todoRepo.getTodoByUserId(
      { userId },
      { projectId: { $eq: null } },
    );

    if (!result) {
      throw new AppError("Todo list in empty!", 404);
    }
    res.status(200).json({
      success: true,
      message: "Todos are retrived successfully",
      result,
    });
  });
}
