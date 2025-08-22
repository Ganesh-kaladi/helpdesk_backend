const express = require("express");
const {
  createArticle,
  getAllArticles,
  deleteArticle,
  updateArticle,
  getArticle,
} = require("../controllers/articleController");
const {
  authentication,
  authorizationRoles,
} = require("../controllers/authController");

const router = express.Router();

router.get("/", getAllArticles);

router.use(authentication, authorizationRoles("admin"));
router.post("/", createArticle);
router.route("/:id").delete(deleteArticle).put(updateArticle).get(getArticle);

module.exports = router;
