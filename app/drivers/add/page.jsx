"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddDriver() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", license: "", status: "Active", notes: "" });

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    await fetch("/api/drivers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/drivers");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Driver</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full p-2 border rounded" />
        <input name="license" value={form.license} onChange={handleChange} placeholder="License" className="w-full p-2 border rounded" />
        <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" className="w-full p-2 border rounded" />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Create Driver</button>
      </form>
    </div>
  );
}
