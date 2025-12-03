import mongoose from "mongoose";

const VehicleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    model: { type: String, required: true },
    status: { type: String, default: "Active" },
    km: { type: Number, default: 0 },
    fuel: { type: Number, default: 0 },
    lastService: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.models.Vehicle || mongoose.model("Vehicle", VehicleSchema);
