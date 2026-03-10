const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    guestName: {
      type: String,
      required: true,
      trim: true
    },
    guestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    billingDate: {
      type: Date,
      required: true
    },
    dueDate: {
      type: Date,
      required: true
    },
    reservationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Reservation"
    },
    items: [
      {
        description: { type: String, required: true },
        amount: { type: Number, required: true }
      }
    ],
    subTotal: {
      type: Number,
      required: true,
      default: 0
    },
    taxRate: {
      type: Number,
      required: true,
      default: 18 // Default GST/VAT
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    paymentStatus: {
      type: String,
      enum: ['Settled', 'Unpaid', 'Pending', 'paid', 'unpaid', 'pending'], // Compatibility with old and new
      default: 'Pending',
      required: true
    }
  },
  {
    timestamps: true
  }
);

const invoiceModel = mongoose.model("Invoice", invoiceSchema);
module.exports = invoiceModel;
