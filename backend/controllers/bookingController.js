import Booking from "../models/Booking.js"

export const createBooking = async (req, res) => {
  try {
    console.log("Booking received:", req.body)

    const {
      firstName,
      lastName,
      phone,
      email,
      licensePlate,
      vehicleMake,
      vehicleModel,
      vehicleYear,
      vehicleType,
      service,
      date,
      time,
      notes
    } = req.body

    // Validation
    if (!firstName || !lastName || !phone || !licensePlate || !service || !date || !time) {
      return res.status(400).json({ message: "Missing required fields" })
    }

    const booking = new Booking({
      firstName,
      lastName,
      phone,
      email,
      licensePlate,
      vehicleMake,
      vehicleModel,
      vehicleYear,
      vehicleType,
      service,
      date,
      time,
      notes,
      status: "Pending Approval"
    })

    const saved = await booking.save()
    console.log("Saved to MongoDB:", saved)
    res.status(201).json(saved)
  } catch (error) {
    console.error("Mongo Save Error:", error)
    res.status(500).json({ message: error.message })
  }
}

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 })
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" })
  }
}

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    
    if (!status) {
      return res.status(400).json({ message: "Status is required" })
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" })
    }

    res.json(booking)
  } catch (error) {
    res.status(500).json({ message: "Failed to update status" })
  }
}
