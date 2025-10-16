import React, { useEffect, useState } from "react";
import API from "../api";

function ProductCard({ p, add }) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-md bg-white hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
      {/* Product image */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product details */}
      <div className="p-4 flex flex-col justify-between h-40">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{p.name}</h3>
          <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-coffee">${p.price.toFixed(2)}</span>
          <button
            onClick={() => add(p)}
            className="px-3 py-1 bg-coffee text-white rounded-lg hover:bg-amber-600 transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  useEffect(() => {
    API.get("/products")
      .then((r) => setProducts(r.data))
      .catch(() => {});
  }, []);

  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);

  function add(p) {
    const existing = cart.find((x) => x._id === p._id);
    if (existing) {
      setCart(
        cart.map((x) =>
          x._id === p._id ? { ...x, qty: x.qty + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6 text-coffee text-center">
        Our Coffee Menu
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p._id} p={p} add={add} />
        ))}
      </div>

      {/* Floating Cart Button */}
      <div className="fixed right-6 bottom-6">
        <a
          href="/cart"
          className="flex items-center gap-2 px-5 py-3 bg-coffee text-white rounded-full shadow-lg hover:bg-amber-700 transition"
        >
          🛒 Cart ({cart.reduce((s, c) => s + c.qty, 0)})
        </a>
      </div>
    </div>
  );
}