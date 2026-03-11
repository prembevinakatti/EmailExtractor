const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  bookingId: String,

  // hotel fields
  hotelName: String,
  checkIn: String,
  checkOut: String,

  // flight fields
  flightNumber: String,
  departure: String,
  arrival: String,

  type: String,
  preview: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Booking", BookingSchema);