
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side - Contact Info */}
        <div className="bg-blue-600 text-white p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
            <p className="mb-6">
              We would love to hear from you! Fill out the form and we will get back to you as soon as possible.
            </p>

            <div className="space-y-4">
              <p className="flex items-center gap-3">
                <FaMapMarkerAlt /> 123 Street, Lahore, Pakistan
              </p>
              <p className="flex items-center gap-3">
                <FaPhoneAlt /> +92 324 5233273
              </p>
              <p className="flex items-center gap-3">
                <FaEnvelope /> contact@mubasharshop.com
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-8">
            <a href="#" className="p-3 bg-white text-blue-600 rounded-full hover:bg-gray-200">
              <FaFacebookF />
            </a>
            <a href="#" className="p-3 bg-white text-blue-600 rounded-full hover:bg-gray-200">
              <FaInstagram />
            </a>
            <a href="#" className="p-3 bg-white text-blue-600 rounded-full hover:bg-gray-200">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">Contact Form</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input type="text" placeholder="Enter your name" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input type="email" placeholder="Enter your email" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea rows="4" placeholder="Write your message..." className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
