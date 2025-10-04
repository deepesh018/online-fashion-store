import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../features/cart/cartSlice';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

function CheckoutPage() {
  const cartItems = useSelector(state => state.cart.cartItems);
  const userInfo = useSelector(state => state.users.userInfo);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [shippingAddress, setShippingAddress] = useState({
    address: '', city: '', postalCode: '', country: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('Stripe');
  const [loading, setLoading] = useState(false);
  const [error,setError] = useState('');

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = totalPrice > 100 ? 0 : 10;
  const taxPrice = totalPrice * 0.15;

  const submitHandler = async (e) => {
    e.preventDefault();
    if(!userInfo){
      setError('You must be logged in to checkout.');
      return;
    }
    if(cartItems.length === 0){
      setError('Cart is empty.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      // Create order data
      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item.productId,
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          size: item.size,
          color: item.color,
        })),
        shippingAddress,
        paymentMethod,
        taxPrice,
        shippingPrice,
        totalPrice: totalPrice + shippingPrice + taxPrice,
      };

      // Create order on backend
      const { data: createdOrder } = await api.post('/orders', orderData);

      // For payment demo, create Stripe Payment Intent
      if(paymentMethod === 'Stripe'){
        const { data } = await api.post('/payment', { amount: Math.round((totalPrice + shippingPrice + taxPrice)*100)/100 });
        alert('Payment simulated. Client secret: ' + data.clientSecret);
      }

      dispatch(clearCart());
      navigate(`/orders/${createdOrder._id}`);

    } catch(err){
      setError(err.response?.data?.message || 'Checkout failed');
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <h1 className="text-3xl mb-6">Checkout</h1>
      {error && <p className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</p>}
      <form onSubmit={submitHandler} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Address</label>
          <input type="text" className="border p-2 rounded w-full" required value={shippingAddress.address} onChange={e => setShippingAddress({...shippingAddress, address:e.target.value})} />
        </div>
        <div>
          <label className="block font-medium mb-1">City</label>
          <input type="text" className="border p-2 rounded w-full" required value={shippingAddress.city} onChange={e => setShippingAddress({...shippingAddress, city:e.target.value})} />
        </div>
        <div>
          <label className="block font-medium mb-1">Postal Code</label>
          <input type="text" className="border p-2 rounded w-full" required value={shippingAddress.postalCode} onChange={e => setShippingAddress({...shippingAddress, postalCode:e.target.value})} />
        </div>
        <div>
          <label className="block font-medium mb-1">Country</label>
          <input type="text" className="border p-2 rounded w-full" required value={shippingAddress.country} onChange={e => setShippingAddress({...shippingAddress, country:e.target.value})} />
        </div>

        <div>
          <label className="block font-medium mb-1">Payment Method</label>
          <select className="border p-2 rounded w-full" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
            <option value="Stripe">Stripe</option>
            <option value="PayPal">PayPal (Demo)</option>
          </select>
        </div>

        <div className="mt-4 text-lg">
          <p>Items Price: ${totalPrice.toFixed(2)}</p>
          <p>Shipping: ${shippingPrice.toFixed(2)}</p>
          <p>Tax: ${taxPrice.toFixed(2)}</p>
          <p className="font-bold">Total: ${(totalPrice + shippingPrice + taxPrice).toFixed(2)}</p>
        </div>

        <button type="submit" disabled={loading} className="bg-green-600 text-white py-3 rounded w-full mt-4 hover:bg-green-700">
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;