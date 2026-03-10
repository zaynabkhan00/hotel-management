const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    taskTitle: {
      type: String,
      required: true,
      trim: true
    },
    taskAssign: {
      type: String,
      required: true
    },
    taskPriority: {
      type: String,
      enum: ['Normal', 'High', 'Low'],
    },
    taskTime: {
      type: String,
      required: true
    },
    roomNumber: {
      type: String,
      required: true
    },
    instructions: {
      type: String,
      trim: true
    },
    taskStatus: {
      type: String,
      enum: ['Pending', 'In Progress', 'Settled', 'Completed'],
      required: true,
      default: "Pending"
    },
    department: {
      type: String,
      enum: ['Housekeeping', 'Maintenance', 'Concierge', 'Receptionist', 'Kitchen', 'Bar', 'Spa'],
      required: true
    },
    acceptedBy: {
      type: String,
      default: null
    },
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'RoomStatus',
      default: null
    }
  },
  {
    timestamps: true
  }
);

const taskModel = mongoose.model("Task", taskSchema);
module.exports = taskModel;