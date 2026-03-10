const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    roomType: {
      type: String,
      required: true,
    },

    roomPrice: {
      type: Number,
      required: true
    },

    roomStatus: {
      type: String,
      enum: ['Available', 'Needs Cleaning', 'Maintenance', 'Clean', 'Occupied', 'Booked', 'Sold Out'],
      default: 'Available'
    },

    roomImage: {
      type: String
    },

    amenities: [{ type: String }],
    size: { type: String },
    capacity: { type: String },
    availability: { type: Number, default: 1 },
    description: { type: String }
  },
  {
    timestamps: true
  }
);
const roomModel = mongoose.model("Room", roomSchema);
module.exports = roomModel;
