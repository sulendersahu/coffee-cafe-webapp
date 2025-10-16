import React, { useEffect, useState } from 'react';
import API from '../api';
import { io } from 'socket.io-client';

export default function OrderStatus() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user) return;

    API.get('/orders/mine').then(r => setOrders(r.data));

    const socket = io(import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:4000');
    socket.emit('join', { userId: user.id, role: user.role });

    socket.on('orderUpdated', (updatedOrder) => {
      setOrders(prev =>
        prev.map(o => (o._id === updatedOrder._id ? updatedOrder : o))
      );
    });

    return () => socket.disconnect();
  }, [user]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      {orders.length === 0 ? (
        <div className="text-gray-500">No orders yet</div>
      ) : (
        <div className="grid gap-3">
          {orders.map(o => (
            <div key={o._id} className="p-3 bg-white rounded shadow">
              <div className="flex justify-between">
                <div className="font-semibold">Order {o._id}</div>
                <div className="text-sm">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div className="mt-2">
                Status:{" "}
                <span
                  className={`font-medium ${
                    o.status === 'completed'
                      ? 'text-green-600'
                      : o.status === 'preparing'
                      ? 'text-yellow-600'
                      : 'text-gray-800'
                  }`}
                >
                  {o.status}
                </span>
              </div>
              <div className="mt-2">Total: ${o.total}</div>
              <div className="mt-2 text-sm text-gray-600">Items:</div>
              <ul className="mt-1 list-disc ml-6 text-sm">
                {o.items.map(it => (
                  <li key={it._id}>{it.product?.name || it.product} x {it.qty}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
