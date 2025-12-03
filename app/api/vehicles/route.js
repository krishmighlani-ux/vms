import { connectDB } from "../../../lib/mongodb";
import Vehicle from "../../../models/Vehicle";

// GET all vehicles
export async function GET() {
  await connectDB();
  const vehicles = await Vehicle.find();
  return Response.json(vehicles);
}

// CREATE a new vehicle
export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const vehicle = await Vehicle.create(data);
  return Response.json(vehicle);
}
