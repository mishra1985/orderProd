// import { useEffect, useState } from "react";
// import { createProduct, updateProduct } from "../services/product.service";

// const initialState = {
//   name: "",
//   idx: "",
//   price: "",
// };

// export default function ProductForm({
//   selectedProduct,
//   setSelectedProduct,
//   fetchProducts,
// }) {
//   const [formData, setFormData] = useState(initialState);

//   useEffect(() => {
//     if (selectedProduct) {
//       setFormData({
//         name: selectedProduct.name || "",
//         idx: selectedProduct.idx || "",
//         price: selectedProduct.price || "",
//       });
//     } else {
//       setFormData(initialState);
//     }
//   }, [selectedProduct]);

//   function handleChange(e) {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();

//     try {
//       const productData = {
//         name: formData.name,
//         idx: Number(formData.idx),
//         price: Number(formData.price),
//       };

//       if (selectedProduct) {
//         await updateProduct(selectedProduct._id, productData);
//       } else {
//         await createProduct(productData);
//       }

//       await fetchProducts();

//       setFormData(initialState);
//       setSelectedProduct(null);
//     } catch (error) {
//       console.log("SAVE PRODUCT ERROR:", error.message);
//     }
//   }

//   function handleCancel() {
//     setFormData(initialState);
//     setSelectedProduct(null);
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white p-5 rounded-lg shadow mb-5"
//     >
//       <h2 className="text-xl font-bold mb-4">
//         {selectedProduct ? "product update cheyyu" : "product add cheyyu"}
//       </h2>

//       <div className="mb-3">
//         <label className="block mb-1 font-semibold">Product Name</label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
          
//           className="border w-full p-2 rounded"
//           required
//         />
//       </div>

//       <div className="mb-3">
//         <label className="block mb-1 font-semibold">Product Idx</label>
//         <input
//           type="number"
//           name="idx"
//           value={formData.idx}
//           onChange={handleChange}
          
//           className="border w-full p-2 rounded"
//           required
//         />
//       </div>

//       <div className="mb-4">
//         <label className="block mb-1 font-semibold">Price</label>
//         <input
//           type="number"
//           name="price"
//           value={formData.price}
//           onChange={handleChange}
          
//           className="border w-full p-2 rounded"
//           required
//         />
//       </div>

//       <div className="flex gap-3">
//         <button
//           type="submit"
//           className="border px-4 py-2 rounded hover:bg-gray-100"
//         >
//           {selectedProduct ? "Update Product" : "Create Product"}
//         </button>

//         {selectedProduct && (
//           <button
//             type="button"
//             onClick={handleCancel}
//             className="border px-4 py-2 rounded hover:bg-gray-100"
//           >
//             Cancel
//           </button>
//         )}
//       </div>
//     </form>
//   );
// }
import { useEffect, useState } from "react";
import { createOrder, updateOrder } from "../services/order.service";
import { getUsers } from "../services/user.service";
import { getProducts } from "../services/product.service";

const initialState = {
  user: "",
  product: "",
  quantity: "",
};

export default function OrderForm({
  selectedOrder,
  setSelectedOrder,
  fetchOrders,
}) {
  const [formData, setFormData] = useState(initialState);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  async function fetchUsersAndProducts() {
    try {
      const userResponse = await getUsers();
      const productResponse = await getProducts();

      const userList = Array.isArray(userResponse.data)
        ? userResponse.data
        : userResponse.data.data;

      const productList = Array.isArray(productResponse.data)
        ? productResponse.data
        : productResponse.data.data;

      setUsers(userList || []);
      setProducts(productList || []);
    } catch (error) {
      console.log("GET USERS OR PRODUCTS ERROR:", error.message);
    }
  }

  useEffect(() => {
    fetchUsersAndProducts();
  }, []);

  useEffect(() => {
    if (selectedOrder) {
      setFormData({
        user: selectedOrder.user?._id || selectedOrder.user || "",
        product:
          selectedOrder.products?.[0]?.product?._id ||
          selectedOrder.products?.[0]?.product ||
          "",
        quantity: selectedOrder.products?.[0]?.quantity || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [selectedOrder]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const orderData = {
        user: formData.user,
        products: [
          {
            product: formData.product,
            quantity: Number(formData.quantity),
          },
        ],
      };

      if (selectedOrder) {
        await updateOrder(selectedOrder._id, orderData);
      } else {
        await createOrder(orderData);
      }

      await fetchOrders();

      setFormData(initialState);
      setSelectedOrder(null);
    } catch (error) {
      console.log("SAVE ORDER ERROR:", error.message);
    }
  }

  function handleCancel() {
    setFormData(initialState);
    setSelectedOrder(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-5"
    >
      <h2 className="text-xl font-bold text-slate-800 mb-1 border-b border-slate-200 pb-3">
        {selectedOrder ? "Update Order Details" : "Create New Order"}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Select User
          </label>
          <select
            name="user"
            value={formData.user}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            required
          >
            <option value="" disabled>Select a user</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Select Product
          </label>
          <select
            name="product"
            value={formData.product}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            required
          >
            <option value="" disabled>Select a product</option>
            {products.map((product) => (
              <option key={product._id} value={product._id}>
                {product.name} - ₹{product.price}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Quantity
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="e.g. 1"
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            min="1"
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-3 mt-4">
        <button
          type="submit"
          className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-500/50 transition-all shadow-sm"
        >
          {selectedOrder ? "Update Order" : "Create Order"}
        </button>

        {selectedOrder && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-5 py-2.5 bg-white text-slate-700 font-medium rounded-lg border border-slate-300 hover:bg-slate-50 focus:ring-4 focus:ring-slate-200 transition-all shadow-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}