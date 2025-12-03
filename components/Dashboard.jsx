"use client";

import { useState, useEffect } from "react";
import VehicleCard from "./VehicleCard";

export default function Dashboard() {
  const [vehicles, setVehicles] = useState([]);

useEffect(() => {
  fetch("/api/vehicles")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load vehicles");
      return res.json();
    })
    .then((data) => setVehicles(data))
    .catch((err) => {
      console.error("Dashboard fetch error:", err);
      setVehicles([]);
    });
}, []);



  return (
    <div className="space-y-6">
      
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <p className="text-gray-500 text-sm">Total Vehicles</p>
          <h2 className="text-3xl font-bold">{vehicles.length}</h2>
        </div>

        <div className="bg-white p-4 rounded-lg shadow text-center">
          <p className="text-gray-500 text-sm">Active</p>
          <h2 className="text-3xl font-bold">
            {vehicles.filter(v => v.status === "Active").length}
          </h2>
        </div>

        <div className="bg-white p-4 rounded-lg shadow text-center">
          <p className="text-gray-500 text-sm">In Repair</p>
          <h2 className="text-3xl font-bold">
            {vehicles.filter(v => v.status === "In Repair").length}
          </h2>
        </div>
      </div>

      {/* VEHICLE CARDS */}
      <div>
        <h2 className="text-xl font-semibold mb-3">Vehicles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map(v => (
            <VehicleCard key={v._id} vehicle={v} />
          ))}
        </div>
      </div>

    </div>
  )
}
