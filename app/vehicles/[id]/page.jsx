"use client";

import { use, useEffect, useState } from "react";

export default function VehicleDetails(props) {
  const params = use(props.params);  
  const [vehicle, setVehicle] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!params?.id) return; // ⬅️ prevents calling undefined API

    fetch(`/api/vehicles/${params.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Vehicle not found");
        return res.json();
      })
      .then((data) => setVehicle(data))
      .catch((err) => setError(err.message));
  }, [params.id]);

  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!vehicle) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{vehicle.name}</h1>
      <p>Model: {vehicle.model}</p>
      <p>Status: {vehicle.status}</p>
      <p>Kilometers: {vehicle.km}</p>
      <p>Fuel: {vehicle.fuel}%</p>
      <p>Last Service: {vehicle.lastService}</p>
    </div>
  );
}
