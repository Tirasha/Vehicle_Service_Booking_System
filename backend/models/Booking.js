import mongoose from "mongoose"

const bookingSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    licensePlate: { type: String, required: true },

    vehicleMake: String,
    vehicleModel: String,
    vehicleYear: String,
    vehicleType: String,

    service: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },

    notes: String,

    status: {
      type: String,
      default: "Pending Approval",
    },
  },
  { timestamps: true }
)

const Booking = mongoose.model("Booking", bookingSchema)
export default Booking
