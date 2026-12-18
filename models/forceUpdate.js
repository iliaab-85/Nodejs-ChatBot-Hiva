const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    version_code: { type: mongoose.Schema.Types.Int32, required: true },
    description: { type: String },
    require_to_update: { type: Boolean, required: true },
  },
  { versionKey: false },
);

module.exports = mongoose.model("force_update", schema);

//* 1.0.0 _ 1.0.1 _ 1.0.2 _ 1.1.0 _ 1.15.0 _ 2.0.0
