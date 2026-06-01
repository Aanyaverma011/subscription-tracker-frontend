import { useEffect, useState } from "react";
import API from "../api/subscriptionApi";
import SubscriptionTable from "../components/SubscriptionTable";
import StatsCards from "../components/StatsCards";
import AddSubscriptionModal from "../components/AddSubscriptionModal";
import { ToastContainer, toast } from "react-toastify";
import EditSubscriptionModal from "../components/EditSubscriptionModal";
import DeleteModal from "../components/DeleteModal";
import { FaPlus } from "react-icons/fa";
import SubscriptionChart from "../components/SubscriptionChart";

function Dashboard() {
  const [isModalOpen, setIsModalOpen] =
  useState(false);

const [isEditOpen, setIsEditOpen] = useState(false);

const [selectedSubscription, setSelectedSubscription] =
  useState(null);

  const [subscriptions, setSubscriptions] =
    useState([]);

    const [loading, setLoading] = useState(true);

    const [isDeleteOpen, setIsDeleteOpen] =
  useState(false);

const [deleteSubscriptionId, setDeleteSubscriptionId] =
  useState(null);

  const [statusFilter, setStatusFilter] =
  useState("All");

  const fetchSubscriptions = async () => {
  try {
    setLoading(true);

    const res = await API.get("/");

    setSubscriptions(res.data.data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

const exportCSV = () => {
  const headers = [
    "Email",
    "Plan",
    "Cost",
    "Status",
    "Start Date",
    "End Date",
  ];

  const rows = subscriptions.map((sub) => [
    sub.user_email,
    sub.plan_name,
    sub.monthly_cost,
    sub.status,
    sub.start_date,
    sub.end_date,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "subscriptions.csv";
  link.click();
};

   const filteredSubscriptions =
  statusFilter === "All"
    ? subscriptions
    : subscriptions.filter(
        (sub) =>
          sub.status === statusFilter
      );

    const addSubscription = async (
  formData
) => {
  try {
    await API.post("/", formData);

    toast.success(
      "Subscription Added Successfully"
    );

    fetchSubscriptions();

    setIsModalOpen(false);
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Failed to Add Subscription"
    );
  }
};

const deleteSubscription = async () => {
  try {
    console.log(
      "Deleting ID:",
      deleteSubscriptionId
    );

    await API.delete(
      `/${deleteSubscriptionId}`
    );

    toast.success(
      "Subscription Deleted"
    );

    fetchSubscriptions();

    setIsDeleteOpen(false);
    setDeleteSubscriptionId(null);

  } catch (error) {
    console.log(error);

    toast.error(
      "Failed to delete subscription"
    );
  }
};

const updateSubscription = async (
  id,
  data
) => {
  try {
    await API.put(`/${id}`, data);

    toast.success(
      "Subscription Updated"
    );

    fetchSubscriptions();

    setIsEditOpen(false);

  } catch (error) {
    toast.error(
      "Failed to update"
    );
  }
};

  useEffect(() => {
    fetchSubscriptions();
  }, []);

if (loading) {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
    </div>
  );
}

  return (
  <div className="min-h-screen bg-gray-100 p-8">
<div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
    <h1 className="text-4xl font-bold">
      Subscription Dashboard
    </h1>

    <p className="text-blue-100 mt-2">
    Manage all subscriptions from one place
  </p>
  </div>

  <p className="text-gray-500 mt-2">
  Last Updated:
  {new Date().toLocaleString()}
</p>

<StatsCards
  subscriptions={filteredSubscriptions}
/>

<SubscriptionChart
  subscriptions={subscriptions}
/>

    <div className="flex justify-between items-center mt-6">

  <h2 className="text-xl font-semibold">
    Subscriptions
  </h2>

  <select
  value={statusFilter}
  onChange={(e) =>
    setStatusFilter(e.target.value)
  }
  className="border border-gray-300 rounded-lg px-3 py-2"
>
  <option value="All">All</option>
  <option value="Active">Active</option>
  <option value="Expired">Expired</option>
  <option value="Cancelled">Cancelled</option>
</select>

  <button
  onClick={() => setIsModalOpen(true)}
  className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-5 py-2 rounded-xl hover:bg-gray-100 transition"
>
  <FaPlus />
  <span>Add Subscription</span>
</button>

</div>

<button
  onClick={exportCSV}
  className="bg-green-600 text-white px-4 py-2 rounded-lg"
>
  Export CSV
</button>



   <SubscriptionTable
  subscriptions={filteredSubscriptions}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
  onEdit={(sub) => {
    setSelectedSubscription(sub);
    setIsEditOpen(true);
  }}
  onDelete={(id) => {
    setDeleteSubscriptionId(id);
    setIsDeleteOpen(true);
  }}
/>

<AddSubscriptionModal
  isOpen={isModalOpen}
  onClose={() =>
    setIsModalOpen(false)
  }
  onSubmit={addSubscription}
/>

<ToastContainer
  position="top-right"
  autoClose={3000}
/>

<EditSubscriptionModal
  isOpen={isEditOpen}
  onClose={() =>
    setIsEditOpen(false)
  }
  subscription={
    selectedSubscription
  }
  onSubmit={(data) =>
    updateSubscription(
      selectedSubscription.subscription_id,
      data
    )
  }
/>

<DeleteModal
  isOpen={isDeleteOpen}
  onClose={() =>
    setIsDeleteOpen(false)
  }
  onConfirm={deleteSubscription}
/>

<footer className="text-center text-gray-500 mt-10">
  Built with React, Node.js, Express & MySQL
</footer>
  </div>

  
  
);
}



export default Dashboard;

