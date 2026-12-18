require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

(async () => {
  try {
    await mongoose.connect(process.env.LOCAL_MONGO_URI);
    console.log("MongoDB Successfully Connected");

    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
