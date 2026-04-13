const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  huid: {
    type: String,
    required: true,
  },
  ownerName: {
    type: String,
    required: true,
  },
  ownerContact: {
    type: String,
  },
  issuedAt: {
    type: Date,
    default: Date.now,
  },
  active: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Certificate", certificateSchema);
