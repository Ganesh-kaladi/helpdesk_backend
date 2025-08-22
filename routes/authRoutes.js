const express = require("express");
const {
  signUp,
  login,
  getMe,
  authentication,
} = require("../controllers/authController");

const router = express.Router();

router.post("/sign-up", signUp);
router.post("/login", login);
router.get("/get-me", authentication, getMe);

module.exports = router;
