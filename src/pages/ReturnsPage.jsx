// src/pages/ReturnsPage.jsx
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Package, Clock, CheckCircle } from 'lucide-react';

export default function ReturnsPage() {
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
            <RotateCcw size={32} className="text-gold" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Returns & <span className="gradient-text">Refunds</span>
            </h1>
          </div>
          <p className="text-muted max-w-2xl mx-auto">
            We want you to be completely satisfied with your purchase. If you're not, we're here to help.
          </p>
        </div>

        {/* Return Policy */}
        <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-8 border border-border/30 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">30-Day Return Policy</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <Clock size={32} className="text-gold mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">30 Days</h3>
              <p className="text-sm text-muted">From delivery date</p>
            </div>
            <div className="text-center">
              <Package size={32} className="text-gold mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Original Condition</h3>
              <p className="text-sm text-muted">Unused & packaged</p>
            </div>
            <div className="text-center">
              <CheckCircle size={32} className="text-gold mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Full Refund</h3>
              <p className="text-sm text-muted">Money back guarantee</p>
            </div>
          </div>
        </div>

        {/* How to Return */}
        <div className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-white">How to Return an Item</h2>
          
          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-gold font-bold">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Contact Us</h3>
                <p className="text-muted">
                  Email us at kyalokennedy142@gmail.com or WhatsApp 0740481359 within 30 days of receiving your order. Include your order number and reason for return.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-gold font-bold">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Package Your Item</h3>
                <p className="text-muted">
                  Pack the item securely in its original packaging with all tags, accessories, and documentation included.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-gold font-bold">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Ship It Back</h3>
                <p className="text-muted">
                  We'll provide you with a prepaid return shipping label. Drop off your package at any authorized shipping location.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-gold font-bold">4</span>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Receive Refund</h3>
                <p className="text-muted">
                  Once we receive and inspect your return, we'll process your refund within 5-7 business days to your original payment method.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What Can't Be Returned */}
        <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Non-Returnable Items</h3>
          <ul className="space-y-2 text-muted">
            <li>• Custom or personalized orders</li>
            <li>• Perishable goods</li>
            <li>• Intimate or sanitary goods</li>
            <li>• Hazardous materials</li>
            <li>• Sale or clearance items (unless defective)</li>
            <li>• Items damaged through normal wear and tear</li>
          </ul>
        </div>

        {/* Exchanges */}
        <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Exchanges</h3>
          <p className="text-muted leading-relaxed">
            We offer exchanges for defective or damaged items. If you need to exchange an item for the same product, contact us at kyalokennedy142@gmail.com or WhatsApp 0740481359.
          </p>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <p className="text-muted mb-4">Need help with a return?</p>
          <a 
            href="https://wa.me/254740481359" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-500 transition"
          >
            <span>Chat on WhatsApp</span>
            <span className="text-sm">0740481359</span>
          </a>
        </div>
      </div>
    </div>
  );
}