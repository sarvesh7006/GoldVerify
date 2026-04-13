const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const crypto = require("crypto");
require("dotenv").config();

const app = express();

// Models
const Jeweller = require("./models/Jeweller");
const GoldItem = require("./models/GoldItem");
const Certificate = require("./models/Certificate");
const BlockchainProof = require("./models/BlockchainProof");

// Middleware
app.use(cors());
app.use(express.json());

/* -------------------- HEALTH CHECK -------------------- */
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "GoldChain backend is running 🚀",
  });
});

/* -------------------- JEWELLER REGISTRATION -------------------- */
app.post("/api/jeweller", async (req, res) => {
  try {
    const jeweller = new Jeweller(req.body);
    await jeweller.save();
    res.status(201).json(jeweller);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* -------------------- GOLD ITEM ENTRY -------------------- */
app.post("/api/gold-item", async (req, res) => {
  try {
    const goldItem = new GoldItem(req.body);
    await goldItem.save();
    res.status(201).json(goldItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* -------------------- BLOCKCHAIN ANCHOR (SIMULATED) -------------------- */
app.post("/api/anchor/:huid", async (req, res) => {
  try {
    const { huid } = req.params;

    const goldItem = await GoldItem.findOne({ huid });
    if (!goldItem) {
      return res.status(404).json({ message: "Gold item not found" });
    }

    // Create hash (blockchain concept)
    const dataToHash = `${goldItem.huid}|${goldItem.purity}|${goldItem.weight}|${goldItem.jewellerBisId}|${goldItem.buybackPolicy}`;
    const hash = crypto.createHash("sha256").update(dataToHash).digest("hex");

    const proof = new BlockchainProof({
      huid,
      dataHash: hash,
      chain: "Polygon (simulated)",
    });

    await proof.save();

    res.json({
      message: "Gold item anchored to blockchain",
      hash,
      chain: "Polygon (simulated)",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* -------------------- GOLD VERIFICATION (FINAL API) -------------------- */
app.get("/api/verify/:huid", async (req, res) => {
  try {
    const { huid } = req.params;

    // 1. Check gold item
    const goldItem = await GoldItem.findOne({ huid });
    if (!goldItem) {
      return res.json({
        verified: false,
        message: "HUID not found. Gold not verified.",
      });
    }

    // 2. Check jeweller
    const jeweller = await Jeweller.findOne({
      bisId: goldItem.jewellerBisId,
    });

    if (!jeweller) {
      return res.json({
        verified: false,
        message: "Jeweller not found. Verification failed.",
      });
    }

    // 3. Check blockchain proof
    const proof = await BlockchainProof.findOne({ huid });

    res.json({
      verified: true,
      message: "Gold verified successfully",
      gold: {
        huid: goldItem.huid,
        purity: goldItem.purity,
        weight: goldItem.weight,
      },
      jeweller: {
        shopName: jeweller.shopName,
        bisId: jeweller.bisId,
        trustXP: jeweller.trustXP,
      },
      buyback: goldItem.buybackPolicy,
      blockchain: {
        anchored: proof ? true : false,
        network: "Polygon (simulated)",
      },
    });
  } catch (error) {
    res.status(500).json({
      verified: false,
      error: error.message,
    });
  }
});

/* -------------------- SERVER & DATABASE -------------------- */
const PORT = 3001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) =>
    console.error("MongoDB connection failed:", error.message)
  );

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
