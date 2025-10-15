import React from "react";

const PromoBanner = () => {
  const banners = [
    {
      id: 1,
      title: "Summer Sale",
      subtitle: "Up to 50% off on all items",
      btnText: "Shop Now",
      img: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Check out our latest collection",
      btnText: "Explore",
      img: "https://images.unsplash.com/photo-1600185360964-3a4f9f0a7e77?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Free Shipping",
      subtitle: "On orders above $100",
      btnText: "Learn More",
      img: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="relative group rounded-lg overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src={banner.img}
                alt={banner.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h3 className="text-xl md:text-2xl font-bold mb-2">{banner.title}</h3>
                <p className="text-sm md:text-base mb-4">{banner.subtitle}</p>
                <button className="px-4 py-2 bg-white text-gray-900 font-semibold rounded hover:bg-gray-200 transition">
                  {banner.btnText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
