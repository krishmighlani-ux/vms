import { connectDB } from "../../../../lib/mongodb";
import Trip from "../../../../models/Trip";

export async function GET(req, context) {
  await connectDB();
  const { id } = await context.params;
  const trip = await Trip.findById(id).populate("driver").populate("vehicle");
  if (!trip) return new Response(JSON.stringify({ error: "Trip not found" }), { status: 404 });
  return Response.json(trip);
}

export async function PUT(req, context) {
  await connectDB();
  const { id } = await context.params;
  const data = await req.json();
  const updated = await Trip.findByIdAndUpdate(id, data, { new: true }).populate("driver").populate("vehicle");
  return Response.json(updated);
}

export async function DELETE(req, context) {
  await connectDB();
  const { id } = await context.params;
  await Trip.findByIdAndDelete(id);
  return Response.json({ message: "Trip deleted" });
}
