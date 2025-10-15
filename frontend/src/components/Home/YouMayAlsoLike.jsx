import React from "react";

const products = [
  {
    id: 1,
    name: "Classic White Tee",
    price: "₹799",
    image: "https://via.placeholder.com/300x400?text=White+Tee",
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: "₹1,999",
    image: "https://via.placeholder.com/300x400?text=Denim+Jacket",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    price: "₹2,499",
    image: "https://via.placeholder.com/300x400?text=Sneakers",
  },
  {
    id: 4,
    name: "Summer Dress",
    price: "₹1,499",
    image: "https://via.placeholder.com/300x400?text=Summer+Dress",
  },
];

const YouMayAlsoLike = () => {
  return (
    <section className="w-full py-14 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-10 text-center">
          You May Also Like
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((item) => (
            <div key={item.id} className="text-center">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover rounded-lg mb-3 hover:opacity-90 transition"
              />
              <h3 className="text-gray-800 text-base font-medium">
                {item.name}
              </h3>
              <p className="text-gray-500 text-sm">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YouMayAlsoLike;
