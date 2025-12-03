export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-[calc(100vh-64px)] border-r p-4 hidden md:block">
      <nav className="flex flex-col gap-2">
        {["Dashboard", "Vehicles", "Drivers", "Trips", "Maintenance", "Settings"].map((item) => (
          <a
            key={item}
            className="px-3 py-2 rounded-md hover:bg-indigo-50 cursor-pointer"
          >
            {item}
          </a>
        ))}
      </nav>
    </aside>
  )
}
