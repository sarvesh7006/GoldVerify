const mongoose = require("mongoose");

const blockchainProofSchema = new mongoose.Schema({
  huid: {
    type: String,
    required: true,
    unique: true,
  },
  dataHash: {
    type: String,
    required: true,
  },
  anchoredAt: {
    type: Date,
    default: Date.now,
  },
  chain: {
    type: String,
    default: "Polygon (simulated)",
  },
});

module.exports = mongoose.model("BlockchainProof", blockchainProofSchema);
