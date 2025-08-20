const mongoose = require("mongoose");

const allowanceRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true, min: [1, "Amount must be greater than 0"] },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AllowanceRequest", allowanceRequestSchema);
