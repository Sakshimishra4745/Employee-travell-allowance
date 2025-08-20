const express = require("express");
const { createRequest, getRequests, updateRequestStatus, deleteRequest, getRequestsByUser } = require("../controllers/allowanceController");

const router = express.Router();
router.post("/", createRequest);
router.get("/", getRequests);
router.put("/:id/status", updateRequestStatus);
router.delete("/:id", deleteRequest);
router.get("/user/:userId", getRequestsByUser);

module.exports = router;
