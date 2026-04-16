'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const popupSeen = sessionStorage.getItem('popupSeen');
    if (!popupSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('popupSeen', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        className="relative bg-white rounded-lg overflow-hidden max-w-sm w-full mx-4 animate-in fade-in zoom-in duration-300"
        style={{
          animation: 'fadeInScale 0.3s ease-out'
        }}
      >
        {/* Image */}
        <div className="relative w-full h-48">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=440&q=80"
            alt="Exclusive Offer"
            fill
            className="object-cover"
            priority
          />
          {/* Close Button — overlaid on image */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 bg-black/40 hover:bg-black/60 text-white rounded-full p-1 transition-colors cursor-pointer"
            aria-label="Close popup"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Content */}
        <div className="text-center p-6">
          <h3 className="font-cormorant text-2xl font-bold text-charcoal mb-2">
            Welcome to Pastel Pearls
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Get 15% off your first order with code <span className="font-bold text-gold">WELCOME15</span>
          </p>

          {/* Email Input */}
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-light-gray rounded-md mb-4 text-sm focus:outline-none focus:border-gold transition-colors"
          />

          {/* CTA Button */}
          <button className="w-full bg-gold text-white font-dm-sans font-semibold py-2 rounded-md hover:bg-opacity-90 transition-opacity">
            Claim Offer
          </button>
        </div>
      </div>
    </div>
  );
}
