import { connectDB } from "../../../lib/mongodb";
import Trip from "../../../models/Trip";

export async function GET() {
  await connectDB();
  // populate driver and vehicle for easy front-end usage
  const trips = await Trip.find().sort({ date: -1 }).populate("driver").populate("vehicle");
  return Response.json(trips);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const trip = await Trip.create(data);
  return Response.json(trip);
}
