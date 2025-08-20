const AllowanceRequest = require("../models/AllowanceRequest");
const User = require("../models/User");
const { sendNotificationEmail } = require("../utilis/emailService");

const createRequest = async (req, res) => {
  try {
    const { userId, amount, description } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const allowanceRequest = new AllowanceRequest({ user: userId, amount, description });
    await allowanceRequest.save();
    await allowanceRequest.populate("user");

    try {
      await sendNotificationEmail(allowanceRequest);
    } catch (emailError) {
      console.error(" Email notification failed:", emailError);
    }

    res.status(201).json({ success: true, message: "Allowance request created successfully", data: allowanceRequest });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getRequests = async (req, res) => {
  try {
    const requests = await AllowanceRequest.find()
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["Pending", "Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const request = await AllowanceRequest.findByIdAndUpdate(id, { status }, { new: true }).populate("user", "name email department");

    if (!request) return res.status(404).json({ success: false, message: "Allowance request not found" });

    res.status(200).json({ success: true, message: "Request status updated", data: request });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteRequest = async (req, res) => {
  try {
    const request = await AllowanceRequest.findByIdAndDelete(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: "Request not found" });

    res.status(200).json({ success: true, message: "Request deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getRequestsByUser = async (req, res) => {
  try {
    const requests = await AllowanceRequest.find({ user: req.params.userId }).populate("user", "name email department");
    res.status(200).json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createRequest, getRequests, updateRequestStatus, deleteRequest, getRequestsByUser };
