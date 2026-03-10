const express = require("express");
const router = express.Router();
const feedbackModel = require('../../Model/Guest/feedbackSchema');


router.post('/add-feedback', async (req, res) => {
    try {
        console.log("Receiving feedback:", req.body);
        const feedback = await feedbackModel.create(req.body);
        console.log("Feedback saved:", feedback);
        res.status(200).send({
            success: "guest feedback successfully add",
            data: feedback
        })
    }
    catch (e) {
        console.error("Error saving feedback:", e);
        res.status(400).send({
            error: "guest feedback not add",
            details: e.message
        })
    }
})

router.get('/getfeedback', async (req, res) => {
    try {
        const feedbackdata = await feedbackModel.find(req.params.id);
        res.status(200).send({
            success: "guest feedback fetched successfully",
            data: feedbackdata
        })
    }
    catch (e) {
        res.status(400).send({
            failed: "guest feedback not fetched"
        })
    }
})


router.delete('/deletefeedback/:id', async (req, res) => {
    try {
        const feedback = await feedbackModel.findByIdAndDelete(req.params.id);
        res.status(200).send({
            success: "guest feedback deleted"
        })
    }
    catch (e) {
        res.status(400).send({
            failed: "guest feedback not deleted"
        })
    }
})

module.exports = router;