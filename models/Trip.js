// models/Trip.js
import mongoose from "mongoose";

const TripSchema = new mongoose.Schema(
  {
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: "Driver", required: true },
    startLocation: { type: String, default: "" },
    endLocation: { type: String, default: "" },
    distanceKm: { type: Number, default: 0 },
    fuelUsed: { type: Number, default: 0 },
    cost: { type: Number, default: 0 },
    date: { type: Date, default: Date.now },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.models.Trip || mongoose.model("Trip", TripSchema);
