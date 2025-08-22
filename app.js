const express = require("express");
const cors = require("cors");

const errorController = require("./controllers/errorController");
const authRoutes = require("./routes/authRoutes");
const kbRoutes = require("./routes/KBroutes");
const configRoutes = require("./routes/configRoutes");
const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

app.use(
  cors({
    origin: process.env.CORS_URL,
    methods: "GET,PUT,PATCH,POST,DELETE",
  })
);
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/kb", kbRoutes);
app.use("/api/v1/config", configRoutes);
app.use("/api/v1/tickets", ticketRoutes);

app.use(errorController);
module.exports = app;
