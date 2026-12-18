const checkUserVersion = require("../utils/checkUserVersion");

exports.isVersionNeedUpdate = async (req, res, next) => {
  try {
    const { version } = req.params;
    // const version = Number(req.headers["x-app-version"]);

    const { errorResponse, response, mustUpdate, versionDescription } =
      await checkUserVersion(Number(version));

    if (errorResponse) {
      //* version not found : { message: "version not found", statusCode: 404 }
      return next(errorResponse);
    }

    if (response) {
      //* up-to-date version
      return res.json(response);
    }

    return res.json({
      message: "update are available",
      mustUpdate,
      description: versionDescription,
    });
  } catch (err) {
    return next(err);
  }
};
