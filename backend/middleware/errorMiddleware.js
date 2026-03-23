import AppError from "../utils/appError.js";

const errorMiddleware = (err, req, res, next) => {
  console.error("ERROR 💥:", err);

   if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    console.log(field);
    const value = err.keyValue[field];

    err = new AppError(`${field} "${value}" already exists`, 400);
  }

  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  res.status(err.statusCode).json({
    success: false,
    status: err.status,
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default errorMiddleware;