import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { ShoppingCart, Minus, Plus } from "lucide-react";
import mock from "../../src/assets/images/mockup01.jpg"
import mock02 from "../../src/assets/images/mockup02.jpg"
import mock03 from "../../src/assets/images/mockup03.jpg"
import Navbar from '../components/Common/Navbar';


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

  // useEffect(() => {
  //   const fetchProduct = async () => {
  //     try {
  //       const { data } = await api.get(`/products/${id}`);
  //       setProduct(data);
  //       setSelectedSize(data.sizes ? data.sizes[0] : '');
  //       setSelectedColor(data.colors ? data.colors[0] : '');
  //       setSelectedImage(data.images[0]);
  //     } catch(err){
  //       console.error(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchProduct();
  // }, [id]);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // 🧩 Dummy product data (T-shirt with discount & orange theme)
        const dummyData = {
          _id: "1",
          name: "Classic Oversized T-Shirt",
          description:
            "This premium oversized t-shirt is crafted from 100% soft cotton. Designed for comfort and style, it’s your perfect everyday essential.",
          price: 799, // discounted price
          originalPrice: 1599,
          discount: 50,
          countInStock: 10,
          sizes: ["S", "M", "L", "XL"],
          colors: ["Black", "White", "Beige"],
          images: [
            mock,
            mock02,
            mock03,
            mock,
          ],
        };

        // Simulate API delay
        setTimeout(() => {
          setProduct(dummyData);
          setSelectedSize(dummyData.sizes[0]);
          setSelectedColor(dummyData.colors[0]);
          setSelectedImage(dummyData.images[0]);
          setLoading(false);
        }, 500);
      } catch (err) {
        console.error("Error fetching dummy product:", err);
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

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <>
      <Navbar />
    <div className="max-w-6xl mx-auto mt-[70px] p-4 flex flex-col md:flex-row items-center md:items-start gap-10">
      {/* Image Section */}
      <div className="md:w-1/2">
        <img
          src={selectedImage}
          alt={product.name}
          className="w-full h-[450px] object-cover rounded-xl"
        />

        {/* Thumbnails */}
        <div className="flex space-x-3 mt-4 justify-center md:justify-start">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name} ${idx}`}
              className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${img === selectedImage
                  ? "border-orange-500 opacity-100"
                  : "border-transparent opacity-70 hover:opacity-100"
                }`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div className="md:w-1/2 space-y-5">
        <span className="uppercase tracking-widest text-orange-500 font-semibold text-sm">
          T-Shirt Company
        </span>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          {product.name}
        </h1>

        <p className="text-gray-600 leading-relaxed">
          {product.description}
        </p>

        {/* Price Section */}
        <div>
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-bold text-gray-900">
              ₹{product.price}
            </span>
            <span className="bg-orange-100 text-orange-600 font-semibold px-2 py-1 rounded-md text-sm">
              {product.discount}%
            </span>
          </div>
          <p className="text-gray-400 line-through text-sm">
            ₹{product.originalPrice}
          </p>
        </div>

        {/* Quantity Selector */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center justify-between bg-gray-100 rounded-lg w-full sm:w-40 px-4 py-2">
            <button
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="text-orange-600 font-bold hover:opacity-70"
            >
              <Minus size={18} />
            </button>
            <span className="font-semibold text-gray-800">{quantity}</span>
            <button
              onClick={() =>
                setQuantity((prev) =>
                  prev < product.countInStock ? prev + 1 : prev
                )
              }
              className="text-orange-600 font-bold hover:opacity-70"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={addToCartHandler}
            className="flex items-center cursor-pointer justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition w-full sm:w-auto"
          >
            <ShoppingCart size={20} /> Add To Cart
          </button>
        </div>
      </div>
    </div>
    </>
  );
}

export default ProductDetailPage;