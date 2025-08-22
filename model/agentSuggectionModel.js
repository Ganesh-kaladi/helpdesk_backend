// _id, ticketId, predictedCategory, articleIds: string[], draftReply,
// confidence: number, autoClosed: boolean, modelInfo (provider, model,
// promptVersion, latencyMs), createdAt.

const mongoose = require("mongoose");

const agentSuggestionSchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
    },
    articleIds: {
      type: Array,
    },
    draftReply: {
      type: String,
    },
    confidence: {
      type: String,
    },
    autoClosed: {
      type: Boolean,
    },
    modelInfo: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Agentsuggestion = mongoose.model(
  "Agentsuggestion",
  agentSuggestionSchema
);

module.exports = Agentsuggestion;
