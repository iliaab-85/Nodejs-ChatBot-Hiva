require("dotenv").config()
const mongoose = require("mongoose");
const AIModel = require("./models/aiModel");
const data = require("./models/model.json");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

//   await AIModel.deleteMany({});
  await AIModel.insertMany(data);

  console.log("Done");
  process.exit(0);
})();