"use client";

import React, { use, useEffect, useState } from "react";

export default function VehicleDetails(props) {
  // unwrap params
  const { id } = use(props.params);

  const [vehicle, setVehicle] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/vehicles/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Vehicle not found");
        return res.json();
      })
      .then((data) => setVehicle(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!vehicle) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{vehicle.name}</h1>
      <p><b>Model:</b> {vehicle.model}</p>
      <p><b>Status:</b> {vehicle.status}</p>
      <p><b>Kilometers:</b> {vehicle.km}</p>
      <p><b>Fuel:</b> {vehicle.fuel}%</p>
      <p><b>Last Service:</b> {vehicle.lastService}</p>
    </div>
  );
}
