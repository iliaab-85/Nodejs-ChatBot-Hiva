const productModel = require("../models/productModel");

module.exports = async (sku) => {
  try {
    const productInfo = await productModel.findOne({ sku });
    if (!productInfo) return false;
    return productInfo;
  } catch (err) {
    return err;
  }
};
