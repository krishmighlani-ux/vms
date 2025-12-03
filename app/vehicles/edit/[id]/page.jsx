"use client";

import React, { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditVehicle(props) {
  const { id } = use(props.params); // unwrap
  const router = useRouter();

  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/vehicles/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Vehicle not found");
        return res.json();
      })
      .then((data) => setForm(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!form) return <p className="p-6">Loading...</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(`/api/vehicles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    router.push("/");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Vehicle</h1>

      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="model"
          value={form.model}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="km"
          value={form.km}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="fuel"
          value={form.fuel}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="lastService"
          type="date"
          value={form.lastService}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button className="bg-purple-600 text-white px-4 py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
}
