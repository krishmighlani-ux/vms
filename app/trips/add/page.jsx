"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddTrip() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({
    vehicle: "", driver: "", startLocation: "", endLocation: "", distanceKm: 0, fuelUsed: 0, cost: 0, date: new Date().toISOString().slice(0,10), notes: ""
  });

  useEffect(()=>{
    fetch("/api/vehicles").then(r=>r.json()).then(setVehicles).catch(()=>[]);
    fetch("/api/drivers").then(r=>r.json()).then(setDrivers).catch(()=>[]);
  },[]);

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    await fetch("/api/trips", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/trips");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Trip</h1>
      <form onSubmit={submit} className="space-y-3">
        <select name="vehicle" value={form.vehicle} onChange={handleChange} className="w-full p-2 border rounded" required>
          <option value="">Select vehicle</option>
          {vehicles.map(v => <option key={v._id} value={v._id}>{v.name}</option>)}
        </select>

        <select name="driver" value={form.driver} onChange={handleChange} className="w-full p-2 border rounded" required>
          <option value="">Select driver</option>
          {drivers.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
        </select>

        <input name="startLocation" value={form.startLocation} onChange={handleChange} placeholder="Start location" className="w-full p-2 border rounded" />
        <input name="endLocation" value={form.endLocation} onChange={handleChange} placeholder="End location" className="w-full p-2 border rounded" />
        <input name="distanceKm" value={form.distanceKm} onChange={handleChange} type="number" placeholder="Distance" className="w-full p-2 border rounded" />
        <input name="fuelUsed" value={form.fuelUsed} onChange={handleChange} type="number" placeholder="Fuel Used" className="w-full p-2 border rounded" />
        <input name="cost" value={form.cost} onChange={handleChange} type="number" placeholder="Cost" className="w-full p-2 border rounded" />
        <input name="date" value={form.date} onChange={handleChange} type="date" className="w-full p-2 border rounded" />
        <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="notes" className="w-full p-2 border rounded" />

        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Create Trip</button>
      </form>
    </div>
  );
}
