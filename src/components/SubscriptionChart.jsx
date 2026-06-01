import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function SubscriptionChart({ subscriptions }) {
  const active = subscriptions.filter(
    (sub) => sub.status === "Active"
  ).length;

  const expired = subscriptions.filter(
    (sub) => sub.status === "Expired"
  ).length;

  const cancelled = subscriptions.filter(
    (sub) => sub.status === "Cancelled"
  ).length;

  const data = [
    {
      name: "Active",
      value: active,
    },
    {
      name: "Expired",
      value: expired,
    },
    {
      name: "Cancelled",
      value: cancelled,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#ef4444",
    "#eab308",
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mt-6">
      <h2 className="text-xl font-bold mb-4">
        Subscription Analytics
      </h2>

      <div className="h-80">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {data.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[index]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SubscriptionChart;