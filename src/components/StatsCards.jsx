import {
  FaBan,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
  FaRupeeSign,
} from "react-icons/fa";

function StatsCards({ subscriptions }) {

  const totalSubscriptions =
  subscriptions.length;

const activeSubscriptions =
  subscriptions.filter(
    (sub) => sub.status === "Active"
  ).length;

const expiredSubscriptions =
  subscriptions.filter(
    (sub) => sub.status === "Expired"
  ).length;

  const cancelledSubscriptions =
  subscriptions.filter(
    (sub) => sub.status === "Cancelled"
  ).length;

const totalRevenue =
  subscriptions.reduce(
    (sum, sub) =>
      sum + Number(sub.monthly_cost),
    0
  );
    

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-6">
<div className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-xl transition">

  <div>
    <h3 className="text-gray-500">
      Total Subscriptions
    </h3>

    <p className="text-3xl font-bold mt-2">
      {totalSubscriptions}
    </p>
  </div>

  <FaUsers className="text-4xl text-blue-500" />

</div>

      <div className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-xl transition">

  <div>
    <h3 className="text-gray-500">
      Active
    </h3>

    <p className="text-3xl font-bold text-green-600 mt-2">
      {activeSubscriptions}
    </p>
  </div>

  <FaCheckCircle className="text-4xl text-green-500" />

</div>


      <div className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-xl transition">

  <div>
    <h3 className="text-gray-500">
      Expired
    </h3>

    <p className="text-3xl font-bold text-red-600 mt-2">
      {expiredSubscriptions}
    </p>
  </div>

  <FaTimesCircle className="text-4xl text-red-500" />

</div>


      <div className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-xl transition">

  <div>
    <h3 className="text-gray-500">
      Monthly Revenue
    </h3>

    <p className="text-3xl font-bold text-blue-600 mt-2">
      ₹{totalRevenue.toLocaleString("en-IN")}
    </p>
  </div>

  <FaRupeeSign className="text-4xl text-indigo-500" />

</div>

<div className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center">
  <div>
    <h3 className="text-gray-500">
      Cancelled
    </h3>

    <p className="text-3xl font-bold text-yellow-600">
      {cancelledSubscriptions}
    </p>
  </div>

  <FaBan className="text-4xl text-yellow-500" />
</div>

    </div>
  );
}

export default StatsCards;