const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const multer = require("multer");
const checkAppVersion = require("./middlewares/checkAppVersion");
const checkPlatform = require("./middlewares/checkPlatform");
const { join } = require("node:path");
const authRouter = require("./routes/auth");
const otpRouter = require("./routes/otp");
const transactionRouter = require("./routes/transaction");
const userRouter = require("./routes/user");
const productRouter = require("./routes/product");
const aiModelRouter = require("./routes/aiModel");
const versionRouter = require("./routes/version");
const metisRouter = require("./routes/metisAi");

const app = express();

app.set("trust proxy", 1);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(morgan("combined"));
app.use(
  compression({
    filter: (req, res) => {
      if (
        req.path.startsWith("/metis/chat/message") ||
        req.path.startsWith("/chat/message")
      ) {
        return false;
      }

      return compression.filter(req, res);
    },
  }),
);
// app.use(checkPlatform);
// app.use(checkAppVersion);

app.use("/model_image", express.static(join(__dirname, "public/model_image")));

app.get("/", (req, res) => {
  res.json({ message: "test msg" });
});

app.use("/auth", authRouter);
app.use("/otp", otpRouter);
app.use("/transaction", transactionRouter);
app.use("/user", userRouter);
app.use("/product", productRouter);
app.use("/models", aiModelRouter);
app.use("/version", versionRouter);
app.use("/metis", metisRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Page Not Found" });
});

app.use((err, req, res, next) => {
  const response = {
    success: false,
    message: err.message || "Internal Server Error",
  };

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      ...response,
      details: err.code,
    });
  }

  if (err.details) {
    response.details = err.details;
  }

  res.status(err.statusCode || 500).json(response);
});

module.exports = app;
