const express = require("express");
const aiModelController = require("../controllers/aiModel");
const { normalLimiter } = require("../middlewares/requestLimiter");

const router = express.Router();

router.route("/").get(normalLimiter, aiModelController.getAll);

module.exports = router;
