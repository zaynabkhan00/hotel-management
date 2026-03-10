const express = require("express");
const router = express.Router();
const invoiceModel = require("../../Model/Admin/invoiceSchema");
const roomModel = require("../../Model/Admin/roomSchema");
const reservationModel = require("../../Model/Admin/reservationSchema");
const userModel = require("../../Model/Admin/userSchema");
const { verifyToken, authorizeRoles } = require("../../Middleware/auth");

// 1. Revenue Analytics (Monthly Aggregation)
router.get("/revenue-trends", async (req, res) => {
    try {
        const revenueData = await invoiceModel.aggregate([
            { $match: { paymentStatus: { $in: ["Settled", "paid"] } } },
            {
                $group: {
                    _id: { $month: "$billingDate" },
                    total: { $sum: "$totalAmount" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const formattedData = revenueData.map(item => ({
            name: months[item._id - 1],
            revenue: item.total,
            invoices: item.count
        }));

        res.status(200).send({ success: true, data: formattedData });
    } catch (e) {
        res.status(500).send({ success: false, message: e.message });
    }
});

// 2. Room Occupancy Heatmap
router.get("/occupancy-stats", async (req, res) => {
    try {
        const stats = await roomModel.aggregate([
            { $group: { _id: "$roomStatus", count: { $sum: 1 } } }
        ]);

        const formattedStats = stats.map(s => ({
            name: s._id,
            value: s.count
        }));

        res.status(200).send({ success: true, data: formattedStats });
    } catch (e) {
        res.status(500).send({ success: false, message: e.message });
    }
});

// 3. Operational Overview (Total Counts)
router.get("/operational-intelligence", async (req, res) => {
    try {
        const [users, rooms, bookings, invoices] = await Promise.all([
            userModel.countDocuments(),
            roomModel.countDocuments(),
            reservationModel.countDocuments(),
            invoiceModel.countDocuments()
        ]);

        res.status(200).send({
            success: true,
            data: { users, rooms, bookings, invoices }
        });
    } catch (e) {
        res.status(500).send({ success: false, message: e.message });
    }
});

// 4. Room Type Popularity
router.get("/room-type-demand", async (req, res) => {
    try {
        const demand = await roomModel.aggregate([
            { $group: { _id: "$roomType", total: { $sum: 1 } } }
        ]);

        const formattedDemand = demand.map(d => ({
            name: d._id,
            value: d.total
        }));

        res.status(200).send({ success: true, data: formattedDemand });
    } catch (e) {
        res.status(500).send({ success: false, message: e.message });
    }
});

module.exports = router;
