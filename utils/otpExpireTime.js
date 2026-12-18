const otpModel = require("../models/otp");

/**
 *
 * @param {string} phone
 */

module.exports = async (phone) => {
  const existingOtp = await otpModel.findOne({ phone });

  if (existingOtp) {
    const now = Date.now();
    const created = new Date(existingOtp.createdAt).getTime();

    const diff = now - created;

    if (diff < Number(process.env.OTP_EXPIRE_TIME) * 1000) {
      return false;
    } else {
      await otpModel.deleteOne({ phone });
      return true;
    }
  }
  return true;
};
