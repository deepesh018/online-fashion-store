import React from "react";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Classic Sneakers",
      price: "$75",
      oldPrice: "$95",
      color: "White/Red",
      img: "https://images.unsplash.com/photo-1616596871910-caae0a2f42df?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Leather Jacket",
      price: "$150",
      oldPrice: "$200",
      color: "Black",
      img: "https://images.unsplash.com/photo-1593032465173-b1d2da8a0712?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Elegant Watch",
      price: "$220",
      oldPrice: "$250",
      color: "Silver",
      img: "https://images.unsplash.com/photo-1600185360964-3a4f9f0a7e77?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      name: "Casual Backpack",
      price: "$60",
      oldPrice: "$80",
      color: "Gray",
      img: "https://images.unsplash.com/photo-1618354694692-c7e7c2cd9896?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="relative group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Sale Badge */}
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  SALE
                </div>
                {/* Quick Add Button */}
                <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-gray-900 font-semibold py-1 px-4 rounded opacity-0 group-hover:opacity-100 transition duration-300 shadow-md hover:bg-gray-200">
                  Add to Cart
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{product.color}</p>
                <div className="flex items-center gap-2">
                  <span className="text-gray-900 font-bold">{product.price}</span>
                  <span className="text-gray-400 line-through text-sm">{product.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
