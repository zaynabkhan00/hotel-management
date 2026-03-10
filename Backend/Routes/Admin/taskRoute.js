const express = require("express");
const taskModel = require("../../Model/Admin/taskSchema");
const router = express.Router();


router.post('/add-tasks', async (req, res) => {
    try {
        const taskdata = await taskModel.create(req.body);

        // Real-time update
        const io = req.app.get('io');
        if (io) {
            io.emit('task-updated', taskdata); // Reusing same event for simplicity, can be 'new-task'
        }

        res.status(200).send({
            message: "Task orchestrated successfully",
            data: taskdata
        })
    }
    catch (e) {
        res.status(400).send({
            failed: "Task orchestration failure",
            error: e.message
        })
    }
})


router.get('/get-task', async (req, res) => {
    try {
        const taskdata = await taskModel.find();
        res.status(200).send({
            success: "Operational tasks fetched",
            data: taskdata
        })
    }
    catch (e) {
        res.status(400).send({
            failed: "Ledger access denied"
        })
    }
})


router.get('/pendingtask', async (req, res) => {
    try {
        const taskpend = await taskModel.countDocuments({ taskStatus: "Pending" });
        res.status(200).send({
            data: taskpend
        })
    }
    catch (e) {
        res.status(400).send({
            failed: "task not pending found"
        })
    }
})


// Update a task
router.put('/updatetask/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const updatedTask = await taskModel.findByIdAndUpdate(id, updatedData, { new: true });

        // SYNC LOGIC: Update corresponding RoomStatus if task is linked
        if (updatedTask && updatedTask.requestId) {
            const roomStatusModel = require('../../Model/Guest/roomStatusSchema');
            let newStatus = 'Requested';

            // Map Task Status -> Request Status
            if (updatedTask.taskStatus === 'In Progress') newStatus = 'In Progress';
            else if (updatedTask.taskStatus === 'Completed') newStatus = 'Completed';
            else if (updatedTask.taskStatus === 'Settled') newStatus = 'Completed';

            await roomStatusModel.findByIdAndUpdate(updatedTask.requestId, { status: newStatus });

            // Emit event for Guest Dashboard
            const io = req.app.get('io');
            if (io) {
                io.emit('request-updated', { requestId: updatedTask.requestId, status: newStatus });
            }
        }

        const io = req.app.get('io');
        if (io) {
            io.emit('task-updated', updatedTask);
        }

        res.status(200).json({ success: true, data: updatedTask });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Accept a task (Staff locks it)
router.put('/accept-task/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { staffName } = req.body;

        const task = await taskModel.findById(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (task.taskAssign !== "Unassigned") {
            return res.status(400).json({ message: "Task already assigned" });
        }

        task.taskAssign = staffName;
        task.acceptedBy = staffName;
        task.taskStatus = "Pending"; // Reset status or keep as is
        await task.save();

        // Real-time update
        const io = req.app.get('io');
        if (io) {
            io.emit('task-updated', task);
        }

        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;