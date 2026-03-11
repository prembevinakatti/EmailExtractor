exports.isBookingEmail = (text) => {

  const keywords = [
    "booking confirmed",
    "reservation confirmed",
    "flight ticket",
    "pnr",
    "itinerary",
    "hotel reservation",
    "check-in",
    "check-out",
    "flight number"
  ]

  const lower = text.toLowerCase()

  return keywords.some(word => lower.includes(word))
}