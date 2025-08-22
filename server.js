const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const app = require("./app");
const mongoose = require("mongoose");

const mongo_uri = "mongodb://localhost:27017/helpdesk";

mongoose
  .connect(mongo_uri)
  .then(() => console.log(`DB connected...`))
  .catch((err) => {
    console.log(`💥 DB Connection Error... ${err}`);
  });

app.listen(8080, () => {
  console.log("server connected...");
});
