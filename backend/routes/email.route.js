const express = require("express")
const { fetchBookings } = require("../controllers/email.controller")

const router = express.Router()

router.post("/fetch", fetchBookings)

module.exports = router