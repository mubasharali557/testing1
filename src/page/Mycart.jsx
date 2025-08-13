
import React, { useState } from 'react';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';


const sampleProducts = [
  { id: 1, name: "Watches", price: 499, img: "/download2.jpg" },
  { id: 2, name: "Cap", price: 55, img: "/download3.jpg" },
  { id: 3, name: "T-Shirt with Print", price: 59, img: "/download1.jpg" },
  { id: 4, name: "Glasses", price: 150, img: "/download4.jpg" },
  { id: 5, name: "Shoes", price: 99, img: "/download5.jpg" },
  { id: 6, name: "Leather Bag", price: 199, img: "/download6.jpg" },
  { id: 7, name: "Casual Shoes", price: 199, img: "/download7.jpg" },
  { id: 8, name: "Purse", price: 295, img: "/download8.jpg" },
  { id: 9, name: "Jeans", price: 110, img: "/download9.jpg" },
  { id: 10, name: "Cricket Bat", price: 110, img: "/download10.jpg" }
];

export default function MyCart() {
  const [items, setItems] = useState([]); 

  const addItem = (productId) => {
    const productToAdd = sampleProducts.find(p => p.id === productId);
    if (!productToAdd) return;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === productToAdd.id);
      if (existing) {
        return prev.map((item) =>
          item.id === productToAdd.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...productToAdd, qty: 1 }];
    });
  };


  const changeQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 200 || subtotal === 0 ? 0 : 12.5;
  const tax = subtotal * 0.13; 
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    alert(`Proceeding to checkout. Total: $${total.toFixed(2)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          {/* Cart items */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">My Cart</h2>

            {items.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                Your cart is empty.
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 items-center p-4 rounded-lg border">
                    <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center">
                      {item.img ? (
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover rounded" />
                      ) : (
                        <span className="text-gray-400">No image</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="mt-2 font-medium">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => changeQty(item.id, -1)}
                        className="p-2 rounded-full border hover:bg-gray-100"
                      >
                        <FiMinus />
                      </button>

                      <div className="w-10 text-center">{item.qty}</div>

                      <button
                        onClick={() => changeQty(item.id, +1)}
                        className="p-2 rounded-full border hover:bg-gray-100"
                      >
                        <FiPlus />
                      </button>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 ml-2 rounded-full text-red-600 hover:bg-red-50"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Summary */}
          <aside className="p-4 border rounded-lg bg-gray-50">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (13%)</span> {/* Updated to match calculation */}
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-3 mt-3 flex justify-between font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full mt-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:opacity-95 disabled:opacity-50"
              disabled={items.length === 0}
            >
              Checkout
            </button>
          </aside>
        </div>
      </div>
      
      {/* Product buttons */}
      <div className="mt-8 flex gap-4 flex-wrap">
        {sampleProducts.map((product) => (
          <button
            key={product.id}
            onClick={() => addItem(product.id)}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Add {product.name}
          </button>
        ))}
      </div>
    </div>
  );
}
