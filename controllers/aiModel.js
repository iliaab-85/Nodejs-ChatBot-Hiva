const aiModel = require("../models/aiModel");

exports.getAll = async (req, res, next) => {
  const models = await aiModel.find().sort({ sort_order: 1 });
  res.json(models);
};
