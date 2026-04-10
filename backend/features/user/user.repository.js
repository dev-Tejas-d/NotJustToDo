import userModel from "./user.schema.js"


export default class UserRepository{

    async findUserByEmail(email){
        let user = await userModel.findOne({email});
        return user;
    }

    async registration(userData){
        let newUser = new userModel(userData);
        await newUser.save();
        return "registered successfully"
    }

    async login(userCred){
        let {email} = userCred
        let user = await userModel.findOne({email})
        return user;
r    }
}