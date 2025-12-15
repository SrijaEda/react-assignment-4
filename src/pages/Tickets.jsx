import React, { useState } from "react";

const initial = [
  { id: 1, movie: "Avengers", user: "Raju", seat: "A1", price: 300 },
  { id: 2, movie: "Spiderman", user: "Maya", seat: "B3", price: 250 },
  { id: 3, movie: "Inception", user: "Sita", seat: "C2", price: 200 },
];

export default function TicketsPage() {
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const [form, setForm] = useState({ movie: "", user: "", seat: "", price: "" });
  const [editingId, setEditingId] = useState(null);

  const filtered = rows.filter(
    (r) =>
      r.movie.toLowerCase().includes(filter.toLowerCase()) ||
      r.user.toLowerCase().includes(filter.toLowerCase())
  );
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice((page - 1) * perPage, page * perPage);

function addOrUpdate(e) {
  e.preventDefault();

  // ❌ Validation popup
  if (!form.movie || !form.user || !form.seat || !form.price) {
    alert("❌ Please fill all fields");
    return;
  }

  if (editingId) {
    setRows(rs =>
      rs.map(r =>
        r.id === editingId
          ? { ...r, ...form, price: Number(form.price) }
          : r
      )
    );
    alert("✅ Ticket updated successfully");
  } else {
    setRows(rs => [
      ...rs,
      { ...form, price: Number(form.price), id: Date.now() }
    ]);
    alert("✅ Ticket added successfully");
  }

  // reset
  setForm({ movie: "", user: "", seat: "", price: "" });
  setEditingId(null);
}


  function edit(row) {
    setForm({ movie: row.movie, user: row.user, seat: row.seat, price: row.price });
    setEditingId(row.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function del(id) {
    if (!confirm("Delete this ticket?")) return;
    setRows((rs) => rs.filter((r) => r.id !== id));
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">Tickets (CRUD)</h1>

      <form onSubmit={addOrUpdate} className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-4">
        <input
          value={form.movie}
          onChange={(e) => setForm((f) => ({ ...f, movie: e.target.value }))}
          placeholder="Movie"
          className="p-2 border rounded bg-gray-50 dark:bg-gray-700"
        />
        <input
          value={form.user}
          onChange={(e) => setForm((f) => ({ ...f, user: e.target.value }))}
          placeholder="User"
          className="p-2 border rounded bg-gray-50 dark:bg-gray-700"
        />
        <input
          value={form.seat}
          onChange={(e) => setForm((f) => ({ ...f, seat: e.target.value }))}
          placeholder="Seat"
          className="p-2 border rounded bg-gray-50 dark:bg-gray-700"
        />
        <input
          value={form.price}
          onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
          placeholder="Price"
          type="number"
          className="p-2 border rounded bg-gray-50 dark:bg-gray-700"
        />
        <div className="flex gap-2">
          <button type="submit" className="px-3 py-2 bg-blue-500 text-white rounded">
            {editingId ? "Update" : "Add"}
          </button>
          <button
            type="button"
            onClick={() => {
              setForm({ movie: "", user: "", seat: "", price: "" });
              setEditingId(null);
            }}
            className="px-3 py-2 border rounded"
          >
            Clear
          </button>
        </div>
      </form>

      <div className="flex items-center justify-between mb-2">
        <input
          placeholder="Filter by movie or user"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
          className="p-2 border rounded bg-gray-50 dark:bg-gray-700"
        />
        <div className="text-sm text-gray-500">Total: {filtered.length}</div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-left text-sm text-gray-600 dark:text-gray-300">
              <th className="py-2">Movie</th>
              <th>User</th>
              <th>Seat</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="py-2">{r.movie}</td>
                <td>{r.user}</td>
                <td>{r.seat}</td>
                <td>{r.price}</td>
                <td className="space-x-2">
                  <button onClick={() => edit(r)} className="px-2 py-1 text-sm border rounded">
                    Edit
                  </button>
                  <button onClick={() => del(r.id)} className="px-2 py-1 text-sm border rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan="5" className="py-4 text-center text-sm text-gray-500">
                  No tickets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-3">
        <div>
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-2 py-1 border rounded mr-2">
            Prev
          </button>
          <button onClick={() => setPage((p) => Math.min(pages, p + 1))} className="px-2 py-1 border rounded">
            Next
          </button>
        </div>
        <div className="text-sm">Page {page} / {pages}</div>
      </div>
    </div>
  );
}
