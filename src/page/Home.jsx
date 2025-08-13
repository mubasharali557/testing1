import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const categories = [
    "Watches",
    "Cap",
    "T-Shirts",
    "Jeans",
    "Glasses",
    "Shoes",
    "Leather Bag",
    "Casual Shoes",
    "Purse",
    "Jeans",
    "Cricket batt",
    "All",
  ];
      // { name: "Cap", price: 15, oldPrice: 88, img: "/download3.jpg", link: "/product/cap" },


  const products = [
    { name: "Watches", price: 499, img: "/download2.jpg", link: "/product/watches" },
    { name: "Cap", price: 15,   img: "/download3.jpg", link: "/product/cap" },
    { name: "T-Shirt with Print", price: 59, img: "/download1.jpg", link: "/product/tshirt" },
    { name: "Glasses", price: 150, img: "/download4.jpg", link: "/product/glasses" },
    { name: "Shoes", price: 99, img: "/download5.jpg", link: "/product/shoes" },
    { name: "Leather Bag", price: 199, img: "/download6.jpg", link: "/product/leather-bag" },
    { name: "Casual Shoes", price: 199, img: "/download7.jpg", link: "/product/casual-shoes" },
    { name: "Purse", price: 295, img: "/download8.jpg", link: "/product/purse" },
    { name: "Jeans", price: 110, img: "/download9.jpg", link: "/product/Jeans" },
      { name: "Cricket batt", price: 110, img: "/download10.jpg", link: "/product/Cricket batt" },
  ];

  // Add to Cart & Navigate
  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    navigate("/cart"); 
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section
        className="flex flex-col items-center justify-center min-h-96 w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/ali.jpg')" }}
      >
        <div className="relative w-full max-w-6xl flex justify-center items-center">
          <h2 className="absolute text-white text-4xl md:text-6xl font-bold tracking-wide">
            FLAWLESS TIME.
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex flex-1 bg-white">
        {/* Sidebar */}
        <aside className="hidden md:block w-72 border-r px-6 py-8">
          <h3 className="font-bold text-sm pb-4">WHAT TO BUY?</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((cat, idx) => (
              <li key={idx} className="py-1 cursor-pointer hover:text-yellow-500">
                {cat}
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-3 text-sm text-gray-700">
            {["NEW ARRIVALS", "HOME", "SHOP", "ABOUT", "CONTACT" ,].map((t, i) => (
              <div
                key={i}
                className="cursor-pointer hover:text-yellow-500"
                onClick={() => navigate(`/${t.toLowerCase().replace(/\s/g, "")}`)}
              >
                {t}
              </div>
            ))}
            {/* My Cart with Count */}
            <div
              className="cursor-pointer hover:text-yellow-500 font-semibold"
              onClick={() => navigate("/cart")}
            >
              MY CART ({cart.length})
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="p-6 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, idx) => (
              <div
                key={idx}
                className="border rounded-lg p-6 flex flex-col items-center hover:shadow-md transition"
              >
                <div className="w-full flex justify-center">
                  <img src={p.img} alt={p.name} className="h-36 object-contain" />
                </div>
                <h4 className="mt-4 text-sm font-semibold">{p.name}</h4>
                <p className="mt-2 text-lg font-bold">
                  ${p.price}
                  {p.oldPrice && (
                    <span className="line-through text-red-500 ml-2 text-base">
                      ${p.oldPrice}
                    </span>
                  )}
                </p>
                <div className="mt-4 flex gap-2">
                  <button className="px-3 py-1 border rounded-md text-sm hover:bg-gray-100">
                    Quick Look
                  </button>
                  <button
                    className="px-3 py-1 bg-yellow-400 rounded-md text-sm font-semibold"
                    onClick={() => handleAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <button className="text-sm uppercase tracking-wide">Load more +</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
