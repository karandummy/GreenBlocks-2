const mongoose = require("mongoose");

const mrvSchema = new mongoose.Schema({
  reportName: String,
  description: String,
  ipfsHash: String,          // Metadata JSON CID
  files: [String],           // Array of file CIDs
  uploadedBy: String,        // Wallet address
  uploadedAt: { type: Date, default: Date.now }
});

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  country: String,
  coords: String,
  area: Number,
  start: Date,
  declaration: String,
  description: String,
  owner: { type: String, required: true }, // wallet address
  status: { type: String, default: "Pending Verification" },
  createdAt: { type: Date, default: Date.now },

  // 🔹 Add MRV records here
  mrvRecords: [mrvSchema]
});

module.exports = mongoose.model("Project", projectSchema);
