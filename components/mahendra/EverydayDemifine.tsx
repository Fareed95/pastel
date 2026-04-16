'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  label: string;
  image: string;
  bgColor: string;
}

const categories: Category[] = [
  {
    id: 'earrings',
    name: 'EARRINGS',
    label: 'Earrings',
    image: 'https://www.sasitrends.com/cdn/shop/files/1775F-elegant-temple-matte-gold-plated-earrings-with-pearl-festive-wear-sasitrends.jpg?v=1740644092',
    bgColor: '#6B8E5F',
  },
  {
    id: 'necklaces',
    name: 'NECKLACES',
    label: 'Necklaces',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3SKJL7M4zdPP1j2rwoK7OHOkuRl6Ug0bccQ&s',
    bgColor: '#6B8E5F',
  },
  {
    id: 'bracelets',
    name: 'BRACELETS',
    label: 'Bracelets',
    image: 'https://india.zendiamond.com/cdn/shop/files/M24001BF_3d4e8b4c-b4e3-4524-b55c-000957011d52.webp?v=1771574485&width=1000',
    bgColor: '#6B8E5F',
  },
  {
    id: 'mangalsutras',
    name: 'MANGALSUTRAS',
    label: 'Mangalsutras',
    image: 'https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw8f64a11b/images/hi-res/513018YZCAB00_1.jpg?sw=640&sh=640',
    bgColor: '#6B8E5F',
  },
  {
    id: 'mens',
    name: 'MENS',
    label: 'Mens Jewellery',
    image: 'https://i.etsystatic.com/53342124/r/il/d636ce/6095302982/il_570xN.6095302982_7xu3.jpg',
    bgColor: '#6B8E5F',
  },
  {
    id: 'rings',
    name: 'RINGS',
    label: 'Rings',
    image: 'https://www.viranijewelers.com/cdn/shop/files/Virani07-28-2024_1_dbd03292-f55a-4d24-b594-b8c6d4e3dc6d.webp?v=1750748445&width=400',
    bgColor: '#6B8E5F',
  },
];

// DELETED: filterOptions array

export default function EverydayDemifine() {
  // DELETED: activeFilter state
  const [carouselPosition, setCarouselPosition] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselPosition((prev) => (prev + 1) % categories.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCarouselPosition((prev) => (prev + 1) % categories.length);
  };

  const handlePrev = () => {
    setCarouselPosition((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <section className="py-20 lg:py-32 px-5 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-cormorant text-5xl text-charcoal mb-8 tracking-wider font-normal">
            Everyday Demifine Jewellery
          </h2>
        </div>

        {/* Desktop Grid - 6 Categories */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-16">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer h-96 relative overflow-hidden rounded-lg"
              style={{ backgroundColor: category.bgColor }}
            >
              <Image
                src={category.image}
                alt={category.label}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent py-6 px-4">
                <p className="text-white font-cormorant text-2xl font-normal tracking-wider">
                  {category.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Mobile Carousel */}
        <div className="lg:hidden mb-12">
          <div
            className="overflow-hidden rounded-lg"
            ref={carouselRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${carouselPosition * 100}%)`,
              }}
            >
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="w-full flex-shrink-0 h-96 relative overflow-hidden"
                  style={{ backgroundColor: category.bgColor }}
                >
                  <Image
                    src={category.image}
                    alt={category.label}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent py-6 px-4">
                    <p className="text-white font-cormorant text-xl font-normal tracking-wider">
                      {category.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrev}
              className="bg-gold text-white p-2 rounded-full hover:bg-opacity-90 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {categories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCarouselPosition(index)}
                  className={`transition-all ${
                    index === carouselPosition
                      ? 'bg-gold w-3 h-3 rounded-full'
                      : 'bg-light-gray w-2 h-2 rounded-full'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="bg-gold text-white p-2 rounded-full hover:bg-opacity-90 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* DELETED: Filter Buttons section */}
      </div>
    </section>
  );
}