const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    // I added 'HotelDB' right before the '?'
    const conn = await mongoose.connect('mongodb://localhost:27017/HMS')
    console.log(`MongoDB Connected`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
};

module.exports = connectDB;
