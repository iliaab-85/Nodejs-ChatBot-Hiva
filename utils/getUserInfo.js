const userModel = require("../models/user");

module.exports = async (user_id) => {
  try {
    const user = await userModel.findById(user_id);
    if (!user) return false;
    return user;
  } catch (err) {
    return err;
  }
};
