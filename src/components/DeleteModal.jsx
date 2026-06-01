function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

     <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">

  <h2 className="text-xl font-bold text-gray-800">
    Delete Subscription
  </h2>

  <p className="mt-3 text-gray-600">
    Are you sure you want to delete this
    subscription? This action cannot
    be undone.
  </p>

  <div className="flex justify-end gap-3 mt-6">

    <button
      onClick={onClose}
      className="px-4 py-2 border rounded-lg"
    >
      Cancel
    </button>

    <button
      onClick={onConfirm}
      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
    >
      Delete
    </button>

  </div>

</div>

    </div>
  );
}

export default DeleteModal;