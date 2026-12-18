const express = require("express");
const userController = require("../controllers/user");
const auth_MW = require("../middlewares/auth");
const { userInfoLimiter } = require("../middlewares/requestLimiter");

const router = express.Router();

router.route("/me").get(userInfoLimiter, auth_MW, userController.getMe);

// router.route("/remove_coins").post(auth_MW, userController.removeUserCoins);

module.exports = router;
