"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

export default function DriverView(props) {
  const { id } = use(props.params);
  const [driver, setDriver] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/drivers/${id}`).then(res => res.json()).then(setDriver).catch(()=>{});
  }, [id]);

  if (!driver) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{driver.name}</h1>
      <p>Phone: {driver.phone}</p>
      <p>License: {driver.license}</p>
      <p>Status: {driver.status}</p>
      <p className="mt-3">{driver.notes}</p>
      <div className="mt-4 flex gap-2">
        <Link href={`/drivers/edit/${driver._id}`}><button className="px-3 py-1 bg-indigo-600 text-white rounded">Edit</button></Link>
      </div>
    </div>
  );
}
