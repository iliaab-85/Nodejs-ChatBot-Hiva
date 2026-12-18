const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    coins: { type: mongoose.Schema.Types.Int32, default: 30 },
    phone: { type: String, required: true },
    role: { type: String, enum: ["ADMIN", "USER"], default: "USER" },
  },
  { timestamps: true, versionKey: false },
);

module.exports = mongoose.model("user", schema);
