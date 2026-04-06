// src/pages/ShippingInfoPage.jsx
import { Link } from 'react-router-dom';
import { ArrowLeft, Truck, Package, Globe, Clock } from 'lucide-react';

export default function ShippingInfoPage() {
  return (
    <div className="relative min-h-screen">
      {/* Dark Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950" />
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12">
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-gold mb-8 transition group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Truck size={32} className="text-gold" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Shipping <span className="gradient-text">Information</span>
            </h1>
          </div>
          <p className="text-muted max-w-2xl mx-auto">
            We offer fast, reliable shipping options to get your products to you as quickly as possible.
          </p>
        </div>

        {/* Shipping Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-center gap-3 mb-4">
              <Package size={24} className="text-gold" />
              <h3 className="text-xl font-bold text-white">Standard Shipping</h3>
            </div>
            <ul className="space-y-2 text-muted">
              <li>• Delivery time: 3-5 business days</li>
              <li>• FREE on orders over $100</li>
              <li>• $9.99 for orders under $100</li>
              <li>• Tracking included</li>
            </ul>
          </div>

          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-center gap-3 mb-4">
              <Clock size={24} className="text-gold" />
              <h3 className="text-xl font-bold text-white">Express Shipping</h3>
            </div>
            <ul className="space-y-2 text-muted">
              <li>• Delivery time: 1-2 business days</li>
              <li>• $19.99 flat rate</li>
              <li>• Priority handling</li>
              <li>• Real-time tracking</li>
            </ul>
          </div>
        </div>

        {/* Additional Info */}
        <div className="space-y-6">
          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <h3 className="text-xl font-bold text-white mb-4">Processing Time</h3>
            <p className="text-muted leading-relaxed">
              Orders are processed within 1-2 business days. Orders placed after 2 PM or on weekends will be processed the next business day.
            </p>
          </div>

          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-center gap-3 mb-4">
              <Globe size={24} className="text-gold" />
              <h3 className="text-xl font-bold text-white">International Shipping</h3>
            </div>
            <p className="text-muted leading-relaxed mb-4">
              We ship worldwide! International shipping rates and delivery times vary by location.
            </p>
            <ul className="space-y-2 text-muted">
              <li>• Delivery time: 7-14 business days</li>
              <li>• Calculated at checkout based on destination</li>
              <li>• Customs duties and taxes may apply</li>
              <li>• Full tracking provided</li>
            </ul>
          </div>

          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <h3 className="text-xl font-bold text-white mb-4">Order Tracking</h3>
            <p className="text-muted leading-relaxed">
              Once your order ships, you'll receive a tracking number via email. You can use this number to track your package in real-time. You can also view your order status in your account under "Order History".
            </p>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted mb-4">Have shipping questions?</p>
          <a 
            href="https://wa.me/254740482359" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-500 transition"
          >
            <span>Contact us on WhatsApp</span>
            <span className="text-sm">0740482359</span>
          </a>
        </div>
      </div>
    </div>
  );
}