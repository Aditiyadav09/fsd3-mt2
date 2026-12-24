const Complaint = require("../models/Complaint");

exports.getDashboard = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: "Pending" });
    const progress = await Complaint.countDocuments({ status: "In Progress" });
    const resolved = await Complaint.countDocuments({ status: "Resolved" });

    res.json({ total, pending, progress, resolved });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
