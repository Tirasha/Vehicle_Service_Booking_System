import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  brand: String,
  model: String,
  year: Number,
  plateNumber: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Vehicle", vehicleSchema);
