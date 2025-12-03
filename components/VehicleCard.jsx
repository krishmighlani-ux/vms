import Link from "next/link";

export default function VehicleCard({ vehicle }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
      <div className="flex justify-between">
        <div>
          <h3 className="font-semibold">{vehicle.name}</h3>
          <p className="text-gray-500 text-sm">{vehicle.model}</p>
        </div>
        <span className="text-sm text-gray-600">{vehicle.status}</span>
      </div>

      <div className="mt-3 text-sm text-gray-600">
        <p>Km: <span className="font-medium">{vehicle.km}</span></p>
        <p>Fuel: <span className="font-medium">{vehicle.fuel}%</span></p>
        <p>Last Service: <span className="font-medium">{vehicle.lastService}</span></p>
      </div>

      <div className="flex gap-2 mt-3">
        <Link href={`/vehicles/${vehicle._id}`}>
  <button className="bg-gray-200 px-3 py-1 rounded">
    View
  </button>
</Link>
<Link href={`/vehicles/edit/${vehicle._id}`}>
  <button className="bg-purple-600 text-white px-3 py-1 rounded">
    Edit
  </button>
</Link>
      </div>
      <button
  className="bg-red-500 text-white px-3 py-1 rounded"
  onClick={async () => {
    await fetch(`/api/vehicles/${vehicle._id}`, { method: "DELETE" });
    window.location.reload();
  }}
>
  Delete
</button>

    </div>
  )
}
