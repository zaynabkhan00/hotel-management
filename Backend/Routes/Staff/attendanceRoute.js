const express = require('express');
const router = express.Router();
const attendanceModel = require('../../Model/Staff/attendanceSchema');

// Helper to get current date string in YYYY-MM-DD
const getTodayDate = () => new Date().toISOString().split('T')[0];

// CLOCK IN
router.post('/clock-in', async (req, res) => {
    try {
        const { userId } = req.body;
        const today = getTodayDate();

        // Check if already clocked in
        const existing = await attendanceModel.findOne({ userId, date: today });
        if (existing) {
            return res.status(400).json({ message: "Already clocked in for today." });
        }

        const newRecord = new attendanceModel({
            userId,
            date: today,
            clockIn: new Date(),
            status: 'Present'
        });

        await newRecord.save();
        res.status(201).json({ success: true, data: newRecord, message: "Clocked in successfully" });
    } catch (e) {
        res.status(500).json({ message: "Clock-in failed", error: e.message });
    }
});

// CLOCK OUT
router.post('/clock-out', async (req, res) => {
    try {
        const { userId, notes } = req.body;
        const today = getTodayDate();

        const record = await attendanceModel.findOne({ userId, date: today });
        if (!record) {
            return res.status(404).json({ message: "No clock-in record found for today." });
        }

        if (record.clockOut) {
            return res.status(400).json({ message: "Already clocked out." });
        }

        record.clockOut = new Date();
        if (notes) record.notes = notes;

        await record.save();
        res.status(200).json({ success: true, data: record, message: "Clocked out successfully" });
    } catch (e) {
        res.status(500).json({ message: "Clock-out failed", error: e.message });
    }
});

// GET STATUS Check
router.get('/status/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const today = getTodayDate();
        const record = await attendanceModel.findOne({ userId, date: today });

        res.status(200).json({
            success: true,
            data: record || null,
            isClockedIn: !!record && !record.clockOut
        });
    } catch (e) {
        res.status(500).json({ message: "Failed to fetch status", error: e.message });
    }
});

// GET HISTORY
router.get('/history/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        // Last 7 records
        const records = await attendanceModel.find({ userId }).sort({ date: -1 }).limit(7);
        res.status(200).json({ success: true, data: records });
    } catch (e) {
        res.status(500).json({ message: "Failed to fetch history", error: e.message });
    }
});

module.exports = router;
