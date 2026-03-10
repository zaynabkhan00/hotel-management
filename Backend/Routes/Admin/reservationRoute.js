const express = require("express");
const router = express.Router();
const reservationModel = require("../../Model/Admin/reservationSchema");
const roomModel = require("../../Model/Admin/roomSchema");

// Create a new reservation
router.post("/create", async (req, res) => {
    try {
        const { guestId, roomId, checkInDate, checkOutDate, totalAmount } = req.body;

        if (!guestId || !roomId || !checkInDate || !checkOutDate || !totalAmount) {
            return res.status(400).send({ message: "All fields are required" });
        }

        // Advanced conflict check: Find existing overlapping reservations
        const conflictingReservation = await reservationModel.findOne({
            roomId,
            status: { $ne: 'Cancelled' },
            $or: [
                {
                    checkInDate: { $lte: new Date(checkOutDate) },
                    checkOutDate: { $gte: new Date(checkInDate) }
                }
            ]
        });

        if (conflictingReservation) {
            return res.status(409).send({
                message: "The sanctuary is already reserved for these dates. Please select an alternative period."
            });
        }

        // Create Reservation
        const newReservation = new reservationModel({
            guestId,
            roomId,
            checkInDate: new Date(checkInDate),
            checkOutDate: new Date(checkOutDate),
            totalAmount,
            status: 'Pending'
        });

        await newReservation.save();
        res.status(201).send({ message: "Reservation created successfully", data: newReservation });

    } catch (e) {
        res.status(500).send({ message: "Error orchestrating reservation", error: e.message });
    }
});

// Get all reservations
router.get("/getall", async (req, res) => {
    try {
        const reservations = await reservationModel.find()
            .populate('guestId', 'name email phoneNumber')
            .populate('roomId', 'roomNumber roomType');
        res.status(200).send({ message: "Reservations fetched", data: reservations });
    } catch (e) {
        res.status(500).send({ message: "Error fetching reservations", error: e.message });
    }
});

// Get reservations by user
router.get("/user/:id", async (req, res) => {
    try {
        const reservations = await reservationModel.find({ guestId: req.params.id })
            .populate('roomId', 'roomNumber roomType');
        res.status(200).send({ message: "User reservations fetched", data: reservations });
    } catch (e) {
        res.status(500).send({ message: "Error fetching user reservations", error: e.message });
    }
});

// Update reservation status
router.put("/update/:id", async (req, res) => {
    try {
        const { status } = req.body;
        const reservation = await reservationModel.findById(req.params.id);

        if (!reservation) {
            return res.status(404).send({ message: "Reservation not found" });
        }

        reservation.status = status;
        await reservation.save();

        // Automated Room Status Logic
        if (status === 'CheckedIn') {
            await roomModel.findByIdAndUpdate(reservation.roomId, { roomStatus: 'Occupied' });
        } else if (status === 'CheckedOut') {
            await roomModel.findByIdAndUpdate(reservation.roomId, { roomStatus: 'Needs Cleaning' });
        }

        res.status(200).send({
            message: `Reservation updated to ${status}. Room status adjusted accordingly.`,
            data: reservation
        });
    } catch (e) {
        res.status(500).send({ message: "Error updating reservation", error: e.message });
    }
});

// Get single reservation details
router.get("/find/:id", async (req, res) => {
    try {
        const reservation = await reservationModel.findById(req.params.id)
            .populate('guestId', 'name email phoneNumber')
            .populate('roomId', 'roomNumber roomType roomPrice roomImage');
        if (!reservation) {
            return res.status(404).send({ message: "Reservation not found" });
        }
        res.status(200).send({ message: "Reservation details fetched", data: reservation });
    } catch (e) {
        res.status(500).send({ message: "Error fetching reservation details", error: e.message });
    }
});

module.exports = router;
