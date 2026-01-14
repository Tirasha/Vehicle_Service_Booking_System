import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: String,
  details: String,
  img: String,
  price: { type: Number, required: true },
  duration: String, // e.g., "30 mins", "1-2 hours"
  benefits: [String],
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Service", serviceSchema);
