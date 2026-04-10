import UserRepository from "./user.repository.js";
import catchAsync from "../../utils/catchAsync.js";
import AppError from "../../utils/appError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export default class UserController {
  constructor() {
    this.userRepo = new UserRepository();
  }

  registration = catchAsync(async (req, res, next) => {
    const userData = req.body;

    let emailAlreadyExist = await this.userRepo.findUserByEmail(userData.email);

    if (emailAlreadyExist) {
      throw new AppError("Email already exist", 409);
    }

    let hashedPassword = await bcrypt.hash(userData.password, 12);

    userData.password = hashedPassword;

    let result = await this.userRepo.registration(userData);

    if (!result) {
      res.status(400).json({
        success: false,
        message: "Something went wrong",
      });
    }

    res.status(200).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  });

  login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError("Email and password required", 400);
    }

    const user = await this.userRepo.findUserByEmail(email);

    if (!user) throw new AppError("User not found, please register", 404);
    let matchPass = await bcrypt.compare(password, user.password);

    if (!matchPass) throw new AppError("Wrong password!", 401);

    let result = await this.userRepo.login({ email, password });

    let token = jwt.sign({userId: user._id, userRole:user.role}, process.env.JWT_KEY, {expiresIn:'1hr'})

    if (!result) {
      res.status(400).json({
        success: false,
        message: "Something went wrong",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
      token
    });
  });
}
