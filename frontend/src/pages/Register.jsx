import React, { useState } from 'react';
import API from '../api';
export default function Register(){
  const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault(); try{ const res = await API.post('/auth/register',{ name,email,password }); localStorage.setItem('token', res.data.token); localStorage.setItem('user', JSON.stringify(res.data.user)); window.location.href='/'; } catch(err){ alert('Register failed'); } }
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h3 className="font-bold text-lg mb-3">Create account</h3>
      <form onSubmit={submit} className="space-y-3">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full p-2 border rounded" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border rounded" />
        <div className="text-right"><button className="px-4 py-2 bg-amber-400 text-white rounded">Sign up</button></div>
      </form>
    </div>
  )
}
