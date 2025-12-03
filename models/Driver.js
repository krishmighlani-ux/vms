// models/Driver.js
import mongoose from "mongoose";

const DriverSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, default: "" },
    license: { type: String, default: "" },
    status: { type: String, default: "Active" }, // Active / Inactive
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.models.Driver || mongoose.model("Driver", DriverSchema);
