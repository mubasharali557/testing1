import React from "react";

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center text-yellow-500">
        About Us
      </h1>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <p className="text-gray-700 leading-relaxed mb-4">
          Welcome to <span className="font-semibold">Mubashar Shop</span> — your
          one-stop shop for premium quality fashion and accessories at the best
          prices. We believe in delivering products that not only look good but
          also make you feel confident and stylish.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Our journey began with a passion for fashion and a mission to make
          high-quality products accessible to everyone. From classic designs to
          modern trends, our collection is carefully curated to meet every
          customer’s needs.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Thank you for choosing <span className="font-semibold">Mubashar Shop</span>.
          We look forward to serving you with the best products and excellent
          customer service.
        </p>
      </div>
    </div>
  );
}
