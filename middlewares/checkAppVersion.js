const forceUpdateModel = require("../models/forceUpdate");
const checkUserVersion = require("../utils/checkUserVersion");

/**
 * @param {import("express").Request} req
 *
 */

module.exports = async (req, res, next) => {
  try {
    const appVersion = Number(req.headers["x-app-version"]);

    if (!appVersion) {
      return next({
        message: "App version is required",
        details: "version-required",
        statusCode: 400,
      });
    }

    const { errorResponse, mustUpdate } = await checkUserVersion(appVersion);

    if (errorResponse) {
      //* version not found : { message: "version not found", statusCode: 404 }
      return next(errorResponse);
    }

    if (mustUpdate) {
      return next({
        message: "your version is old",
        details: "old-version",
        statusCode: 403,
      });
    }
    next();
  } catch (err) {
    return next(err);
  }
};
