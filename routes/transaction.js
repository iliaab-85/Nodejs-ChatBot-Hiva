const express = require("express");
const transactionController = require("../controllers/transaction");
const auth_MW = require("../middlewares/auth");
const { productLimiter } = require("../middlewares/requestLimiter");

const router = express.Router();

router
  .route("/coins")
  .post(productLimiter, auth_MW, transactionController.coinsPurchase);

module.exports = router;
