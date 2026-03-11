const { fetchBookingsFromGmail } = require("../services/gamil.service")

const { setToken } = require("../cron/emailFetcher")

exports.fetchBookings = async (req, res) => {

  const { accessToken } = req.body

  setToken(accessToken)

  const bookings = await fetchBookingsFromGmail(accessToken)

  res.json(bookings)

}