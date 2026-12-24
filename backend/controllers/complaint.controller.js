
const Complaint = require("../models/Complaint");

// Create complaint
exports.createComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.create(req.body);
        res.status(201).json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all complaints
exports.getComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find();
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single complaint
exports.getComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);
        if (!complaint)
            return res.status(404).json({ message: "Not found" });
        res.json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update complaint
exports.updateComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id, req.body,
            { new: true, runValidators: true }
        );
        if (!complaint)
            return res.status(404).json({ message: "Not found" });
        res.json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete complaint
exports.deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndDelete(req.params.id);
        if (!complaint)
            return res.status(404).json({ message: "Not found" });
        res.json({ message: "Complaint deleted" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

