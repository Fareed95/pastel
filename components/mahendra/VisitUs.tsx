'use client';

import { Phone, MessageCircle } from 'lucide-react';

export default function VisitUs() {
  return (
    <section className="py-20 lg:py-32 px-5 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="font-cormorant text-5xl text-charcoal mb-6 tracking-wider font-normal">
            Visit Our Store
          </h2>
          <div className="h-1 w-16 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left - Content */}
          <div>
            {/* Store Name */}
            <h3 className="font-cormorant text-4xl text-charcoal mb-8 font-normal">
              Pastel Pearls
            </h3>

            {/* Address */}
            <p className="text-gray-600 font-dm-sans text-sm leading-relaxed mb-6">
              Shop No. 12, Ground Floor, Chembur Station Road, Chembur East, Mumbai — 400071, Maharashtra, India.
            </p>

            {/* Phone */}
            <div className="flex items-center gap-3 mb-6">
              <Phone size={16} className="text-gold flex-shrink-0" />
              <p className="text-charcoal font-dm-sans text-sm">+91 98XXX XXXXX</p>
            </div>

            {/* WhatsApp Button */}
            <button 
              className="flex items-center gap-2 px-7 py-3 rounded text-white font-dm-sans text-xs font-semibold mb-8 hover:opacity-90 transition-opacity cursor-pointer"
              style={{ backgroundColor: '#25D366' }}
              onClick={() => {
                window.open('https://wa.me/919876543210', '_blank');
              }}
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </button>

            {/* Store Hours */}
            <div className="font-dm-sans text-xs text-gray-700">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold mb-2">Monday to Saturday</p>
                  <p>10:00 AM to 9:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Sunday</p>
                  <p>11:00 AM to 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Map */}
          <div className="rounded-lg h-96 overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.5449169381047!2d72.89768!3d19.032456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8f4f8f8f8f1%3A0x1f1f1f1f1f1f1f1f!2sChembur%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
