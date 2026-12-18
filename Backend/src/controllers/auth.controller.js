const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { addToBlacklist } = require("../config/redis");

/*
 * @route POST /api/auth/register
 * @description register a new user
 * @acess public
 */
async function userRegister(req, res) {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: "All Fields Required." });
  }
  const isALreadyUser = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  if (isALreadyUser) {
    return res.status(400).json({
      message: "Account already exists with this email address and username.",
    });
  }
  const hashPassword = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    username,
    email,
    password: hashPassword,
  });
  const token = jwt.sign(
    { userID: user._id, username: user.username, jti: crypto.randomUUID() },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token);
  res.status(201).json({
    message: "User Register Successfully.",
    user: {
      userID: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

async function userLogin(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json("Email and Password Required For Login.");
  }
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json("Invaild email and password.");
  }
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.status(400).json({ message: "Incorrect Password." });
  }
  const token = jwt.sign(
    { userID: user._id, username: user.username, jti: crypto.randomUUID() },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token);
  res.status(200).json({
    message: "User Login Successfully.",
    User: {
      userID: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

async function userLogout(req, res) {
  const decode = req.user;
  if (!decode || !decode.jti || !decode.exp) {
    return res.status(400).json({ message: "Invalid token format." });
  }

  const currentTime = Math.floor(Date.now() / 1000);
  const ttl = decode.exp - currentTime;
  if (ttl > 0) {
    await addToBlacklist(decode.jti, ttl);
  }

  res.clearCookie("token");
  return res.status(200).json({ message: "Logout Successfully" });
}

async function getMeController(req, res) {
  const user = await userModel.findById(req.user.userID);
  res.status(200).json({
    message: "User Details Fetched Successfully",
    user: { userID: user._id, username: user.username, enail: user.email },
  });
}

module.exports = { userRegister, userLogin, userLogout, getMeController };
