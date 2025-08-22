// _id, autoCloseEnabled: boolean, confidenceThreshold: number (0–1),
// slaHours: number.

// _id, autoCloseEnabled: boolean, confidenceThreshold: number (0–1),
// slaHours: number.

const mongoose = require("mongoose");

const configSchema = new mongoose.Schema({
  autoCloseEnabled: {
    type: Boolean,
  },
  confidenceThreshold: {
    type: Number,
    min: [0, "minmum value 0"],
    max: [1, "maxmum value 1"],
  },
  slaHours: {
    type: Number,
  },
});

const Config = mongoose.model("Config", configSchema);

module.exports = Config;
