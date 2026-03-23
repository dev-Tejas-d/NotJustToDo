import mongoose from "mongoose";

let connectToDb = async ()=>{
    await mongoose.connect(process.env.DB_URL)
    console.log("MongoDb is connected");
}

export default connectToDb;