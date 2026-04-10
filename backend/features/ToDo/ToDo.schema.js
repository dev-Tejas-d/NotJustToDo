import mongoose from "mongoose";

const ToDoSchema = new mongoose.Schema({
    name:{type:String, required:true },
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
    setTime:{type:Number},
    projectId:{type:mongoose.Schema.Types.ObjectId, ref:"Project"}
},
{ timestamps: true },)


let todoModel = mongoose.model("todo", ToDoSchema);
export default todoModel;

