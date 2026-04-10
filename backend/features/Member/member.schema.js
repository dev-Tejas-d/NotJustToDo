import mongoose from "mongoose";

let memberSchema = mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    friendId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
});


let memberModel = mongoose.model("Member", memberSchema);
export default memberModel;