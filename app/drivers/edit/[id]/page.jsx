"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditDriver(props) {
  const { id } = use(props.params);
  const router = useRouter();
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/drivers/${id}`).then(res=>res.json()).then(setForm);
  }, [id]);

  if (!form) return <p className="p-6">Loading...</p>;

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    await fetch(`/api/drivers/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/drivers");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Driver</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" value={form.name} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="phone" value={form.phone} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="license" value={form.license} onChange={handleChange} className="w-full p-2 border rounded" />
        <textarea name="notes" value={form.notes} onChange={handleChange} className="w-full p-2 border rounded" />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}
