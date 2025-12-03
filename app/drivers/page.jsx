"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DriversPage() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    fetch("/api/drivers")
      .then(res => res.ok ? res.json() : Promise.reject("Failed to load drivers"))
      .then(setDrivers)
      .catch(err => { console.error(err); setDrivers([]); });
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Drivers</h1>
        <Link href="/drivers/add">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Add Driver</button>
        </Link>
      </div>

      <div className="grid gap-4">
        {drivers.map(d => (
          <div key={d._id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{d.name}</div>
              <div className="text-sm text-gray-500">Phone: {d.phone}</div>
            </div>
            <div className="flex gap-2 items-center">
              <Link href={`/drivers/${d._id}`}><button className="px-3 py-1 border rounded">View</button></Link>
              <Link href={`/drivers/edit/${d._id}`}><button className="px-3 py-1 bg-indigo-600 text-white rounded">Edit</button></Link>
              <button className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={async ()=>{ if(!confirm("Delete driver?")) return; await fetch(`/api/drivers/${d._id}`, { method: "DELETE"}); setDrivers(drivers.filter(x=>x._id!==d._1d)); window.location.reload(); }}
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
