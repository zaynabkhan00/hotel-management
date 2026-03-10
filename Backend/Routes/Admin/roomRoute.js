const express = require("express");
const router = express.Router();
const roomModel = require("../../Model/Admin/roomSchema");
const upload = require("../../Middleware/multerConfig");

router.post("/add-rooms", upload.single('roomImage'), async (req, res) => {
  try {
    const { roomNumber, amenities } = req.body;

    // Check for duplicate room number
    const existingRoom = await roomModel.findOne({ roomNumber });
    if (existingRoom) {
      return res.status(409).send({
        message: `Conflict: Room ${roomNumber} already exists.`
      });
    }

    const roomData = { ...req.body };
    if (req.file) {
      roomData.roomImage = `/uploads/rooms/${req.file.filename}`;
    }

    // Handle amenities if they come as a JSON string from FormData
    if (typeof amenities === 'string') {
      try {
        roomData.amenities = JSON.parse(amenities);
      } catch (e) {
        roomData.amenities = amenities.split(',').map(a => a.trim());
      }
    }

    const newRoom = new roomModel(roomData);
    await newRoom.save();

    res.status(201).send({
      message: "Room added successfully",
      data: newRoom
    });
  } catch (e) {
    res.status(400).send({
      message: "Error adding room",
      error: e.message
    });
  }
});


router.get('/getrooms', async (req, res) => {
  try {
    const getroom = await roomModel.find();
    res.status(200).send({
      success: "rooms fetch successfully",
      data: getroom
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "rooms not fetched"
    })
  }
})


router.get('/countrooms', async (req, res) => {
  try {
    const roomcount = await roomModel.countDocuments();
    res.status(200).send({
      message: "room count successfully",
      data: roomcount
    })
  }
  catch (e) {
    res.status(400).send({
      message: "room count not defined"
    })
  }
})

router.delete('/deleterooms/:id', async (req, res) => {
  try {
    const deleterooms = await roomModel.findByIdAndDelete(req.params.id);
    res.status(200).send({
      success: "rooms deleted successfully",
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "room not deleted"
    })
  }
});

router.get('/findrooms/:id', async (req, res) => {
  try {
    const findrooms = await roomModel.findById(req.params.id)
    res.status(200).send({
      message: "room fetched successfully",
      data: findrooms
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "room not fetched"
    })
  }
})

router.put('/updaterooms/:id', upload.single('roomImage'), async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.roomImage = `/uploads/rooms/${req.file.filename}`;
    }

    if (typeof updateData.amenities === 'string') {
      try {
        updateData.amenities = JSON.parse(updateData.amenities);
      } catch (e) {
        updateData.amenities = updateData.amenities.split(',').map(a => a.trim());
      }
    }

    const updaterooms = await roomModel.findByIdAndUpdate(req.params.id, updateData, { new: true });

    // Real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('room-status-changed', { roomId: req.params.id, status: updaterooms.roomStatus });
    }

    res.status(200).send({
      message: "room updated successfully",
      data: updaterooms
    });
  }
  catch (e) {
    res.status(400).send({
      failed: "room not updated",
      error: e.message
    });
  }
});

module.exports = router;
