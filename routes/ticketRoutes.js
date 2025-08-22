const express = require("express");
const {
  authentication,
  authorizationRoles,
} = require("../controllers/authController");
const {
  craeteTicket,
  getAllTickets,
  assigneeTo,
  getTicket,
} = require("../controllers/ticketContorller");

const router = express.Router();

router.post("/", authentication, craeteTicket);
router.get("/", authentication, getAllTickets);
router.put("/:id/assign", authentication, assigneeTo);
router.get("/:id", authentication, getTicket);

module.exports = router;
