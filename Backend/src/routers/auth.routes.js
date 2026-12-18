const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();
/*
 * @route POST /api/auth/register
 * @description Register a new User
 * @access Public
 */
router.post("/register", authController.userRegister);
/* POST /api/auth/login */
router.post("/login", authController.userLogin);
/* get /api/auth/logout */
router.get("/logout", authMiddleware.authenticate, authController.userLogout);
/* get /api/auth/getme */
router.get(
  "/getme",
  authMiddleware.authenticate,
  authController.getMeController
);

module.exports = router;
