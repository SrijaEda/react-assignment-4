import React from "react";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="text-sm text-gray-500 dark:text-gray-400">Users</div>
          <div className="text-2xl font-bold">1,200</div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="text-sm text-gray-500 dark:text-gray-400">Tickets</div>
          <div className="text-2xl font-bold">4,321</div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="text-sm text-gray-500 dark:text-gray-400">Revenue</div>
          <div className="text-2xl font-bold">$12,340</div>
        </div>
      </div>
    </div>
  );
}
