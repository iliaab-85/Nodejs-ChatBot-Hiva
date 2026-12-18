const productModel = require("../models/productModel");
const transactionModel = require("../models/transaction");
const { isValidObjectId } = require("mongoose");
const userModel = require("../models/user");
const checkPurchaseIsValid = require("../utils/checkPurchaseIsValidRequest");
const consumePurchase = require("../utils/consumePurchaseRequest");

exports.coinsPurchase = async (req, res, next) => {
  try {
    const { product_id, purchase_token, productModel_id } = req.body || {};

    if (!product_id || !purchase_token || !productModel_id) {
      return next({ message: "invalid body", statusCode: 400 });
    }

    if (!isValidObjectId(productModel_id)) {
      return next({ message: "productModel_id is not valid", statusCode: 400 });
    }
    const baseUrl = "https://pardakht.cafebazaar.ir/devapi/v2/api";

    const { validPurchaseResponse, validPurchaseStatus } =
      await checkPurchaseIsValid(baseUrl, product_id, purchase_token);

    if (validPurchaseStatus === 200) {
      const model = await productModel.findById(productModel_id);
      if (!model) {
        return next({
          message: "productModel-not-exists",
          statusCode: 404,
        });
      }

      const source = validPurchaseResponse.developerPayload;

      //* consume purchase

      const { consumeResponse, consumeStatus } = await consumePurchase(
        baseUrl,
        purchase_token,
      );

      if (consumeStatus === 200) {
        await transactionModel.create({
          user_id: req.user._id,
          purchase_token,
          source,
          productModel_id,
        });

        //* add coins to user
        const coins = await model.coins;

        const user = await userModel.findByIdAndUpdate(
          req.user._id,
          {
            $inc: { coins },
          },
          { returnDocument: "after" },
        );

        return res.json(user);
      }

      return res.status(consumeStatus).json(consumeResponse);
    }
    return res.status(validPurchaseStatus).json(validPurchaseResponse);
  } catch (err) {
    console.log(err);
    return next(err);
  }
};
