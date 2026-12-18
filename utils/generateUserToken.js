const jwt = require("jsonwebtoken");

module.exports = (user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1y",
  });

  return token;
};
