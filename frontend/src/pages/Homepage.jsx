import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import ProductCard from '../components/Common/ProductCard';
import Navbar from '../components/Common/Navbar';
import Hero from '../components/Home/Slides/Hero';
import Trending from '../components/Home/Trending';
import Footer from '../components/Common/Footer';
import AlsoLiked from '../components/Home/AlsoLiked';
import Reviews from '../components/Home/Reviews';
import Carousel from '../components/Home/Carousel';
import Categories from '../components/Home/Categories';
import SalePromo from '../components/Home/SalePromo';
import FeatureHighlights from '../components/Home/FeatureHighlights';
import YouMayAlsoLike from '../components/Home/YouMayAlsoLike';
function HomePage() {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  return (
    <div>
      <Navbar />
      <Carousel />
      <Categories />
      {/* Our Products */}
      <div className="items-center justify-center py-4 cursor-default">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 text-center">Trending Products</h2>
      </div>
      <Trending />
      {/* Promotional banner */}
      <SalePromo />
      <Reviews />
      <AlsoLiked />
      <FeatureHighlights />
      <Footer />
    </div>
  );
}

export default HomePage;