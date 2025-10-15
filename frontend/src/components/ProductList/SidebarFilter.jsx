import React from "react";
import { X } from "lucide-react";

const SidebarFilter = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
        ></div>
      )}

      <aside
        className={`fixed md:static shadow-lg rounded-r-2xl mt-2 top-0 left-0 z-30 bg-white h-auto md:h-full md:w-64 w-3/4 p-5 space-y-6 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Close button (mobile only) */}
        <div className="flex items-center justify-between md:hidden">
          <h3 className="font-bold text-xl">Filters</h3>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
            <X size={22} />
          </button>
        </div>

        {/* Category */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Category</h3>
          <ul className="space-y-2 text-gray-700">
            {["T-Shirt", "Sweatshirt", "Dress", "Pants", "Skirt"].map((cat) => (
              <li key={cat}>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-black" />
                  <span>{cat}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Price */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Price</h3>
          <input type="range" min="0" max="500" className="w-full accent-black" />
          <div className="text-sm text-gray-500 flex justify-between">
            <span>&#8377;0</span>
            <span>&#8377;500</span>
          </div>
        </div>

        {/* Size */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Size</h3>
          <div className="flex flex-wrap gap-2">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                className="border px-3 py-1 rounded-lg text-sm hover:bg-black hover:text-white transition"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Apply Button */}
        <button className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition">
          Apply Filters
        </button>
      </aside>
    </>
  );
};

export default SidebarFilter;
