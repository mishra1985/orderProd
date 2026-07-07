import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";
import { getProducts, deleteProduct } from "../services/product.service";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  async function fetchProducts() {
    try {
      const response = await getProducts();

      console.log("PRODUCT RESPONSE:", response.data);

      const productList = Array.isArray(response.data)
        ? response.data
        : response.data.data;

      setProducts(productList || []);
    } catch (error) {
      console.log("GET PRODUCTS ERROR:", error.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProduct(id);
      await fetchProducts();

      if (selectedProduct?._id === id) {
        setSelectedProduct(null);
      }
    } catch (error) {
      console.log("DELETE PRODUCT ERROR:", error.message);
    }
  }

  function handleEdit(product) {
    setSelectedProduct(product);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 flex justify-center items-start py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900 antialiased">
      <div className="bg-white w-full max-w-3xl p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-100/50">
        
        {/* Header Section */}
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Product Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create, view, and manage your product inventory seamlessly.
          </p>
        </div>

        {/* Form Section */}
        <div className="mb-10 p-6 bg-slate-50 rounded-xl border border-slate-200/60 shadow-inner">
          <ProductForm
            selectedProduct={selectedProduct}
            setSelectedProduct={setSelectedProduct}
            fetchProducts={fetchProducts}
          />
        </div>

        {/* Products List Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-800">
              Current Products
            </h2>
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              {products.length} {products.length === 1 ? 'Product' : 'Products'}
            </span>
          </div>

          <div className="space-y-4">
            {products.length === 0 ? (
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
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" 
                  />
                </svg>
                <p className="text-slate-600 font-medium text-lg">No products found</p>
                <p className="text-slate-400 text-sm mt-1">Submit the form above to add your first product.</p>
              </div>
            ) : (
              /* Product Cards Wrapper */
              <div className="flex flex-col gap-4">
                {products.map((product) => (
                  <ProductCard
                    key={product._id}
                    data={product}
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