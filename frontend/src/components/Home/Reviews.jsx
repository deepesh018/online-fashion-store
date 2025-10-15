import React from "react";
import { Star } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Alice Johnson",
      title: "Great quality and fast shipping!",
      rating: 5,
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 2,
      name: "Michael Smith",
      title: "Loved the design and color options.",
      rating: 4,
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      name: "Sophie Lee",
      title: "Customer support was super helpful.",
      rating: 5,
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 4,
      name: "David Brown",
      title: "Quality is okay for the price, overall satisfied.",
      rating: 4,
      img: "https://randomuser.me/api/portraits/men/56.jpg",
    },
  ];

  return (
    <section className=" py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl font-extrabold text-gray-900 mb-12 text-center">
          What Our Customers Say
        </h2>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 relative"
            >
              {/* Rating */}
              <div className="flex items-center mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 mb-4 text-sm">{review.title}</p>

              {/* Reviewer Info */}
              <div className="flex items-center">
                <img
                  src={review.img}
                  alt={review.name}
                  className="w-10 h-10 rounded-full mr-3 object-cover"
                />
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{review.name}</p>
                  <p className="text-gray-500 text-xs">Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
