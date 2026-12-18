const express = require("express");
const otpController = require("../controllers/otp");
const { otpLimiter } = require("../middlewares/requestLimiter");

const router = express.Router();

router.route("/").post(otpLimiter, otpController.sendOtp);

module.exports = router;
