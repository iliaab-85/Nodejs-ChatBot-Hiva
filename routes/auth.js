const express = require("express");
const authController = require("../controllers/auth");
const { loginLimiter } = require("../middlewares/requestLimiter");

const router = express.Router();

router.route("/login").post(loginLimiter,authController.login);

module.exports = router;
