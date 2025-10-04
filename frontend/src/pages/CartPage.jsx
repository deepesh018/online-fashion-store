import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQty } from '../features/cart/cartSlice';
import { Link, useNavigate } from 'react-router-dom';

function CartPage() {
  const cartItems = useSelector(state => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const removeHandler = (productId, size, color) => {
    dispatch(removeItem({ productId, size, color }));
  };

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl mb-4">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link className="text-blue-600" to="/">Go back</Link></p>
      ) : (
        <div className="flex flex-col space-y-4">
          {cartItems.map(item => (
            <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center border rounded p-2">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div className="ml-4 flex-grow">
                <Link to={`/products/${item.productId}`} className="font-semibold text-lg">{item.name}</Link>
                <p>Size: {item.size}</p>
                <p>Color: {item.color}</p>
                <p>Price: ${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min={1}
                  max={item.countInStock}
                  value={item.qty}
                  onChange={e => dispatch(updateQty({ productId: item.productId, size: item.size, color: item.color, qty: Number(e.target.value) }))}
                  className="border rounded p-1 w-16 text-center"
                />
                <button
                  onClick={() => removeHandler(item.productId, item.size, item.color)}
                  className="bg-red-600 text-white p-2 rounded hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-6 text-right text-2xl font-semibold">Total: ${totalPrice.toFixed(2)}</div>
          <button
            onClick={checkoutHandler}
            className="bg-green-600 text-white px-6 py-3 rounded mt-4 hover:bg-green-700 text-xl mx-auto"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default CartPage;