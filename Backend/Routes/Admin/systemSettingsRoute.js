const express = require("express");
const router = express.Router();
const SystemSettings = require("../../Model/Admin/systemSettingsSchema");

// Get settings (singleton pattern)
router.get('/', async (req, res) => {
    try {
        let settings = await SystemSettings.findOne();
        if (!settings) {
            settings = await SystemSettings.create({});
        }
        res.status(200).json({ success: true, data: settings });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// Update settings
router.put('/', async (req, res) => {
    try {
        let settings = await SystemSettings.findOne();
        if (!settings) {
            settings = await SystemSettings.create(req.body);
        } else {
            settings = await SystemSettings.findOneAndUpdate({}, req.body, { new: true });
        }
        res.status(200).json({ success: true, data: settings });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

module.exports = router;
