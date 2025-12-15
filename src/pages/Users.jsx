import React from "react";

const users = [
  { id: 1, name: "Raju", email: "raju@example.com" },
  { id: 2, name: "Maya", email: "maya@example.com" },
  { id: 3, name: "Sita", email: "sita@example.com" },
];

export default function UsersPage() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
      <h1 className="text-xl font-semibold mb-3">Users</h1>
      <ul className="space-y-2">
        {users.map((u) => (
          <li key={u.id} className="p-2 border rounded flex justify-between">
            <div>
              <div className="font-medium">{u.name}</div>
              <div className="text-sm text-gray-500">{u.email}</div>
            </div>
            <div className="text-sm text-gray-400">ID: {u.id}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
