const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    phone: { type: String, required: true },
    otp_code: { type: String, required: true },
    used: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: Number(process.env.OTP_EXPIRE_TIME), // 2 دقیقه
    },
  },
  { versionKey: false },
);

schema.index({ phone: 1 });

module.exports = mongoose.model("otp", schema);
