const userModel = require("../models/user");
const aiModel = require("../models/aiModel");
const getUserInfo = require("../utils/getUserInfo");
const { isValidObjectId } = require("mongoose");

exports.removeUserCoins = async (req, res, next) => {
  /*
  try {
    const { model_id } = req.body || {};

    if (!model_id) {
      return next({ message: "invalid body", statusCode: 400 });
    }

    if (!isValidObjectId(model_id)) {
      return next({ message: "model_id is not valid", statusCode: 400 });
    }

    const model = await aiModel.findById(model_id);
    if (!model) {
      return next({
        message: "model-not-found",
        statusCode: 404,
      });
    }

    const decreaseCoins = model.coins_require;

    const userInfo = await userModel.findByIdAndUpdate(
      req.user._id,
      {
        $inc: { coins: -decreaseCoins },
      },
      { returnDocument: "after" },
    );

    res.json(userInfo);
  } catch (err) {
    return next(err);
  }
    */
};

exports.getMe = async (req, res, next) => {
  try {
    const userInfo = await getUserInfo(req.user._id);
    if (!userInfo) {
      return next({ message: "user Not Found", statusCode: 404 });
    }
    res.json(userInfo);
  } catch (err) {
    return next(err);
  }
};
