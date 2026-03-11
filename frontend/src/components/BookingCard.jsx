export default function BookingCard({ booking }) {

  const isFlight = booking.type === "flight"
  console.log(booking)

  return (

    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 border border-gray-100">

      <div className="flex justify-between items-center mb-4">

        <h3 className="text-lg font-semibold text-blue-600">
          {booking.bookingId}
        </h3>

        <span className={`px-3 py-1 text-xs rounded-full font-medium
          ${isFlight ? "bg-blue-100 text-blue-600" : "bg-green-100 text-green-600"}
        `}>
          {isFlight ? "Flight" : "Hotel"}
        </span>

      </div>

      {isFlight && (

        <div className="space-y-3">

          <p className="text-gray-700 font-medium">
            ✈ {booking.flightNumber}
          </p>

          <div className="flex justify-between items-center">

            <div className="text-center">
              <p className="text-sm text-gray-400">From</p>
              <p className="font-semibold">{booking.departure}</p>
            </div>

            <div className="text-blue-500 text-xl">→</div>

            <div className="text-center">
              <p className="text-sm text-gray-400">To</p>
              <p className="font-semibold">{booking.arrival}</p>
            </div>

          </div>

        </div>

      )}

      {!isFlight && (

        <div className="space-y-2">

          <p className="font-medium text-gray-700">
            🏨 {booking.hotelName}
          </p>

          <p className="text-gray-500 text-sm">
            📅 Check-in: {booking.checkIn}
          </p>

          <p className="text-gray-500 text-sm">
            📅 Check-out: {booking.checkOut}
          </p>

        </div>

      )}

      {booking.preview && (
        <div className="mt-4 pt-3 border-t text-gray-400 text-xs">
          {booking.preview}
        </div>
      )}

    </div>

  )
}