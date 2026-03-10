const express = require("express");
const invoiceModel = require("../../Model/Admin/invoiceSchema");
const router = express.Router();

// Create a new invoice
router.post("/add-invoices", async (req, res) => {
  try {
    const { guestName, guestId, billingDate, dueDate, paymentStatus, reservationId, items, taxRate } = req.body;

    // Automated Financial Calculation
    const subTotal = items.reduce((sum, item) => sum + Number(item.amount), 0);
    const effectiveTaxRate = taxRate !== undefined ? taxRate : 18;
    const taxAmount = (subTotal * effectiveTaxRate) / 100;
    const totalAmount = subTotal + taxAmount;

    const newInvoice = new invoiceModel({
      guestName,
      guestId,
      billingDate,
      dueDate,
      subTotal,
      taxRate: effectiveTaxRate,
      totalAmount,
      paymentStatus: paymentStatus || 'Pending',
      reservationId,
      items
    });

    await newInvoice.save();
    res.status(200).send({
      message: "Financial manifest orchestrated successfully",
      data: newInvoice
    });
  } catch (e) {
    console.error("Invoice Creation Error:", e); // Log the full error
    res.status(400).send({
      message: "Fiscal orchestration error",
      error: e.message,
      details: e.errors ? Object.values(e.errors).map(err => err.message) : null // validations
    });
  }
});


router.get('/getinvoices', async (req, res) => {
  try {
    const getinvoice = await invoiceModel.find();
    res.status(200).send({
      success: "invoice fetch successfully",
      data: getinvoice
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "invoice not fetched"
    })
  }
})

// Get invoices for a specific guest
router.get('/guest/:id', async (req, res) => {
  try {
    const invoices = await invoiceModel.find({ guestId: req.params.id });
    res.status(200).send({
      success: "Invoices fetched successfully",
      data: invoices
    });
  } catch (e) {
    res.status(400).send({
      failed: "Invoices not fetched",
      error: e.message
    });
  }
})


router.get('/countinvoices', async (req, res) => {
  try {
    const invoicecount = await invoiceModel.countDocuments();
    res.status(200).send({
      message: "invoice count successfully",
      data: invoicecount
    })
  }
  catch (e) {
    res.status(400).send({
      message: "invoice count not defined"
    })
  }
})

router.delete('/deleteinvoices/:id', async (req, res) => {
  try {
    const deleteinvoice = await invoiceModel.findByIdAndDelete(req.params.id);
    res.status(200).send({
      success: "invoice deleted successfully",
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "invoice not deleted"
    })
  }
});

router.get('/findinvoices/:id', async (req, res) => {
  try {
    const findinvoice = await invoiceModel.findById(req.params.id)
    res.status(200).send({
      message: "invoice fetched successfully",
      data: findinvoice
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "invoice not fetched"
    })
  }
})

router.put('/updateinvoices/:id', async (req, res) => {
  try {
    const updateinvoice = await invoiceModel.findByIdAndUpdate(req.params.id, req.body)
    res.status(200).send({
      message: "invoice updated successfully",
      data: updateinvoice
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "invoice not updated"
    })
  }
})

// Update payment status to paid
router.patch('/pay/:id', async (req, res) => {
  try {
    const updatedInvoice = await invoiceModel.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: 'paid' },
      { new: true }
    );
    if (!updatedInvoice) {
      return res.status(404).send({ failed: "Invoice not found" });
    }
    res.status(200).send({
      success: "Payment updated successfully",
      data: updatedInvoice
    });
  } catch (e) {
    res.status(400).send({
      failed: "Payment update failed",
      error: e.message
    });
  }
})

module.exports = router;
