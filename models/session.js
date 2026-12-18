const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    session_id: { type: String, required: true },
    bot_id: { type: String, required: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  { versionKey: false, timestamps: true },
);

module.exports = mongoose.model("session", schema);
