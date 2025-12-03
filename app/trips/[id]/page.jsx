"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

export default function TripView(props) {
  const { id } = use(props.params);
  const [trip, setTrip] = useState(null);

  useEffect(()=>{
    if(!id) return;
    fetch(`/api/trips/${id}`).then(r=>r.json()).then(setTrip).catch(()=>{});
  },[id]);

  if(!trip) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{trip.vehicle?.name || "Trip"}</h1>
      <p>Driver: {trip.driver?.name}</p>
      <p>Date: {new Date(trip.date).toLocaleString()}</p>
      <p>From: {trip.startLocation} → {trip.endLocation}</p>
      <p>Distance: {trip.distanceKm} km</p>
      <p>Fuel used: {trip.fuelUsed}</p>
      <p>Cost: ₹{trip.cost}</p>
      <p className="mt-3">{trip.notes}</p>
      <div className="mt-4">
        <Link href={`/trips/edit/${trip._id}`}><button className="px-3 py-1 bg-indigo-600 text-white rounded">Edit</button></Link>
      </div>
    </div>
  );
}
