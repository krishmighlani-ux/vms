"use client";

import React, { useEffect, useState } from "react";
import VehicleCard from "@/components/VehicleCard";

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all vehicles
  useEffect(() => {
    fetch("/api/vehicles")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch vehicles");
        return res.json();
      })
      .then((data) => {
        setVehicles(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Delete handler
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;

    await fetch(`/api/vehicles/${id}`, { method: "DELETE" });

    setVehicles((prev) => prev.filter((v) => v._id !== id));
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Vehicles</h1>

        <a
          href="/vehicles/add"
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Add Vehicle
        </a>
      </div>

      {vehicles.length === 0 ? (
        <p>No vehicles found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle._id}
              vehicle={vehicle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
