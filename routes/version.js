const express = require("express");
const versionController = require("../controllers/version");
const { normalLimiter } = require("../middlewares/requestLimiter");

const router = express.Router();

router
  .route("/:version")
  .get(normalLimiter, versionController.isVersionNeedUpdate);

module.exports = router;
