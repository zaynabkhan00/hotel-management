const express = require("express");
const router = express.Router();
const messageModel = require("../../Model/Guest/messageSchema");

router.post("/send-inquiry", async (req, res) => {
    try {
        const { firstName, lastName, email, subject, message } = req.body;

        if (!firstName || !lastName || !email || !message) {
            return res.status(400).send({ message: "Essential fields are missing" });
        }

        const newMessage = new messageModel({
            firstName,
            lastName,
            email,
            subject,
            message
        });

        await newMessage.save();
        res.status(201).send({
            success: "Correspondence engaged successfully. Our concierge will contact you shortly."
        });
    } catch (e) {
        res.status(500).send({
            error: "Failed to send message: " + e.message
        });
    }
});

router.get("/get-all", async (req, res) => {
    try {
        const messages = await messageModel.find().sort({ createdAt: -1 });
        res.status(200).send({
            message: "Inquiries fetched successfully",
            data: messages
        });
    } catch (e) {
        res.status(500).send({
            error: "Failed to fetch messages"
        });
    }
});

module.exports = router;
