import { useEffect, useState } from "react";
import OrderCard from "../components/OrderCard";
import OrderForm from "../components/OrderForm";
import { getOrders, deleteOrder } from "../services/order.service";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  async function fetchOrders() {
    try {
      const response = await getOrders();

      console.log("FULL ORDER RESPONSE:", response.data);

      const orderList = Array.isArray(response.data)
        ? response.data
        : response.data.data;

      setOrders(orderList || []);
    } catch (error) {
      console.log("GET ORDERS ERROR:", error.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteOrder(id);
      await fetchOrders();

      if (selectedOrder?._id === id) {
        setSelectedOrder(null);
      }
    } catch (error) {
      console.log("DELETE ORDER ERROR:", error.message);
    }
  }

  function handleEdit(order) {
    setSelectedOrder(order);
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 flex justify-center items-start py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900 antialiased">
      <div className="bg-white w-full max-w-3xl p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-100/50">
        
        {/* Header Section */}
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Order Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create, view, and manage your current orders seamlessly.
          </p>
        </div>

        {/* Form Section */}
        <div className="mb-10 p-6 bg-slate-50 rounded-xl border border-slate-200/60 shadow-inner">
          <OrderForm
            selectedOrder={selectedOrder}
            setSelectedOrder={setSelectedOrder}
            fetchOrders={fetchOrders}
          />
        </div>

        {/* Orders List Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-800">
              Recent Orders
            </h2>
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
            </span>
          </div>

          <div className="space-y-4">
            {orders.length === 0 ? (
              /* Premium Empty State */
              <div className="flex flex-col items-center justify-center py-16 px-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <svg 
                  className="w-12 h-12 text-slate-400 mb-4" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" 
                  />
                </svg>
                <p className="text-slate-600 font-medium text-lg">No orders found</p>
                <p className="text-slate-400 text-sm mt-1">Submit the form above to create your first order.</p>
              </div>
            ) : (
              /* Order Cards Wrapper */
              <div className="flex flex-col gap-4">
                {orders.map((order) => (
                  <OrderCard
                    key={order._id}
                    data={order}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}