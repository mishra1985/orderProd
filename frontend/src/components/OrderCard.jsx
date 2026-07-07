export default function OrderCard({ data, onEdit, onDelete }) {
  const userName = data.user?.name || "No user";
  const userEmail = data.user?.email || "";

  const firstProduct = data.products?.[0];
  const productName = firstProduct?.product?.name || "No product";
  const productPrice = firstProduct?.product?.price || 0;
  const quantity = firstProduct?.quantity || 0;

  const total = productPrice * quantity;

  return (
    <div className="flex justify-between items-center bg-white p-4 mb-2 rounded shadow">
      <div>
        <h3 className="font-bold">User: {userName}</h3>
        <p className="text-sm text-gray-600">{userEmail}</p>

        <p className="text-sm text-gray-600 mt-2">
          Product: {productName}
        </p>

        <p className="text-sm text-gray-500">Quantity: {quantity}</p>
        <p className="text-sm text-gray-500">Price: ₹{productPrice}</p>
        <p className="text-sm font-bold">Total: ₹{total}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(data)}
          className="border px-3 py-1 rounded hover:bg-gray-100"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(data._id)}
          className="border px-3 py-1 rounded hover:bg-gray-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}