const { google } = require("googleapis")

const oauth2Client = require("../config/google")

const Booking = require("../models/booking.model")

const { isBookingEmail } = require("./bookingDetector.service")
const { extractBooking } = require("./extraction.service")

async function fetchBookingsFromGmail(accessToken) {

  try {

    oauth2Client.setCredentials({
      access_token: accessToken
    })

    const gmail = google.gmail({
      version: "v1",
      auth: oauth2Client
    })

    const response = await gmail.users.messages.list({
      userId: "me",
      q: "booking OR reservation OR flight OR hotel"
    })

    const messages = response.data.messages || []

    const savedBookings = []

    for (const msg of messages) {

      const email = await gmail.users.messages.get({
        userId: "me",
        id: msg.id
      })

      const snippet = email.data.snippet

      if (!isBookingEmail(snippet)) continue

      const bookingData = extractBooking(snippet)

      // Prevent duplicates
      const exists = await Booking.findOne({
        preview: bookingData.preview
      })

      if (exists) continue

      const saved = await Booking.create(bookingData)

      savedBookings.push(saved)

    }

    console.log("New bookings stored:", savedBookings.length)

    return savedBookings

  } catch (error) {

    console.error("Gmail Fetch Error:", error)

  }

}

module.exports = {
  fetchBookingsFromGmail
}