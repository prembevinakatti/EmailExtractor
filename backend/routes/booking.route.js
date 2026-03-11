const express = require("express");
const Booking = require("../models/booking.model");

const router = express.Router();

router.get("/", async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 });

  res.json(bookings);
});

router.get("/stats", async (req, res) => {
  const total = await Booking.countDocuments();

  const flights = await Booking.countDocuments({
    type: "flight",
  });

  const hotels = await Booking.countDocuments({
    type: "hotel",
  });

  res.json({
    total,
    flights,
    hotels,
  });
});

module.exports = router;
