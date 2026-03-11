import BookingCard from "./BookingCard"

export default function BookingList({ bookings }) {

  if (!bookings.length) {

    return (
      <p className="text-gray-500">
        No booking emails found
      </p>
    )

  }

  return (

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {bookings.map((booking, index) => (
        <BookingCard
          key={index}
          booking={booking}
        />
      ))}

    </div>

  )

}