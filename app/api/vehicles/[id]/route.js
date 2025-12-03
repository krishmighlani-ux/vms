import { connectDB } from "../../../../lib/mongodb";
import Vehicle from "../../../../models/Vehicle";

// UPDATE VEHICLE
export async function PUT(req, { params }) {
  await connectDB();
  const id = params.id;
  const data = await req.json();

  const updated = await Vehicle.findByIdAndUpdate(id, data, { new: true });
  return Response.json(updated);
}

// DELETE VEHICLE
export async function DELETE(req, { params }) {
  await connectDB();
  const id = params.id;

  await Vehicle.findByIdAndDelete(id);
  return Response.json({ message: "Vehicle deleted" });
}
