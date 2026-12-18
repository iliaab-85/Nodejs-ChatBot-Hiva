// Auth middleware: verifies JWT, loads user, and attaches user data to req
const jwt = require("jsonwebtoken");
const userModel = require("../models/user");

module.exports = async (req, res, next) => {
  try {
    // Extract and validate Authorization header format: "Bearer <token>"
    const authHeader = req.header("Authorization")?.split(" ");
    if (authHeader?.length !== 2) {
      return next({ message: "Access Denied", statusCode: 403 });
    }

    const token = authHeader[1]; // JWT token
    const jwtPayload = jwt.verify(token, process.env.JWT_SECRET); // decode & verify token

    // Fetch user and exclude android_id for security
    const user = await userModel.findById(jwtPayload.id).lean();
    if (!user) {
      return next({ message: "user Not Found", statusCode: 404 });
    }

    req.user = user; // attach user to request
    return next(); // continue to next middleware
  } catch (err) {
    if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
      return next({
        message: "The token is invalid or expired",
        statusCode: 403,
        details: "invalid-expired",
      });
    }
    // Handle invalid or expired token
    return next(err);
  }
};
