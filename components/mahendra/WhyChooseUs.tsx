'use client';

import { useState } from 'react';
import { ShieldCheck, Award, Pencil, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <ShieldCheck strokeWidth={1.5} className="w-10 h-10 text-gold" />,
    title: 'BIS 916 Certified',
    description: 'Every piece carries authentic government hallmark certification.',
  },
  {
    icon: <Award strokeWidth={1.5} className="w-10 h-10 text-gold" />,
    title: '30 Years of Trust',
    description: 'Proudly serving the Chembur community since 1994.',
  },
  {
    icon: <Pencil strokeWidth={1.5} className="w-10 h-10 text-gold" />,
    title: 'Custom Design Studio',
    description: 'Bring your vision to life with our master craftsmen.',
  },
  {
    icon: <RefreshCw strokeWidth={1.5} className="w-10 h-10 text-gold" />,
    title: 'Easy Exchange Policy',
    description: 'Hassle-free exchange and upgrade on all jewellery.',
  },
];

export default function WhyChooseUs() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + features.length) % features.length);
  };

  return (
    <section className="py-20 lg:py-32 px-5 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-cormorant text-5xl lg:text-5xl font-normal text-charcoal mb-6 tracking-wider">
            Why Choose Pastel Pearls
          </h2>
          <div className="h-1 w-16 bg-gold mx-auto" />
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="font-dm-sans text-sm lg:text-base font-semibold text-charcoal mb-2 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-gray-500 font-dm-sans text-xs lg:text-sm leading-relaxed max-w-xs mx-auto">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="text-center">
            {/* Icon */}
            <div className="flex justify-center mb-4">
              {features[activeSlide].icon}
            </div>

            {/* Content */}
            <h3 className="font-dm-sans text-base font-semibold text-charcoal mb-2 tracking-wide">
              {features[activeSlide].title}
            </h3>
            <p className="text-gray-500 font-dm-sans text-sm leading-relaxed max-w-xs mx-auto mb-8">
              {features[activeSlide].description}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prevSlide}
              className="bg-gold text-white p-2 rounded-full hover:bg-opacity-90 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dot Indicators */}
            <div className="flex gap-2">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`transition-all ${
                    index === activeSlide
                      ? 'bg-gold w-3 h-3 rounded-full'
                      : 'bg-light-gray w-2 h-2 rounded-full'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-gold text-white p-2 rounded-full hover:bg-opacity-90 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
