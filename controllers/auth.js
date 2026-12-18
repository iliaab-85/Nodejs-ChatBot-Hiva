const userModel = require("../models/user");
const otpModel = require("../models/otp");
const loginValidator = require("../validators/login");
const checkOtpExpireTime = require("../utils/otpExpireTime");
const userToken = require("../utils/generateUserToken");

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */

exports.login = async (req, res, next) => {
  try {
    const { otpCode, phone } = req.body || {};

    if (!otpCode || !phone) {
      return next({ message: "invalid body", statusCode: 400 });
    }

    //* return false if OTP Time Not Expire && true if OTP Time Expire
    const checkOtpResult = await checkOtpExpireTime(phone);
    if (checkOtpResult) {
      return next({
        message: "Please request another OTP",
        statusCode: 400,
      });
    }

    const updateResult = await otpModel.findOneAndUpdate(
      { phone, otp_code: otpCode, used: false },
      {
        used: true,
      },
      { returnDocument: "after" },
    );

    if (!updateResult) {
      return next({ message: "otp level failed", statusCode: 400 });
    }

    const user = await userModel.findOne({ phone }).lean();

    if (user) {
      const token = userToken(user);
      return res.json({ user, token });
    }

    const createUser = await userModel.create({ phone });
    const token = userToken(createUser);
    res.status(201).json({ user: createUser, token });
  } catch (err) {
    return next(err);
  }
};
