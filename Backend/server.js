require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/database");
// const {resume, selfDescription, jobDescription} = require("./src/services/temp")
// const genrateinterviewReport = require("./src/services/ai.service");

app.listen(() => {
  console.log("Server running.");
});

connectDB();
// genrateinterviewReport(resume, selfDescription, jobDescription)
