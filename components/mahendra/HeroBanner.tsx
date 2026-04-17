'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  cta1: string;
  cta2: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: 'https://i.pinimg.com/736x/33/11/7f/33117f48e9b48defc084490b00381c75.jpg',
    title: 'Heritage Jewelry',
    subtitle: '100+ Years of Craftsmanship Excellence',
    cta1: 'Explore Collections',
    cta2: 'Visit Us',
  },
  {
    id: 2,
    image: 'https://i.pinimg.com/736x/6f/cb/f6/6fcbf69655a712000a1421c5f4f1779d.jpg',
    title: 'Bespoke Designs',
    subtitle: 'Custom Creations for Your Special Moments',
    cta1: 'Design Your Own',
    cta2: 'Gallery',
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-charcoal">
      {/* Mobile: auto aspect ratio, Desktop: full screen */}
      <div className="relative w-full min-h-screen md:h-screen">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center md:justify-end pb-8 md:pb-12 lg:pb-16 md:items-end md:pr-8 lg:pr-12 px-4 sm:px-6">
              <div className="text-center md:text-right max-w-sm md:max-w-lg">
                <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3 tracking-wider leading-tight">
                  {slide.title}
                </h2>
                <p className="text-gray-200 text-xs sm:text-sm md:text-base mb-4 sm:mb-6 font-dm-sans tracking-wide">
                  {slide.subtitle}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-end">
                  <button className="bg-gold text-white px-6 sm:px-8 py-2.5 sm:py-3 font-dm-sans font-semibold text-sm sm:text-base hover:bg-opacity-90 transition-opacity whitespace-nowrap">
                    {slide.cta1}
                  </button>
                  <button className="border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 font-dm-sans font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors whitespace-nowrap">
                    {slide.cta2}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all ${
              index === currentSlide
                ? 'bg-gold w-8 h-2 rounded-full'
                : 'bg-white/50 w-2 h-2 rounded-full hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
