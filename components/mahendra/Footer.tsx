import { Heart } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="mb-4">
              <Image
                src="/khushaal-logo.png"
                alt="Khushaal Shah Amar Nath Jewellers"
                width={180}
                height={180}
                className="object-contain"
              />
            </div>
            <p className="text-gray-300 font-dm-sans text-sm leading-relaxed">
              A family-owned legacy since 1923, offering exquisite jewelry crafted with precision and trust. Located in Jain Bazaar, Gandhi Nagar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-dm-sans font-semibold mb-4 text-sm tracking-widest">
              SHOP
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Necklaces
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Rings
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Bangles
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-dm-sans font-semibold mb-4 text-sm tracking-widest">
              CUSTOMER SERVICE
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Track Order
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Returns & Exchanges
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-dm-sans font-semibold mb-4 text-sm tracking-widest">
              LEGAL
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-dm-sans text-sm hover:text-gold transition-colors">
                  Warranty Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-gray-400 font-dm-sans text-xs text-center lg:text-left">
              © 2024 Khushaal Shah Amar Nath Jewellers. All rights reserved.
            </p>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-gray-400 font-dm-sans text-xs">
              Made with
              <Heart size={14} className="fill-gold text-gold" />
              in Jain Bazaar, Gandhi Nagar
            </div>

            {/* Social Links */}
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
