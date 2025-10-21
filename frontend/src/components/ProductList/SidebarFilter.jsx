import React from "react";
import { X } from "lucide-react";

const SidebarFilter = ({
  isOpen,
  onClose,
  selectedGenders,
  setSelectedGenders,
  selectedTypes,
  setSelectedTypes,
  selectedStyles,
  setSelectedStyles,
  maxPrice,
  setMaxPrice,
}) => {
  const toggleFilter = (value, selected, setSelected) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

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
        className={`fixed md:static shadow-lg rounded-r-2xl mt-2 top-0 left-0 z-30 bg-white 
        h-full md:h-auto md:w-64 w-3/4 p-5 space-y-6 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 
        overflow-y-auto md:overflow-visible`}
      >
        <div className="flex items-center justify-between md:hidden sticky top-0 bg-white pb-2 z-10">
          <h3 className="font-bold text-xl">Filters</h3>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
            <X size={22} />
          </button>
        </div>

        {/* Gender */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Gender</h3>
          <ul className="space-y-2 text-gray-700">
            {["Men", "Women", "Unisex"].map((gender) => (
              <li key={gender}>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes(gender)}
                    onChange={() =>
                      toggleFilter(gender, selectedGenders, setSelectedGenders)
                    }
                    className="accent-black"
                  />
                  <span>{gender}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Clothing Type */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Clothing Type</h3>
          <ul className="space-y-2 text-gray-700">
            {[
              "Sweatshirt",
              "Oversized Tshirt",
              "Jacket",
              "Jeans",
              "Shorts",
              "Dresses",
              "Activewear",
            ].map((type) => (
              <li key={type}>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() =>
                      toggleFilter(type, selectedTypes, setSelectedTypes)
                    }
                    className="accent-black"
                  />
                  <span>{type}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Price */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Price</h3>
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-black"
          />
          <div className="text-sm text-gray-500 flex justify-between">
            <span>₹0</span>
            <span>₹{maxPrice}</span>
          </div>
        </div>

        {/* Style */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Style</h3>
          <ul className="space-y-2 text-gray-700">
            {[
              "Casual",
              "Streetwear",
              "Minimal",
              "Oversized",
              "Party",
              "Formal",
            ].map((style) => (
              <li key={style}>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedStyles.includes(style)}
                    onChange={() =>
                      toggleFilter(style, selectedStyles, setSelectedStyles)
                    }
                    className="accent-black"
                  />
                  <span>{style}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
        >
          Apply Filters
        </button>
      </aside>
    </>
  );
};

export default SidebarFilter;
