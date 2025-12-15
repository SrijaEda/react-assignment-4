import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Calendar, Kanban, Ticket, Users } from "lucide-react";

export default function Sidebar() {
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: Home },
    { to: "/calendar", label: "Calendar", icon: Calendar },
    { to: "/kanban", label: "Kanban", icon: Kanban },
    { to: "/tickets", label: "Tickets", icon: Ticket },
    { to: "/users", label: "Users", icon: Users },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 p-4 hidden md:block">
      <h2 className="text-lg font-semibold mb-6">Admin</h2>
      <nav className="flex flex-col space-y-2">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded 
                 ${isActive ? "bg-blue-500 text-white" : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"}`
              }
            >
              <Icon size={16} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
