const mongoose = require("mongoose");

const goldItemSchema = new mongoose.Schema({
  huid: {
    type: String,
    required: true,
    unique: true,
  },
  purity: {
    type: String, // e.g. "22K / 916"
    required: true,
  },
  weight: {
    type: String, // e.g. "10g"
    required: true,
  },
  jewellerBisId: {
    type: String,
    required: true,
  },
  buybackPolicy: {
    type: String,
    default: "90% of market value",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("GoldItem", goldItemSchema);
