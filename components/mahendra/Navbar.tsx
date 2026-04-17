'use client';

import { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import Image from 'next/image';

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen]);

  const categories = ['COLLECTIONS', 'RINGS', 'NECKLACES', 'BANGLES', 'ABOUT'];
  const instaHandle = 'ksanjewellers';

  return (
    <>
      {/* Row 1: Utility Bar */}
      <div className="hidden lg:block bg-charcoal text-white px-6 py-2 text-xs tracking-wider">
        <div className="w-full flex justify-between items-center">
          <span>100+ Years of Jewelry Excellence Since 1923</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">VISIT US</a>
            <a href="#" className="hover:text-gold transition-colors">CUSTOM DESIGNS</a>
            <a href="#" className="hover:text-gold transition-colors">CONTACT</a>
          </div>
        </div>
      </div>

      {/* Row 2: Logo & Search (scrolls away) */}
      <div className="bg-white border-b border-light-gray">
        <div className="w-full px-4 lg:px-8 py-0 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="lg:hidden text-charcoal"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white p-2 flex items-center justify-center shadow-sm">
              <Image
                src="/khushaal-logo.png"
                alt="Khushaal Shah Amar Nath Jewellers"
                width={120}
                height={120}
                className="object-contain w-full h-full"
                priority
              />
            </div>
          </div>

          {/* Search Bar (Desktop Only) */}
          <div className="hidden lg:flex flex-1 mx-6 items-center border border-light-gray rounded-full px-4 py-2">
            <Search size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search jewelry..."
              className="flex-1 text-sm outline-none bg-transparent"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="hidden lg:block text-charcoal hover:text-gold transition-colors">
              <User size={20} />
            </button>
            <button className="text-charcoal hover:text-gold transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Navigation Links (sticky) */}
      <div className="hidden lg:block sticky top-0 z-40 bg-white border-b border-light-gray shadow-sm">
        <div className="w-full px-8 flex items-center gap-12">
          {categories.map((category) => (
            <a
              key={category}
              href="#"
              className="text-xs font-dm-sans font-semibold text-charcoal py-3 border-b-2 border-transparent hover:border-gold transition-all tracking-widest"
            >
              {category}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer */}
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-lg flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-light-gray">
              <h2 className="font-cormorant text-xl font-bold text-charcoal">MENU</h2>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="text-charcoal"
              >
                <X size={24} />
              </button>
            </div>

            {/* Categories */}
     

            {/* Footer */}
            <div className="border-t border-light-gray p-4 space-y-2">
              <a href="#" className="block text-sm text-charcoal hover:text-gold">CONTACT US</a>
              <a href="#" className="block text-sm text-charcoal hover:text-gold">TRACK ORDER</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
