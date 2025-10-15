import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product._id}`} className="border rounded p-2 hover:shadow-lg transition">
      <img src={product.images[0]} alt={product.name} className="w-full h-64 object-cover mb-2 rounded" />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-gray-700">${product.price.toFixed(2)}</p>
    </Link>
  );
}

export default ProductCard;