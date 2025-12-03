import { connectDB } from "../../../../lib/mongodb";
import Vehicle from "../../../../models/Vehicle";

export async function GET(req, context) {
  await connectDB();

  const { id } = await context.params; // ✅ FIXED

  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    return new Response(JSON.stringify({ error: "Vehicle not found" }), {
      status: 404,
    });
  }

  return Response.json(vehicle);
}

export async function PUT(req, context) {
  await connectDB();

  const { id } = await context.params; // ✅ FIXED

  const data = await req.json();

  const updated = await Vehicle.findByIdAndUpdate(id, data, { new: true });

  return Response.json(updated);
}

export async function DELETE(req, context) {
  await connectDB();

  const { id } = await context.params; // ✅ FIXED

  await Vehicle.findByIdAndDelete(id);

  return Response.json({ message: "Vehicle deleted" });
}
