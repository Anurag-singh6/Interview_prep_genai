const pdfParse = require("pdf-parse");
const {genrateinterviewReport, generateResumepdf} = require("../services/ai.service");
const interviewModel = require("../models/interview.report.model");

const generateinterviewReportController = async (req, res) => {
  const resumeText = (
    await new pdfParse.PDFParse(Uint8Array.from(req.file.buffer)).getText()
  ).text;
  const { selfDescription, jobDescription } = req.body;

  const interviewReprtByAi = await genrateinterviewReport({
    resume: resumeText,
    selfDescription,
    jobDescription,
  });
  const interviewReport = await interviewModel.create({
    user: req.user.userID,
    resume: resumeText,
    selfDescription,
    jobDescription,
    ...interviewReprtByAi,
  });

  res.status(201).json({
    message: "Interview Report Generated Successfully",
    interviewReport,
  });
};

const getInterviewReportByIdController = async (req, res) => {
  const { interviewId } = req.params;

  const interviewReport = await interviewModel.findOne({
    _id: interviewId,
    user: req.user.userID,
  });

  if (!interviewReport) {
    return res.status(404).json({ message: "Interview reprt not found." });
  }
  res.status(200).json({message: "Interview report fetched successfully.", interviewReport})
};

const getAllinterviewReport = async (req, res) => {
  const interviewReports = await interviewModel.find({user: req.user.userID}).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");
  res.status(200).json({message: "Interview reports fetched successfully.", interviewReports});
}

const generateResumepdfController = async (req, res) => {
  const {interviewId} = req.params;
  const interviewReport = await interviewModel.findOne({_id: interviewId, user: req.user.userID});  
  if(!interviewReport) {
    return res.status(404).json({message: "Interview report not found."});
  }
  const {resume, selfDescription, jobDescription} = interviewReport;

  const pdfBuffer = await generateResumepdf({resume, selfDescription, jobDescription});

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=resume_${interviewId}.pdf`);
  res.send(pdfBuffer);
}

module.exports = { generateinterviewReportController, getInterviewReportByIdController, getAllinterviewReport, generateResumepdfController };
