import { Heart, ShoppingCart } from "lucide-react";
import CardImage from "../../assets/images/CardImage.jpg"

const ProductCard = ({ product }) => {
  return (
   <div className="w-[350px] h-[500px] rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition group flex flex-col">
  {/* Image Section */}
  <div className="relative flex-grow h-[70%] p-3">
    <div className="w-full h-full overflow-hidden rounded-lg">
      <img
        src={CardImage}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>

    {product.tag && (
      <span className="absolute top-6 left-6 bg-black text-white text-xs px-2 py-1 rounded-full">
        {product.tag}
      </span>
    )}
    <button className="absolute cursor-pointer top-6 right-6 p-2 bg-white rounded-full shadow hover:text-red-500">
      <Heart size={18} />
    </button>
  </div>

  {/* Bottom Info Section */}
  <div className="p-4 space-y-1 mt-auto">
    <h4 className="font-semibold text-gray-900">
      <a href="/products/:id">{product.name}</a>
      </h4>
    <p className="text-gray-600">&#8377; {product.price}</p>
    <button className="mt-3 w-full cursor-pointer flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
      <ShoppingCart size={18} /> Add to Cart
    </button>
  </div>
</div>

  );
};

export default ProductCard;
