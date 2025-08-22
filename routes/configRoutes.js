const express = require("express");
const {
  authentication,
  authorizationRoles,
} = require("../controllers/authController");
const {
  getAllConfig,
  createConfig,
  updateConfig,
} = require("../controllers/configController");

const router = express.Router();

router.use(authentication, authorizationRoles("admin"));
router.route("/").get(getAllConfig).post(createConfig);
router.put("/:id", updateConfig);

module.exports = router;
