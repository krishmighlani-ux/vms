"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function MaintenancePage() {
  const [records, setRecords] = useState([]);

  useEffect(()=> {
    fetch("/api/maintenance").then(r=>r.json()).then(setRecords).catch(()=>setRecords([]));
  },[]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Maintenance</h1>
        <Link href="/maintenance/add"><button className="bg-indigo-600 text-white px-4 py-2 rounded">Add</button></Link>
      </div>

      <div className="grid gap-4">
        {records.map(r => (
          <div key={r._id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{r.title}</div>
                <div className="text-sm text-gray-500">{r.vehicle?.name}</div>
              </div>
              <div>{new Date(r.date).toLocaleDateString()}</div>
            </div>
            <div className="mt-2">Cost: ₹{r.cost}</div>
            <div className="mt-3 flex gap-2">
              <Link href={`/maintenance/${r._id}`}><button className="px-3 py-1 border rounded">View</button></Link>
              <Link href={`/maintenance/edit/${r._id}`}><button className="px-3 py-1 bg-indigo-600 text-white rounded">Edit</button></Link>
              <button className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={async ()=>{ if(!confirm("Delete record?")) return; await fetch(`/api/maintenance/${r._id}`, { method: "DELETE"}); window.location.reload(); }}
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
