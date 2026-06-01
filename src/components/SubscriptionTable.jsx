import { calculateRemainingDays } from "../utils/calculateRemainingDays";
import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function SubscriptionTable({ subscriptions,
  statusFilter,
  setStatusFilter,
  onEdit,
  onDelete, }) {
  const [search, setSearch] =
  useState("");

  const [sortOrder, setSortOrder] =
  useState("none");

  const filteredSubscriptions =
  subscriptions.filter(
    (sub) =>
      sub.user_email
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      sub.plan_name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  let sortedSubscriptions = [
  ...filteredSubscriptions,
];

if (sortOrder === "asc") {
  sortedSubscriptions.sort(
    (a, b) =>
      Number(a.monthly_cost) - Number(b.monthly_cost)
  );
}

if (sortOrder === "desc") {
  sortedSubscriptions.sort(
    (a, b) =>
      Number(b.monthly_cost) - Number(a.monthly_cost)
  );
}

  return (
<div className="bg-white text-gray-800 rounded-xl shadow mt-6 overflow-x-auto">
      <input
  type="text"
  placeholder="🔍 Search by email or plan..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  className="border border-gray-300 p-3 rounded-xl w-full md:w-96 mb-4 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
/>

<select
  value={sortOrder}
  onChange={(e) =>
    setSortOrder(e.target.value)
  }
>
  <option value="none">
    Sort Cost
  </option>
  <option value="asc">
    Low → High
  </option>
  <option value="desc">
    High → Low
  </option>
</select>

{/* <select
  value={statusFilter}
  onChange={(e) =>
    setStatusFilter(e.target.value)
  }
  className="border p-2 rounded-lg"
>
  <option>All</option>
  <option>Active</option>
  <option>Expired</option>
  <option>Cancelled</option>
</select>  */}

      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-4 text-left font-semibold text-gray-700">Email</th>
            <th className="p-4 text-left font-semibold text-gray-700">Plan</th>
            <th className="p-4 text-left font-semibold text-gray-700">Cost</th>
            <th className="p-4 text-left font-semibold text-gray-700">Status</th>
            <th className="p-4 text-left font-semibold text-gray-700">Remaining Days</th>
            <th className="p-4 text-left font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>

       <tbody>
  {sortedSubscriptions.length === 0 ? (
    <tr>
      <td
        colSpan="6"
        className="text-center p-5 text-gray-500"
      >
        <div className="py-8">
  <p className="text-lg text-gray-500">
    No subscriptions found
  </p>
  <p className="text-sm text-gray-500">
    Try changing filters or add a new subscription.
  </p>
</div>
      </td>
    </tr>
  ) : (
    sortedSubscriptions.map((sub) => (
      <tr
        key={sub.subscription_id}
       className="hover:bg-blue-50 transition text-gray-800"
      >
        <td className="border p-3">
          {sub.user_email}
        </td>

        <td className="border p-3">
          {sub.plan_name}
        </td>

        <td className="border p-3">
          ₹{sub.monthly_cost}
        </td>

        <td className="border p-3">
          <span
            className={`px-3 py-1 rounded text-white ${
              sub.status === "Active"
                ? "bg-green-500"
                : sub.status === "Expired"
                ? "bg-red-500"
                : "bg-yellow-500"
            }`}
          >
            {sub.status}
          </span>
        </td>

        <td className="border p-3">
          {calculateRemainingDays(sub.end_date)}
        </td>

        <td className="border p-3">
          <button
  onClick={() => onEdit(sub)}
  className="bg-blue-500 text-white px-3 py-2 rounded-lg mr-2 hover:bg-blue-600"
>
  <FaEdit />
</button>

<button
  onClick={() =>
    onDelete(sub.subscription_id)
  }
  className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
>
  <FaTrash />
</button>
        </td>
      </tr>
    ))
  )}
</tbody>
      </table>
    </div>
  );
}

export default SubscriptionTable;