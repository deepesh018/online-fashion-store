import { useEffect, useState } from 'react';
import api from '../api/api';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const prods = await api.get('/products');
        setProducts(prods.data);

        const ords = await api.get('/orders'); // Add admin backend to get orders
        setOrders(ords.data);
      } catch(err){
        console.error(err);
      }
    };
    fetchAdminData();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl mb-6">Admin Dashboard</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Products</h2>
        <table className="w-full border-collapse border">
          <thead>
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">{p.category}</td>
                <td className="border p-2">${p.price.toFixed(2)}</td>
                <td className="border p-2">{p.countInStock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Orders</h2>
        <table className="w-full border-collapse border">
          <thead>
            <tr>
              <th className="border p-2">Order ID</th>
              <th className="border p-2">User</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id}>
                <td className="border p-2">{o._id}</td>
                <td className="border p-2">{o.user?.name || 'N/A'}</td>
                <td className="border p-2">${o.totalPrice.toFixed(2)}</td>
                <td className="border p-2">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default AdminDashboard;