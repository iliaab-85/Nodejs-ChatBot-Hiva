const productModel = require("../models/productModel");
// const getUserInfo = require("../utils/getUserInfo");

/*

exports.getUserCoins = async (req, res, next) => {
  try {
    const userInfo = await getUserInfo(req.user._id);
    if (!userInfo) {
      return next({ message: "user Not Found", statusCode: 404 });
    }

    res.json(userInfo.coins);
  } catch (err) {
    return next(err);
  }
};

*/

exports.getAll = async (req, res, next) => {
  const models = await productModel.find({ enabled: true });
  res.json(models);
};
