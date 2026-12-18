module.exports = (req, res, next) => {
  const platform = req.headers["x-platform"];

  if (!platform) {
    return next({
      message: "Platform header is required",
      details: "platform-required",
      statusCode: 400,
    });
  }

  if (platform !== "android") {
    return next({
      message: "Platform header invalid",
      details: "platform-invalid",
      statusCode: 400,
    });
  }
  next();
};
