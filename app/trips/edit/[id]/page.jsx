"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditTrip(props) {
  const { id } = use(props.params);
  const router = useRouter();
  const [trip, setTrip] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  useEffect(()=>{
    if(!id) return;
    fetch(`/api/trips/${id}`).then(r=>r.json()).then(setTrip);
    fetch("/api/vehicles").then(r=>r.json()).then(setVehicles);
    fetch("/api/drivers").then(r=>r.json()).then(setDrivers);
  },[id]);

  if(!trip) return <p className="p-6">Loading...</p>;

  const handleChange = e => setTrip({...trip, [e.target.name]: e.target.value});

  const submit = async e => {
    e.preventDefault();
    await fetch(`/api/trips/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(trip) });
    router.push("/trips");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Trip</h1>
      <form onSubmit={submit} className="space-y-3">
        <select name="vehicle" value={trip.vehicle} onChange={handleChange} className="w-full p-2 border rounded">
          <option value="">Select vehicle</option>
          {vehicles.map(v => <option key={v._id} value={v._id}>{v.name}</option>)}
        </select>
        <select name="driver" value={trip.driver} onChange={handleChange} className="w-full p-2 border rounded">
          <option value="">Select driver</option>
          {drivers.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
        </select>
        <input name="startLocation" value={trip.startLocation} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="endLocation" value={trip.endLocation} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="distanceKm" value={trip.distanceKm} onChange={handleChange} type="number" className="w-full p-2 border rounded" />
        <input name="fuelUsed" value={trip.fuelUsed} onChange={handleChange} type="number" className="w-full p-2 border rounded" />
        <input name="cost" value={trip.cost} onChange={handleChange} type="number" className="w-full p-2 border rounded" />
        <input name="date" value={new Date(trip.date).toISOString().slice(0,10)} onChange={handleChange} type="date" className="w-full p-2 border rounded" />
        <textarea name="notes" value={trip.notes} onChange={handleChange} className="w-full p-2 border rounded" />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}
