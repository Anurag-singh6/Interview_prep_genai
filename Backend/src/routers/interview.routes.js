const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middleware/file.middleware");

const interviewRouter = express.Router();

interviewRouter.post(
  "/",
  authMiddleware.authenticate,
  upload.single("resume"),
  interviewController.generateinterviewReportController
);
interviewRouter.get(
  "/report/:interviewId",
  authMiddleware.authenticate,
  interviewController.getInterviewReportByIdController
);
interviewRouter.get(
  "/",
  authMiddleware.authenticate,
  interviewController.getAllinterviewReport
);
interviewRouter.post(
  "/resume/:interviewId",
  authMiddleware.authenticate,
  interviewController.generateResumepdfController
);

module.exports = interviewRouter;
