const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    sku: { type: String, required: true },
    description: { type: String },
    coins: { type: mongoose.Schema.Types.Int32, required: true },
    enabled: { type: Boolean, default: true },
    price: { type: String, required: true },
  },
  { timestamps: true, versionKey: false },
);

module.exports = mongoose.model("product_model", schema);
