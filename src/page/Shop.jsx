import React, { useState } from "react";

export default function Shop() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Watches", price: 499, img: "/download2.jpg" },
    { id: 2, name: "Cap", price: 299, img: "/download3.jpg" },
    { id: 3, name: "T-Shirt", price: 599, img: "/download1.jpg" },
    { id: 4, name: "Jeans", price: 999, img: "/download9.jpg" },
    { id: 5, name: "Glasses", price: 399, img: "/download4.jpg" },
    { id: 6, name: "Shoes", price: 1299, img: "/download5.jpg" },
     { id: 7, name: "Casual Shoes", price: 199, img: "/download7.jpg" },
  { id: 8, name: "Purse", price: 295, img: "/download8.jpg" },
  { id: 9, name: "Jeans", price: 110, img: "/download9.jpg" },
  { id: 10, name: "Cricket Bat", price: 110, img: "/download10.jpg" }
  ];

  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Shop</h1>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-48 h-48 object-cover rounded-lg mb-4"
            />
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-yellow-500 font-bold">Rs {product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-4 px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
