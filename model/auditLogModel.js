// _id, ticketId, traceId, actor in {system, agent, user}, action (e.g.,
// TICKET_CREATED, AGENT_CLASSIFIED, KB_RETRIEVED, DRAFT_GENERATED,
// AUTO_CLOSED, ASSIGNED_TO_HUMAN, REPLY_SENT), meta (JSON), timestamp.

const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
    },
    actor: {
      type: String,
      enum: ["system", "agent", "user"],
    },
    action: {
      type: String,
      enum: [
        "TICKET_CREATED",
        "AGENT_CLASSIFIED",
        "KB_RETRIEVED",
        "DRAFT_GENERATED",
        "AUTO_CLOSED",
        "ASSIGNED_TO_HUMAN",
        "REPLY_SENT",
      ],
    },
    traceId: {
      type: String,
    },
  },
  { timestamps: true }
);

const Audit = mongoose.model("Audit", auditLogSchema);

module.exports = Audit;
