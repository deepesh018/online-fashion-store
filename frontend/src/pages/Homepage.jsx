import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Accessories from '../components/Accessories';
import Trending from '../components/Trending';
import Footer from '../components/Footer';
import FeaturedProducts from '../components/Featured';
import Reviews from '../components/Reviews';
function HomePage() {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  return (
    <div>
      <Navbar />
      <Hero />
      <Accessories />
      <Trending />
      <FeaturedProducts />
      <Reviews />
      <Footer />
    </div>
  );
}

export default HomePage;