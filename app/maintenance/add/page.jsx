"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddMaintenance() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle: "", title: "", description: "", cost: 0, date: new Date().toISOString().slice(0,10), nextDue: "", status: "Completed" });

  useEffect(()=> {
    fetch("/api/vehicles").then(r=>r.json()).then(setVehicles);
  },[]);

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const submit = async e => {
    e.preventDefault();
    await fetch("/api/maintenance", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/maintenance");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Maintenance</h1>
      <form onSubmit={submit} className="space-y-3">
        <select name="vehicle" value={form.vehicle} onChange={handleChange} className="w-full p-2 border rounded" required>
          <option value="">Select vehicle</option>
          {vehicles.map(v => <option key={v._id} value={v._id}>{v.name}</option>)}
        </select>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full p-2 border rounded" />
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="cost" value={form.cost} onChange={handleChange} type="number" className="w-full p-2 border rounded" />
        <input name="date" value={form.date} onChange={handleChange} type="date" className="w-full p-2 border rounded" />
        <input name="nextDue" value={form.nextDue} onChange={handleChange} type="date" className="w-full p-2 border rounded" />
        <select name="status" value={form.status} onChange={handleChange} className="w-full p-2 border rounded">
          <option>Completed</option>
          <option>Pending</option>
        </select>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Create</button>
      </form>
    </div>
  );
}
