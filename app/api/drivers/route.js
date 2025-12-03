import { connectDB } from "../../../lib/mongodb";
import Driver from "../../../models/Driver";

export async function GET() {
  await connectDB();
  const drivers = await Driver.find().sort({ createdAt: -1 });
  return Response.json(drivers);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const driver = await Driver.create(data);
  return Response.json(driver);
}
