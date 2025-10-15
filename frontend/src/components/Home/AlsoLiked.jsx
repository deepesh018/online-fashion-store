import React from "react";
import Img01 from "../../assets/images/Recommeded01.jpg";
import Img02 from "../../assets/images/Recommended02.jpg";
import Img03 from "../../assets/images/Recommended03.jpg";
import Img04 from "../../assets/images/Recommended04.jpg";

const AlsoLiked = () => {
  const products = [
    {
      id: 1,
      name: "Classic Sneakers",
      price: "75",
      oldPrice: "95",
      color: "White/Red",
      img: Img01,
    },
    {
      id: 2,
      name: "Leather Jacket",
      price: "150",
      oldPrice: "200",
      color: "Black",
      img: Img02,
    },
    {
      id: 3,
      name: "Elegant Watch",
      price: "220",
      oldPrice: "250",
      color: "Silver",
      img: Img03,
    },
    {
      id: 4,
      name: "Casual Backpack",
      price: "60",
      oldPrice: "80",
      color: "Gray",
      img: Img04,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-12 text-center tracking-tight">
          You May Also Like
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-gray-400 transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Subtle Sale Tag */}
                <div className="absolute top-3 left-3 bg-gray-900 text-white text-xs font-medium px-2 py-0.5 rounded-sm tracking-wide">
                  SALE
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 text-center">
                <h3 className="text-lg font-medium text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{product.color}</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-900 font-semibold">&#8377; {product.price}</span>
                  <span className="text-gray-400 line-through text-sm">&#8377; {product.oldPrice}</span>
                </div>

                {/* Add to Cart Button */}
                <button className="mt-4 border border-gray-300 cursor-pointer text-gray-700 text-sm font-medium px-4 py-1.5 rounded-full hover:bg-gray-100 transition">
                  <a href="/">Add to Cart</a>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AlsoLiked;
