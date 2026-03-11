exports.extractBooking = (text) => {

  const booking = {
    preview: text,
    type: "unknown",
  };

  const lower = text.toLowerCase();

  // ---------- FLIGHT DETECTION ----------
  if (
    lower.includes("flight") ||
    lower.includes("pnr") ||
    lower.includes("departure")
  ) {

    booking.type = "flight";

    // Extract PNR
    const pnrMatch = text.match(/PNR[: ]+([A-Z0-9]+)/i);

    // Extract flight number like "Indigo 6E214"
    const flightMatch = text.match(/([A-Za-z]+)\s([A-Z0-9]{2,6})/);

    // Extract cities
    const departureMatch = text.match(/Departure[: ]+([A-Za-z]+)/i);
    const arrivalMatch = text.match(/Arrival[: ]+([A-Za-z]+)/i);

    booking.bookingId = pnrMatch ? pnrMatch[1] : "Flight Booking";

    booking.flightNumber = flightMatch
      ? `${flightMatch[1]} ${flightMatch[2]}`
      : null;

    booking.departure = departureMatch
      ? departureMatch[1]
      : null;

    booking.arrival = arrivalMatch
      ? arrivalMatch[1]
      : null;
  }

  // ---------- HOTEL DETECTION ----------
  else if (
    lower.includes("hotel") ||
    lower.includes("check-in")
  ) {

    booking.type = "hotel";

    const hotelMatch = text.match(/Hotel[: ]+([A-Za-z ]+)/i);
    const checkInMatch = text.match(/Check-in[: ]+([A-Za-z0-9 ]+)/i);
    const checkOutMatch = text.match(/Check-out[: ]+([A-Za-z0-9 ]+)/i);

    booking.hotelName = hotelMatch
      ? hotelMatch[1].trim()
      : "Hotel Booking";

    booking.checkIn = checkInMatch
      ? checkInMatch[1].trim()
      : null;

    booking.checkOut = checkOutMatch
      ? checkOutMatch[1].trim()
      : null;

    booking.bookingId = "Hotel Booking";
  }

  return booking;
};