import axios from "axios"

const API = "http://localhost:5000/api"

export const fetchBookingsFromGmail = (token) => {

  return axios.post(`${API}/gmail/fetch`, {
    accessToken: token
  })

}

export const getBookings = () => {

  return axios.get(`${API}/bookings`)

}

export const getStats = () => {

  return axios.get(`${API}/bookings/stats`)

}