const express = require("express");
const router = express.Router();
const serviceModel = require("../../Model/Guest/serviceSchema");

router.post("/add-service", async (req, res) => {
    try {
        const newService = new serviceModel(req.body);
        await newService.save();
        res.status(201).send({
            success: "Service added successfully"
        });
    } catch (e) {
        res.status(400).send({
            error: "Failed to add service: " + e.message
        });
    }
});

router.get("/get-all", async (req, res) => {
    try {
        const services = await serviceModel.find();
        res.status(200).send({
            success: "Services fetched successfully",
            data: services
        });
    } catch (e) {
        res.status(500).send({
            error: "Failed to fetch services"
        });
    }
});

module.exports = router;
