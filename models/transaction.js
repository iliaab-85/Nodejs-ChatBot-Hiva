const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, required: true },
    purchase_token: { type: String, required: true },
    source: { type: String, required: true },
    productModel_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product_model",
    },
  },
  { timestamps: true, versionKey: false },
);

module.exports = mongoose.model("transaction", schema);
