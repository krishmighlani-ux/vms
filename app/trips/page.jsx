"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TripsPage() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetch("/api/trips")
      .then(res => res.ok ? res.json() : Promise.reject("Failed"))
      .then(setTrips)
      .catch(err => { console.error(err); setTrips([]); });
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Trips</h1>
        <Link href="/trips/add"><button className="bg-indigo-600 text-white px-4 py-2 rounded">Add Trip</button></Link>
      </div>

      <div className="grid gap-4">
        {trips.map(t => (
          <div key={t._id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{t.vehicle?.name || "Vehicle"}</div>
                <div className="text-sm text-gray-500">{new Date(t.date).toLocaleString()}</div>
              </div>
              <div className="text-sm">{t.distanceKm} km</div>
            </div>

            <div className="mt-2 text-sm">
              Driver: {t.driver?.name || "Driver"} • Fuel: {t.fuelUsed} • Cost: ₹{t.cost}
            </div>

            <div className="mt-3 flex gap-2">
              <Link href={`/trips/${t._id}`}><button className="px-3 py-1 border rounded">View</button></Link>
              <Link href={`/trips/edit/${t._id}`}><button className="px-3 py-1 bg-indigo-600 text-white rounded">Edit</button></Link>
              <button className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={async ()=>{ if(!confirm("Delete trip?")) return; await fetch(`/api/trips/${t._id}`, { method: "DELETE"}); window.location.reload(); }}
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
