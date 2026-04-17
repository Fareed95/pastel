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
    <div className="relative h-screen w-full overflow-hidden">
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
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 lg:items-end lg:pr-12 lg:pb-16 px-4">
            <div className="text-center lg:text-right max-w-lg">
              <h2 className="font-cormorant text-4xl lg:text-6xl font-bold text-white mb-2 tracking-wider">
                {slide.title}
              </h2>
              <p className="text-gray-200 text-sm lg:text-base mb-6 font-dm-sans tracking-wide">
                {slide.subtitle}
              </p>

              {/* CTA Buttons */}
              <div className="flex gap-4 justify-center lg:justify-end">
                <button className="bg-gold text-white px-8 py-3 font-dm-sans font-semibold hover:bg-opacity-90 transition-opacity">
                  {slide.cta1}
                </button>
                <button className="border-2 border-white text-white px-8 py-3 font-dm-sans font-semibold hover:bg-white/10 transition-colors">
                  {slide.cta2}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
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
