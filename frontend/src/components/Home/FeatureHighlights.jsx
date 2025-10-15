import React from "react";
import { Truck, ShieldCheck, RotateCcw, Star } from "lucide-react";

const features = [
  {
    icon: <Truck className="w-8 h-8 text-gray-700" />,
    title: "Free Shipping",
    desc: "On all orders above ₹999",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-gray-700" />,
    title: "Best Quality",
    desc: "Premium fabrics, long-lasting wear",
  },
  {
    icon: <RotateCcw className="w-8 h-8 text-gray-700" />,
    title: "Easy Returns",
    desc: "7-day return policy, no hassle",
  },
  {
    icon: <Star className="w-8 h-8 text-gray-700" />,
    title: "Top Rated",
    desc: "Loved by our happy customers",
  },
];

const FeatureHighlights = () => {
  return (
    <div className="w-full py-14 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center space-y-3"
          >
            {feature.icon}
            <h3 className="text-base md:text-lg font-semibold text-gray-800">
              {feature.title}
            </h3>
            <p className="text-sm md:text-base text-gray-500">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureHighlights;
