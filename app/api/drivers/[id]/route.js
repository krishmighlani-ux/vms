import { connectDB } from "../../../../lib/mongodb";
import Driver from "../../../../models/Driver";

export async function GET(req, context) {
  await connectDB();
  const { id } = await context.params;
  const driver = await Driver.findById(id);
  if (!driver) return new Response(JSON.stringify({ error: "Driver not found" }), { status: 404 });
  return Response.json(driver);
}

export async function PUT(req, context) {
  await connectDB();
  const { id } = await context.params;
  const data = await req.json();
  const updated = await Driver.findByIdAndUpdate(id, data, { new: true });
  return Response.json(updated);
}

export async function DELETE(req, context) {
  await connectDB();
  const { id } = await context.params;
  await Driver.findByIdAndDelete(id);
  return Response.json({ message: "Driver deleted" });
}
