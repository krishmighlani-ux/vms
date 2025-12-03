"use client";

export default function SettingsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      <div className="bg-white p-4 rounded shadow">
        <p className="text-sm text-gray-600">No critical settings yet. You can add:</p>
        <ul className="list-disc pl-5 mt-2">
          <li>Authentication (next-auth)</li>
          <li>Roles & permissions</li>
          <li>Backup / export DB</li>
        </ul>
      </div>
    </div>
  );
}
