require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/database");
// const {resume, selfDescription, jobDescription} = require("./src/services/temp")
// const genrateinterviewReport = require("./src/services/ai.service");

app.listen(process.env.FRONTEND_URI || 3000, () => {
  console.log("Server running on port 3000.");
});

connectDB();
// genrateinterviewReport(resume, selfDescription, jobDescription)
