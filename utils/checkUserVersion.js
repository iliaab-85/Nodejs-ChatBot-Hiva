const forceUpdateModel = require("../models/forceUpdate");

module.exports = async (version) => {
  const userVersion = await forceUpdateModel.findOne({
    version_code: version,
  });

  if (!userVersion) {
    return { errorResponse: { message: "version not found", statusCode: 404 } };
  }

  const versions = await forceUpdateModel.find({
    version_code: { $gt: version },
  });

  if (!versions.length) {
    return {
      response: {
        message: "no new version available",
        detail: "up-to-date",
      },
    };
  }

  let mustUpdate = false;
  let versionDescription = "";
  for (let i = 0; i < versions.length; i++) {
    if (versions[i].require_to_update) {
      mustUpdate = true;
      versionDescription = versions[i].description;
      break;
    }
    versionDescription = versions[i].description;
  }
  return { mustUpdate, versionDescription };
};
