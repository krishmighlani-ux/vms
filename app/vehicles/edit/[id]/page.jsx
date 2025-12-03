"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditVehicle(props) {
  const params = use(props.params); // ✔ FIX
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!params?.id) return; // ⬅ prevent undefined fetch

    fetch(`/api/vehicles/${params.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Vehicle not found");
        return res.json();
      })
      .then((data) => setForm(data))
      .catch((err) => setError(err.message));
  }, [params.id]);

  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!form) return <p className="p-6">Loading...</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(`/api/vehicles/${params.id}`, {
      method: "PUT",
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
