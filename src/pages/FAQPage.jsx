// src/pages/FAQPage.jsx
import { Link } from 'react-router-dom';
import { ArrowLeft, HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I place an order?",
      answer: "Simply browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or sign in to complete your purchase."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept PayPal, credit cards (Visa, MasterCard, American Express), and Cash on Delivery for select locations."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days. Express shipping (1-2 business days) is available for an additional fee."
    },
    {
      question: "Do you offer free shipping?",
      answer: "Yes! We offer free standard shipping on all orders over $100."
    },
    {
      question: "Can I track my order?",
      answer: "Yes! Once your order ships, you'll receive a tracking number via email to monitor your delivery."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy. Items must be unused, in original packaging, and in the same condition as received."
    },
    {
      question: "How do I return an item?",
      answer: "Contact our support team at kyalokennedy142@gmail.com or WhatsApp 0740481359 to initiate a return. We'll provide you with a return shipping label."
    },
    {
      question: "Can I cancel my order?",
      answer: "You can cancel your order within 24 hours of placing it. After that, the order may have already been processed for shipping."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship worldwide! International shipping rates and delivery times vary by location."
    },
    {
      question: "How can I contact customer support?",
      answer: "You can reach us via email at kyalokennedy142@gmail.com or WhatsApp us at 0740481359. We typically respond within 24 hours."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
            <HelpCircle size={32} className="text-gold" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
          </div>
          <p className="text-muted max-w-2xl mx-auto">
            Find answers to common questions about our products, shipping, and policies.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-surface/80 backdrop-blur-sm rounded-2xl border border-border/30 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition"
              >
                <span className="font-semibold text-white pr-8">{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-gold flex-shrink-0 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 text-muted leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted mb-4">Still have questions?</p>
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