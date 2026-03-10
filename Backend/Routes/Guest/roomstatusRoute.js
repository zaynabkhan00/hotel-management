const express = require('express');
const roomModel = require('../../Model/Admin/roomSchema');
const roomStatusModel = require('../../Model/Guest/roomStatusSchema');
const router = express.Router();

// Get room stats for admin/staff
router.get('/all-stats', async (req, res) => {
    try {
        const allRooms = await roomModel.find({});
        const stats = {
            "Clean": allRooms.filter(r => r.roomStatus === 'Clean'),
            "Occupied": allRooms.filter(r => r.roomStatus === 'Occupied'),
            "Needs Cleaning": allRooms.filter(r => r.roomStatus === 'Needs Cleaning'),
            "Maintenance": allRooms.filter(r => r.roomStatus === 'Maintenance'),
            "Available": allRooms.filter(r => r.roomStatus === 'Available')
        };

        res.status(200).json({
            counts: {
                "Clean": stats["Clean"].length,
                "Occupied": stats["Occupied"].length,
                "Needs Cleaning": stats["Needs Cleaning"].length,
                "Maintenance": stats["Maintenance"].length,
                "Available": stats["Available"].length
            },
            data: stats
        });
    } catch (e) {
        res.status(500).json({ message: "Error fetching stats", error: e.message });
    }
});

// Add new room status request (Service Request)
router.post('/add-roomstatus', async (req, res) => {
    try {
        const newRequest = new roomStatusModel(req.body);
        await newRequest.save();

        // AUTOMATED TASK GENERATION LOGIC
        // Map service types to departments
        const serviceMap = {
            'Room Service': 'Kitchen',
            'Dining': 'Kitchen',
            'Bar': 'Bar',
            'Laundry': 'Housekeeping',
            'Housekeeping': 'Housekeeping',
            'Cleaning': 'Housekeeping',
            'Transport': 'Concierge',
            'Concierge': 'Concierge',
            'Wake-up Call': 'Receptionist',
            'Maintenance': 'Maintenance',
            'Plumbing': 'Maintenance',
            'AC Repair': 'Maintenance',
            'Electrical': 'Maintenance'
        };

        const department = serviceMap[req.body.serviceType] || 'Receptionist'; // Default fallback

        // Create a new Task automatically
        const taskModel = require('../../Model/Admin/taskSchema');
        const newTask = new taskModel({
            taskTitle: `Guest Request: ${req.body.serviceType}`,
            taskAssign: "Unassigned", // Sentinel value for pooled tasks
            department: department,
            taskPriority: "Normal",
            taskTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            roomNumber: req.body.roomNumber,
            instructions: `Guest ${req.body.guestName} requested: ${req.body.details}`,
            taskStatus: "Pending",
            requestId: newRequest._id
        });

        await newTask.save();

        // Emit real-time event for the new task
        const io = req.app.get('io');
        if (io) {
            io.emit('task-updated', newTask);
        }

        res.status(201).json({
            message: "Service request synchronized and task generated successfully",
            data: newRequest,
            task: newTask
        });
    } catch (e) {
        console.error("Task generation failed:", e);
        res.status(400).json({
            message: "Failed to sync request",
            error: e.message
        });
    }
});

// Get all service requests (for Admin)
router.get('/all-requests', async (req, res) => {
    try {
        const requests = await roomStatusModel.find({}).sort({ createdAt: -1 });
        res.status(200).json({
            success: "Requests fetched successfully",
            data: requests
        });
    } catch (e) {
        console.error("Error in /all-requests:", e);
        res.status(500).json({
            message: "Failed to fetch requests",
            error: e.message
        });
    }
});

// Update service request status (for Admin)
router.put('/update-status/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const updatedRequest = await roomStatusModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.status(200).json({
            success: "Status updated successfully",
            data: updatedRequest
        });
    } catch (e) {
        res.status(400).json({
            message: "Failed to update status",
            error: e.message
        });
    }
});



// Get requests for specific guest
router.get('/my-requests/:guestName', async (req, res) => {
    try {
        const requests = await roomStatusModel.find({ guestName: req.params.guestName }).sort({ createdAt: -1 });
        res.status(200).json({
            success: "Guest requests fetched",
            data: requests
        });
    } catch (e) {
        res.status(500).json({
            message: "Failed to fetch guest requests",
            error: e.message
        });
    }
});

module.exports = router;