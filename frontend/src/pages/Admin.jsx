import React, { useEffect, useState } from 'react';
import API from '../api';
import { io } from 'socket.io-client';
import toast, { Toaster } from 'react-hot-toast';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: 0 });
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    fetchAll();

    const socket = io(import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:4000');
    socket.emit('join', { userId: user.id, role: user.role });

    socket.on('newOrder', (order) => {
      setOrders(prev => [order, ...prev]);
      toast.success("🛎️ New Order Received!");
    });

    socket.on('orderUpdated', (updated) => {
      setOrders(prev => prev.map(o => (o._id === updated._id ? updated : o)));
    });

    return () => socket.disconnect();
  }, []);

  async function fetchAll() {
    try {
      const [pRes, oRes] = await Promise.all([API.get('/products'), API.get('/orders')]);
      setProducts(pRes.data); setOrders(oRes.data);
    } catch(err) { console.error(err); }
  }

  async function addProduct(e) {
    e.preventDefault();
    await API.post('/products', form);
    setForm({ name:'', description:'', price:0 }); fetchAll();
  }

  async function updatePrice(id) {
    const price = prompt('New price');
    if (!price) return;
    await API.put('/products/'+id, { price: parseFloat(price) });
    fetchAll();
  }

  async function changeStatus(id) {
    const status = prompt('New status (placed,preparing,ready,completed,cancelled)');
    if (!status) return;
    await API.put('/orders/'+id+'/status', { status });
    fetchAll();
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Toaster position="top-right" />
      <div className="p-4 bg-white rounded shadow">
        <h3 className="font-bold mb-2">Products</h3>
        <form onSubmit={addProduct} className="space-y-2 mb-4">
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full p-2 border rounded" />
          <input value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" className="w-full p-2 border rounded" />
          <input type="number" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} placeholder="Price" className="w-full p-2 border rounded" />
          <div className="text-right"><button className="px-3 py-1 bg-amber-400 text-white rounded">Add</button></div>
        </form>
        <ul className="space-y-2">
          {products.map(p=> (
            <li key={p._id} className="flex justify-between items-center">
              <div>{p.name} — ${p.price}</div>
              <button onClick={()=>updatePrice(p._id)} className="text-sm text-amber-600">Edit</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h3 className="font-bold mb-2">Orders</h3>
        <ul className="space-y-2">
          {orders.map(o=> (
            <li key={o._id} className="border p-2 rounded">
              <div className="flex justify-between">
                <div>#{o._id}</div>
                <div className="font-semibold">{o.status}</div>
              </div>
              <div className="mt-2 text-sm">Total: ${o.total}</div>
              <div className="mt-2">
                <button onClick={()=>changeStatus(o._id)} className="text-sm text-amber-600">Change status</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}