import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ["cash", "card", "online"] },
  status: { type: String, enum: ["pending", "paid"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);
