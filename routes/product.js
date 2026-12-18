const express = require("express");
const productController = require("../controllers/product");
const auth_MW = require("../middlewares/auth");

const router = express.Router();

router.route("/").get(productController.getAll);


module.exports = router;
