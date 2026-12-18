const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    model_name: { type: String, required: true },
    description: { type: String },
    bot_id: { type: String, required: true },
    coin_usage: { type: String, required: true }, // ai average coin usage string
    required_coin_balance: {
      type: mongoose.Schema.Types.Int32,
      required: true,
    },
    // coins_require: { type: mongoose.Schema.Types.Int32, required: true },
    image_url: { type: String },
    image_accept: { type: Boolean, required: true, default: false },
    file_accept: { type: Boolean, required: true, default: false },
    sort_order: {
      type: Number,
      required: true,
    },
    // ai attachment
  },
  { timestamps: true, versionKey: false },
);

module.exports = mongoose.model("AI_model", schema);
