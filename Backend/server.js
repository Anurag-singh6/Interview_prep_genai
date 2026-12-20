require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/database");
// const {resume, selfDescription, jobDescription} = require("./src/services/temp")
// const genrateinterviewReport = require("./src/services/ai.service");

const port = Number(process.env.PORT) || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}.`);
});

connectDB();
// genrateinterviewReport(resume, selfDescription, jobDescription)
