import { useState, useEffect } from "react";


function EditSubscriptionModal({
  isOpen,
  onClose,
  onSubmit,
  subscription,
}) {
 const [formData, setFormData] = useState({
  user_email: "",
  plan_name: "",
  start_date: "",
  end_date: "",
  monthly_cost: "",
  status: "Active",
});

 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

useEffect(() => {
  if (subscription) {
    setFormData({
  ...subscription,
  start_date: subscription.start_date
    ?.split("T")[0],
  end_date: subscription.end_date
    ?.split("T")[0],
});
  }
}, [subscription]); 

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);

    setFormData({
      user_email: "",
      plan_name: "",
      start_date: "",
      end_date: "",
      monthly_cost: "",
      status: "Active",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-lg">

        <h2 className="text-2xl font-bold mb-4">
          Edit Subscription
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="email"
            name="user_email"
            placeholder="Email"
            required
            value={formData.user_email}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            name="plan_name"
            placeholder="Plan Name"
            required
            value={formData.plan_name}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            type="date"
            name="start_date"
            required
            value={formData.start_date}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            type="date"
            name="end_date"
            required
            value={formData.end_date}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            type="number"
            name="monthly_cost"
            placeholder="Monthly Cost"
            required
            value={formData.monthly_cost}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option>Active</option>
            <option>Expired</option>
            <option>Cancelled</option>
          </select>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditSubscriptionModal;