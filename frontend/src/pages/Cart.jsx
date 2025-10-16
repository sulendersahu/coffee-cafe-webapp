import React, { useState } from 'react';
import API from '../api';

export default function Cart(){
  const [cart, setCart] = React.useState(JSON.parse(localStorage.getItem('cart')||'[]'));
  const [loading, setLoading] = React.useState(false);

  function changeQty(id, delta){
    setCart(cart.map(i=> i._id===id? {...i, qty: Math.max(1, i.qty+delta)} : i));
  }
  function remove(id){ setCart(cart.filter(i=> i._id!==id)); }

  const total = cart.reduce((s,c)=> s + c.price * c.qty, 0).toFixed(2);

  async function place(){
    try{
      const token = localStorage.getItem('token');
      if (!token){ alert('Please login to place order'); window.location.href='/login'; return; }
      setLoading(true);
      const res = await API.post('/orders', { items: cart.map(i=> ({ product: i._id, qty:i.qty, price:i.price })), total: parseFloat(total) });
      localStorage.removeItem('cart'); setCart([]);
      alert('Order placed! ID: ' + res.data._id);
      window.location.href='/orders';
    } catch(err){ alert('Order failed'); } finally{ setLoading(false); }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length===0 ? <div className="text-gray-500">Cart empty</div> : (
        <div className="grid gap-4">
          {cart.map(i=> (
            <div key={i._id} className="p-3 bg-white rounded shadow flex items-center justify-between">
              <div>
                <div className="font-semibold">{i.name}</div>
                <div className="text-sm text-gray-500">${i.price} x {i.qty}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>changeQty(i._id, -1)} className="px-2">-</button>
                <div>{i.qty}</div>
                <button onClick={()=>changeQty(i._id, +1)} className="px-2">+</button>
                <button onClick={()=>remove(i._id)} className="ml-4 text-red-500">Remove</button>
              </div>
            </div>
          ))}
          <div className="text-right font-bold">Total: ${total}</div>
          <div className="text-right"><button onClick={place} className="px-4 py-2 bg-amber-500 text-white rounded" disabled={loading}>{loading? 'Placing...' : 'Place Order'}</button></div>
        </div>
      )}
    </div>
  )
}
