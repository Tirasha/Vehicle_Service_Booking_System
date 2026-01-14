import Booking from "../models/Booking.js"

export const createBooking = async (req, res) => {
  try {
    console.log("Booking submitted:", req.body)

    const booking = new Booking(req.body)
    const saved = await booking.save()

    console.log("Saved to MongoDB:", saved)

    res.status(201).json(saved)
  } catch (error) {
    console.error("Mongo Save Error:", error)
    res.status(500).json({ message: error.message })
  }
}
