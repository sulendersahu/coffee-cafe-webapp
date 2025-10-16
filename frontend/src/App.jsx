import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import OrderStatus from './pages/OrderStatus';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';

function Header(){
  const user = JSON.parse(localStorage.getItem('user')||'null');
  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.href='/' };
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to='/' className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-amber-200 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12a9 9 0 1018 0A9 9 0 003 12z" fill="#6b2e1f"/></svg>
          </div>
          <div>
            <div className="text-lg font-bold brand">Coffee Cafe</div>
            <div className="text-xs text-gray-500">Fresh. Cozy. Online.</div>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/menu" className="text-sm">Menu</Link>
          <Link to="/orders" className="text-sm">My Orders</Link>
          {user?.role === 'admin' && <Link to="/admin" className="text-sm text-amber-600">Admin</Link>}
          {user ? (
            <button onClick={logout} className="text-sm text-red-500">Logout</button>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/menu' element={<Menu/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/orders' element={<OrderStatus/>} />
          <Route path='/admin/*' element={<Admin/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
        </Routes>
      </main>
    </div>
  )
}
