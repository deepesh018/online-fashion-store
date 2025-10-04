import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setSelectedSize(data.sizes ? data.sizes[0] : '');
        setSelectedColor(data.colors ? data.colors[0] : '');
        setSelectedImage(data.images[0]);
      } catch(err){
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    dispatch(addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      qty: quantity,
      size: selectedSize,
      color: selectedColor,
      countInStock: product.countInStock,
    }));
    navigate('/cart');
  };

  if(loading) return <p>Loading...</p>;
  if(!product) return <p>Product not found.</p>;

  return (
    <div className="container mx-auto p-4 flex flex-col md:flex-row space-x-4">
      {/* Images */}
      <div className="md:w-1/2">
        <img src={selectedImage} alt={product.name} className="w-full h-96 object-cover rounded" />
        <div className="flex space-x-2 mt-2 overflow-x-auto">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name} ${idx}`}
              className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${img === selectedImage ? 'border-blue-600' : 'border-transparent'}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
        <p className="mb-4">{product.description}</p>
        <p className="text-xl font-semibold mb-4">${product.price.toFixed(2)}</p>

        {/* Size selector */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-4">
            <label className="block mb-1 font-medium">Select Size:</label>
            <select
              className="border rounded p-2 w-full"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {product.sizes.map(size => <option key={size} value={size}>{size}</option>)}
            </select>
          </div>
        )}

        {/* Color selector */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-4">
            <label className="block mb-1 font-medium">Select Color:</label>
            <select
              className="border rounded p-2 w-full"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
            >
              {product.colors.map(color => <option key={color} value={color}>{color}</option>)}
            </select>
          </div>
        )}

        {/* Quantity selector */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Quantity:</label>
          <input
            type="number"
            className="border rounded p-2 w-full"
            value={quantity}
            min={1}
            max={product.countInStock}
            onChange={e => setQuantity(Number(e.target.value))}
          />
        </div>

        {/* Add to cart */}
        <button
          onClick={addToCartHandler}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          disabled={product.countInStock === 0}
        >
          {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>

      </div>
    </div>
  );
}

export default ProductDetailPage;