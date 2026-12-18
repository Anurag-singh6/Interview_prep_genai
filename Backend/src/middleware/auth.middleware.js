const jwt = require("jsonwebtoken");
const { isBlacklisted } = require("../config/redis");

async function authenticate(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const blacklisted = await isBlacklisted(decode.jti);
    if (blacklisted) {
      return res.status(401).json({ error: "Token has been revoked" });
    }

    req.user = decode;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = { authenticate };
