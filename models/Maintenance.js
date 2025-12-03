// models/Maintenance.js
import mongoose from "mongoose";

const MaintenanceSchema = new mongoose.Schema(
  {
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    cost: { type: Number, default: 0 },
    date: { type: Date, default: Date.now },
    nextDue: { type: Date, default: null },
    status: { type: String, default: "Completed" } // Completed / Pending
  },
  { timestamps: true }
);

export default mongoose.models.Maintenance || mongoose.model("Maintenance", MaintenanceSchema);
