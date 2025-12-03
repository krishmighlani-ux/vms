import { connectDB } from "../../../../lib/mongodb";
import Maintenance from "../../../../models/Maintenance";

export async function GET(req, context) {
  await connectDB();
  const { id } = await context.params;
  const rec = await Maintenance.findById(id).populate("vehicle");
  if (!rec) return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  return Response.json(rec);
}

export async function PUT(req, context) {
  await connectDB();
  const { id } = await context.params;
  const data = await req.json();
  const updated = await Maintenance.findByIdAndUpdate(id, data, { new: true });
  return Response.json(updated);
}

export async function DELETE(req, context) {
  await connectDB();
  const { id } = await context.params;
  await Maintenance.findByIdAndDelete(id);
  return Response.json({ message: "Deleted" });
}
