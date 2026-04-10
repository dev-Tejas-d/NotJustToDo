import todoModel from "./ToDo.schema.js";

export default class ToDoRepository {
  async addTodo(todoDetail) {
    let newTodo = new todoModel(todoDetail);
    await newTodo.save();
    return "todo added successfully";
  }

  async getTodos() {
    let todos = await todoModel.find();
    return todos;
  }

  async getTodoByUserId(userId){
    console.log(userId);
    let todos = await todoModel.find({userId});
    return todos;
  }

  async deleteTodos(id){
    let todo = await todoModel.findByIdAndDelete(id);
    return todo;
  }

  //TODO:--> Update todo

}
