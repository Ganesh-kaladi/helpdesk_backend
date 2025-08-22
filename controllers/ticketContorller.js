const Agentsuggestion = require("../model/agentSuggectionModel");
const Article = require("../model/articleModel");
const Audit = require("../model/auditLogModel");
const Ticket = require("../model/ticketModel");
const User = require("../model/userModel");
const catchAsync = require("../utils/catchAsync");
const {
  clasifyCategory,
  findMatchedArticles,
} = require("../utils/usefulFunctions");

const give_random = (agentList) => {
  const random_num = Math.floor(Math.random() * agentList.length);
  return agentList[random_num];
};

async function createAuditLog({ ticketId, actor, action }) {
  const traceId = Date.now();
  const data = { ticketId, actor, action, traceId: traceId };
  const audit = await Audit.create(data);
  return audit;
}

// async function updateAuditLog({ ticketId, actor, action }) {
//   return async () => {
//     const data = { actor, action };
//     const audit = await Audit.findByIdAndUpdate(ticketId, data, {
//       runValidators: true,
//       new: true,
//     });
//     console.log(audit);
//     return audit;
//   };
// }

async function agenticTriage(ticket) {
  const text = `${ticket.title.toLowerCase()} ${ticket.description.toLowerCase()}`;
  //find category
  let category = clasifyCategory(text);

  //find kb article error
  const articles = await Article.find({ status: "published" });

  const { article_ids, draftReply } = findMatchedArticles(
    articles,
    text,
    category
  );
  let confidence = 0.7;
  let autoResolved = false;
  if (confidence >= 0.6) {
    autoResolved = true;
  }
  return {
    ticketId: ticket._id,
    predictedCategory: category,
    draftReply,
    autoClosed: autoResolved,
    confidence,
    articleIds: article_ids,
  };
}

exports.craeteTicket = catchAsync(async (req, res, next) => {
  const { title, description } = req.body;
  const createdBy = req.user._id;
  const data = {
    title,
    description,
    createdBy,
  };

  //createdBy assignee agentSuggestionId
  const ticket = await Ticket.create(data);
  const auditLog = await createAuditLog({
    ticketId: ticket._id,
    actor: "user",
    action: "TICKET_CREATED",
  });

  const {
    ticketId,
    predictedCategory,
    draftReply,
    autoClosed,
    confidence,
    articleIds,
  } = await agenticTriage(ticket);

  if (predictedCategory === "other") {
    const agentSuggestion = await Agentsuggestion.create({
      ticketId,
      predictedCategory,
      draftReply: "Assigned to agent. Waiting for agent response.",
      autoClosed: false,
      confidence: 0.4,
      articleIds,
    });

    const agentList = await User.find({ role: "agent" }).select("_id ");
    const assigneeID = await give_random(agentList);
    //ticket
    ticket.status = "waiting_human";
    ticket.category = predictedCategory;
    ticket.agentSuggestionId = agentSuggestion._id;
    ticket.assignee = assigneeID._id;
    await ticket.save();

    //audit log
    auditLog.actor = "agent";
    auditLog.action = "ASSIGNED_TO_HUMAN";
    await auditLog.save();
    return res.status(200).json({
      status: "success",
      data: {
        ticket,
      },
    });
  }
  const agentSuggestion = await Agentsuggestion.create({
    ticketId,
    predictedCategory,
    draftReply,
    autoClosed,
    confidence,
    articleIds,
  });

  //ticket
  ticket.status = "closed";
  ticket.category = predictedCategory;
  ticket.agentSuggestionId = agentSuggestion._id;
  await ticket.save();

  //audit log
  auditLog.actor = "system";
  auditLog.action = "AUTO_CLOSED";
  await auditLog.save();
  res.status(200).json({
    status: "success",
    data: {
      ticket,
    },
  });
});

exports.getAllTickets = catchAsync(async (req, res, next) => {
  const ticket = await Ticket.find({ createdBy: req.user._id })
    .populate({
      path: "agentSuggestionId",
      select: "draftReply confidence",
    })
    .populate({ path: "assignee", select: "name" })
    .sort("-createdAt");
  res.status(200).json({
    status: "succes",
    data: {
      ticket,
    },
  });
});

exports.assigneeTo = catchAsync(async (req, res, next) => {
  const ticket = await Ticket.findById(req.params.id);
  const agentList = await User.find({ role: { $ne: "user" } }).select("_id ");
  const assigneeID = await give_random(agentList);
  ticket.assignee = assigneeID._id;
  ticket.status = "triaged";
  await ticket.save();

  const audit = await Audit.findOne({ ticketId: req.params.id });
  audit.actor = "user";
  audit.action = "ASSIGNED_TO_HUMAN";
  await audit.save();
  res.status(200).json({
    status: "success",
    data: {
      ticket,
    },
  });
});

exports.getTicket = catchAsync(async (req, res, next) => {
  const ticket = await Ticket.findById(req.params.id)
    .populate("agentSuggestionId")
    .populate("createdBy")
    .populate("assignee");

  res.status(200).json({
    status: "success",
    data: {
      ticket,
    },
  });
});
