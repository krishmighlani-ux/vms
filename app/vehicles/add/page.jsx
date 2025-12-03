"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddVehicle() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    model: "",
    status: "Active",
    km: "",
    fuel: "",
    lastService: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/vehicles", {
      method: "POST",
      body: JSON.stringify(form)
    });

    router.push("/");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Vehicle</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 border rounded" required />

        <input name="model" placeholder="Model" onChange={handleChange} className="w-full p-2 border rounded" required />

        <input name="km" placeholder="KM" type="number" onChange={handleChange} className="w-full p-2 border rounded" />

        <input name="fuel" placeholder="Fuel %" type="number" onChange={handleChange} className="w-full p-2 border rounded" />

        <input name="lastService" placeholder="Last Service" type="date" onChange={handleChange} className="w-full p-2 border rounded" />

        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">
          Add Vehicle
        </button>
      </form>
    </div>
  );
}
