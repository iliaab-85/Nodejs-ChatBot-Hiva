const otpModel = require("../models/otp");
const loginValidator = require("../validators/login");
const checkOtpExpireTime = require("../utils/otpExpireTime");
const sendOtpCode = require("../utils/sendOtpCode");

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */

exports.sendOtp = async (req, res, next) => {
  try {
    const { phone } = req.body || {};

    if (!phone) {
      return next({ message: "invalid body", statusCode: 400 });
    }

    const validator = loginValidator({ phone });
    if (validator !== true) {
      return next({ message: validator, statusCode: 400 });
    }

    //* return false if OTP Time Not Expire && true if OTP time Expire
    const checkOtpResult = await checkOtpExpireTime(phone);
    if (!checkOtpResult) {
      return next({
        message: "Please wait before requesting another OTP",
        statusCode: 429,
      });
    }

    const otpCode = Math.floor(10000 + Math.random() * 90000);

    //* send otp
    const otpResult = await sendOtpCode(phone, otpCode);
    console.log(otpResult);
    if (otpResult.success === false) {
      return next({ message: "something went wrong", statusCode: 400 });
    }

    await otpModel.findOneAndUpdate(
      { phone },
      {
        otp_code: otpCode,
        createdAt: Date.now(),
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );

    res.status(200).json({ message: "otp code Successfully sent" });
  } catch (err) {
    return next(err);
  }
};
