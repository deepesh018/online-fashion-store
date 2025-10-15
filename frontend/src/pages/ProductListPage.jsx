import React, { useState } from "react";
import SidebarFilter from "../components/ProductList/SidebarFilter";
import ProductCard from "../components/ProductList/ProductCard";
import { SlidersHorizontal } from "lucide-react";
import Navbar from "../components/Common/Navbar";

const products = [
  {
    id: 1,
    name: "Line-Pattern Zipper Sweatshirt",
    category: "Sweatshirt",
    price: 200,
    gender: "Male",
    tag: "NEW",
    image: "https://via.placeholder.com/400x500?text=Sweatshirt+1",
  },
  {
    id: 2,
    name: "Black Fantasy",
    category: "Oversized Tshirt",
    price: 240,
    gender: "Unisex",
    image: "https://via.placeholder.com/400x500?text=Sweatshirt+2",
  },
  {
    id: 3,
    name: "Brooklyn NYC Sweatshirt",
    category: "Sweatshirt",
    price: 200,
    gender: "Female",
    tag: "BEST SELLER",
    image: "https://via.placeholder.com/400x500?text=Sweatshirt+3",
  },
  {
    id: 4,
    name: "Basic Orange",
    category: "Jacket",
    price: 200,
    gender: "Male",
    tag: "HOT PROMO",
    image: "https://via.placeholder.com/400x500?text=Sweatshirt+4",
  },
  {
    id: 5,
    name: "Flowers Printed Sweatshirt",
    category: "Oversized",
    price: 200,
    gender: "Unisex",
    image: "https://via.placeholder.com/400x500?text=Sweatshirt+5",
  },
];

const ProductListing = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <Navbar />
      <div className="flex flex-col md:flex-row bg-gray-50 min-h-screen relative">
        {/* Sidebar */}
        <SidebarFilter
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 md:ml-0">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 border rounded-md md:hidden"
              >
                <SlidersHorizontal size={22} />
              </button>
              <h2 className="text-2xl font-bold">Our Products</h2>
            </div>

            <select
              className="border border-gray-300 rounded-2xl px-4 py-2 text-sm font-medium shadow-sm focus:outline-none  focus:border-gray-400 bg-white text-gray-700 transition duration-200"
            >
              <option className="bg-white text-gray-700">Sort by: Most Popular</option>
              <option className="bg-white text-gray-700">Price: Low to High</option>
              <option className="bg-white text-gray-700">Price: High to Low</option>
            </select>



          </div>

          {/* Product Grid */}
          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductListing;
