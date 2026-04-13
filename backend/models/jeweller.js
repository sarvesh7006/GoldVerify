const mongoose = require("mongoose");

const jewellerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  shopName: {
    type: String,
    required: true,
  },
  bisId: {
    type: String,
    required: true,
    unique: true,
  },
  trustXP: {
    type: Number,
    default: 0,
  },
  verified: {
    type: Boolean,
    default: true, // assume verified for MVP
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Jeweller", jewellerSchema);
