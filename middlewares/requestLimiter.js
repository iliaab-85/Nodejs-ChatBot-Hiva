const { rateLimit, MINUTE } = require("express-rate-limit");

const commonOptions = {
  standardHeaders: "draft-8",
  legacyHeaders: false,
};

exports.loginLimiter = rateLimit({
  ...commonOptions,
  windowMs: 15 * MINUTE,
  limit: 5,
});

exports.otpLimiter = rateLimit({
  ...commonOptions,
  windowMs: 5 * MINUTE,
  limit: 3,
});

exports.aiLimiter = rateLimit({
  ...commonOptions,
  windowMs: 1 * MINUTE,
  limit: 20,
});

exports.productLimiter = rateLimit({
  ...commonOptions,
  windowMs: 2 * MINUTE,
  limit: 10,
});

exports.normalLimiter = rateLimit({
  ...commonOptions,
  windowMs: 1 * MINUTE,
  limit: 100,
});

exports.userInfoLimiter = rateLimit({
  ...commonOptions,
  windowMs: 5 * MINUTE,
  limit: 15,
});
