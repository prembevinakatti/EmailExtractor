import { useEffect, useState } from "react"
import GoogleLoginBtn from "../components/GoogleLoginBtn"
import BookingList from "../components/BookingList"
import StatsCard from "../components/StatsCard"

import { fetchBookingsFromGmail, getBookings, getStats } from "../services/api"

export default function Dashboard() {

  const [token, setToken] = useState(null)
  const [bookings, setBookings] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(false)

  // Restore login after refresh
  useEffect(() => {

    const savedToken = localStorage.getItem("gmail_token")

    if (savedToken) {
      setToken(savedToken)
      loadBookings()
      loadStats()
    }

  }, [])

  // Save token after login
  const handleToken = (accessToken) => {

    setToken(accessToken)

    localStorage.setItem("gmail_token", accessToken)

    fetchFromGmail(accessToken)

  }

  // Fetch emails manually (optional)
  const fetchFromGmail = async (accessToken) => {

    setLoading(true)

    try {

      await fetchBookingsFromGmail(accessToken)

      await loadBookings()
      await loadStats()

    } catch (error) {

      console.error(error)

    }

    setLoading(false)

  }

  // Load stored bookings from DB
  const loadBookings = async () => {

    try {

      const res = await getBookings()

      setBookings(res.data)

    } catch (error) {

      console.error(error)

    }

  }

  // Load stats
  const loadStats = async () => {

    try {

      const res = await getStats()

      setStats(res.data)

    } catch (error) {

      console.error(error)

    }

  }

  return (

    <div className="min-h-screen bg-gray-100">

      <div className="max-w-6xl mx-auto p-8">

        {/* Header */}

        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          ✈ Email Booking Extractor
        </h1>

        {/* Login */}

        {!token && (
          <div className="bg-white p-6 rounded-xl shadow w-fit">
            <GoogleLoginBtn setToken={handleToken} />
          </div>
        )}

        {/* Dashboard */}

        {token && (

          <>

            {/* Stats */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

              <StatsCard
                title="Total Bookings"
                value={stats.total || 0}
              />

              <StatsCard
                title="Flights"
                value={stats.flights || 0}
              />

              <StatsCard
                title="Hotels"
                value={stats.hotels || 0}
              />

            </div>

            {/* Fetch button */}

            <button
              onClick={() => fetchFromGmail(token)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition mb-8"
            >
              {loading ? "Fetching emails..." : "Sync Emails"}
            </button>

            {/* Booking list */}

            <BookingList bookings={bookings} />

          </>

        )}

      </div>

    </div>

  )

}