import { connectDB } from "../../../lib/mongodb";
import Maintenance from "../../../models/Maintenance";

export async function GET() {
  await connectDB();
  const records = await Maintenance.find().sort({ date: -1 }).populate("vehicle");
  return Response.json(records);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const rec = await Maintenance.create(data);
  return Response.json(rec);
}
