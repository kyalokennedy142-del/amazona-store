// src/pages/ContactPage.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Dark Gradient Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950" />
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-gold mb-8 transition group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto">
            Have a question or need help? We're here for you. Reach out and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-8 border border-border/30">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Send size={20} className="text-gold" />
              Send us a Message
            </h2>

            {status === 'success' && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-start gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="text-green-300 font-medium">Message sent successfully!</p>
                  <p className="text-green-400/80 text-sm">We'll get back to you within 24 hours.</p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl">
                <p className="text-red-300">Failed to send message. Please try again.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-border/50 rounded-xl text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-border/50 rounded-xl text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-muted mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-border/50 rounded-xl text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-border/50 rounded-xl text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-gradient-to-r from-gold to-orange-400 text-obsidian font-semibold rounded-xl hover:from-gold-light hover:to-yellow-300 transition-all duration-200 shadow-lg shadow-gold/20 hover:shadow-gold/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Quick Contact Cards */}
            <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30 space-y-6">
              {/* WhatsApp */}
              <a 
                href="https://wa.me/254740481359" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition group"
              >
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                  <MessageCircle size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">WhatsApp Us</h3>
                  <p className="text-green-300 font-medium text-lg">0740481359</p>
                  <p className="text-muted text-sm mt-1">Fastest response time</p>
                </div>
              </a>

              {/* Email */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-border/30">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Email Us</h3>
                  <p className="text-gold font-medium">kyalokennedy142@gmail.com</p>
                  <p className="text-muted text-sm mt-1">We respond within 24 hours</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-border/30">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Call Us</h3>
                  <p className="text-gold font-medium">+254 740 481 359</p>
                  <p className="text-muted text-sm mt-1">Mon-Fri, 9am-6pm EAT</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-border/30">
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Visit Us</h3>
                  <p className="text-muted">Nairobi, Kenya</p>
                  <p className="text-muted text-sm mt-1">By appointment only</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={20} className="text-gold" />
                <h3 className="text-lg font-bold text-white">Business Hours</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted">Monday - Friday</span>
                  <span className="text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted">Saturday</span>
                  <span className="text-white">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted">Sunday</span>
                  <span className="text-muted">Closed</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
              <h3 className="text-lg font-bold text-white mb-4">Quick Help</h3>
              <div className="space-y-2">
                <Link to="/faq" className="block px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-muted hover:text-gold transition">
                  Frequently Asked Questions →
                </Link>
                <Link to="/shipping" className="block px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-muted hover:text-gold transition">
                  Shipping Information →
                </Link>
                <Link to="/returns" className="block px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-muted hover:text-gold transition">
                  Returns & Refunds →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}