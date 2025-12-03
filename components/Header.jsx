import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm py-4 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
          V
        </div>
        <h1 className="text-lg font-semibold">Vehicle Management System</h1>
      </div>

      <div className="flex items-center gap-4">
        <input 
          placeholder="Search…" 
          className="px-3 py-1 border rounded-md text-sm outline-none"
        />
        <Link href="/vehicles/add">
  <button className="bg-purple-600 text-white px-4 py-2 rounded">
    Add Vehicle
  </button>
</Link>
      </div>
    </header>
  )
}
