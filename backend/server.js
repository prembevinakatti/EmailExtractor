const express = require("express")
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./config/db")

const gmailRoutes = require("./routes/email.route")
const bookingRoutes = require("./routes/booking.route")

require("./cron/emailFetcher")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/gmail", gmailRoutes)
app.use("/api/bookings", bookingRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})