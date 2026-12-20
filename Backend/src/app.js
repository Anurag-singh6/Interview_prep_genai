const express = require("express");
const morgan = require("morgan");
const cookiePraser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routers/auth.routes");
const interviewRouter = require("./routers/interview.routes");

const app = express();

//middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(cookiePraser());
app.use(cors({ origin: process.env.FRONTEND_URI || "http://localhost:5173", credentials: true }));

//api
app.get('/', (req, res) => {
  res.send('Welcome to the Interview Preparation AI API');
});
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;
