"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-[calc(100vh-64px)] border-r p-4 hidden md:block">
      <nav className="flex flex-col gap-2">

        <Link href="/" className="py-2 px-3 rounded hover:bg-indigo-50">
          Dashboard
        </Link>

        <Link href="/vehicles" className="py-2 px-3 rounded hover:bg-indigo-50">
          Vehicles
        </Link>

        <Link href="/drivers" className="py-2 px-3 rounded hover:bg-indigo-50">
          Drivers
        </Link>

        <Link href="/trips" className="py-2 px-3 rounded hover:bg-indigo-50">
          Trips
        </Link>

        <Link href="/maintenance" className="py-2 px-3 rounded hover:bg-indigo-50">
          Maintenance
        </Link>

        <Link href="/settings" className="py-2 px-3 rounded hover:bg-indigo-50">
          Settings
        </Link>

      </nav>
    </aside>
  );
}
