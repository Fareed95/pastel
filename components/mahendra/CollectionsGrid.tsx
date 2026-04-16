'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface Collection {
  id: number;
  name: string;
  image: string;
  count: number;
  objectPosition?: string;
}

const collections: Collection[] = [
  {
    id: 1,
    name: 'Bridal Collection',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQGEgAOEfOdzaTt6EDSTdx04xSK0YapiB4ilCj0pKdue0bUulxehBtKsrp13zCTuniWWrJWZkX96BANt6dCtzrBZy8_SbQLnvPadjv2wnzioX8FwjeIKePGrg',
    count: 48,
    objectPosition: 'left top',
  },
  {
    id: 2,
    name: 'Diamond Necklaces',
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQsJKaWomjMfcAascXVHb4G0QlSUz-Kiv-ERHJb6JXP-3NdGxVLyw3bRsVKXHNJihEZBXDUJAiZhulyOgfVnDMijU7oRjhB2pvqssdODEEOHAjOE_FOXnYi',
    count: 32,
  },
  {
    id: 3,
    name: 'Gold Rings',
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQOE_WYvHr9Gz7mCIqzXq9CixUSsQk-qBh4-pCyPQak_a9i8LogcP9xvsm0x4ygDUToiUtcdsekKnt7qwTF3NvhEs-LcWzN',
    count: 56,
  },
  {
    id: 4,
    name: 'Gemstone Bangles',
    image: 'https://mrjewels.in/cdn/shop/files/B3C4D66F-5697-46C7-BD2C-866447989B5C.jpg?format=webp&v=1753516071&width=720',
    count: 24,
  },
];

export default function CollectionsGrid() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % collections.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + collections.length) % collections.length);
  };

  return (
    <section className="py-16 lg:py-24 px-4 lg:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-charcoal mb-4 tracking-wider">
            Our Collections
          </h2>
          <p className="text-gray-600 font-dm-sans text-sm lg:text-base tracking-wide">
            Explore Our Curated Selection of Fine Jewelry
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-4 gap-6">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-96 bg-light-gray rounded-lg overflow-hidden mb-4">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ objectPosition: collection.objectPosition ?? 'center' }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-gold text-white px-6 py-2 rounded-full text-sm font-dm-sans font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-opacity">
                    Explore <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="font-cormorant text-lg lg:text-xl font-bold text-charcoal mb-1">
                  {collection.name}
                </h3>
                <p className="text-gray-500 text-xs font-dm-sans tracking-widest">
                  {collection.count} ITEMS
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Mobile Carousel */}
        <div className="lg:hidden">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${activeSlide * 100}%)`,
              }}
            >
              {collections.map((collection) => (
                <div
                  key={collection.id}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="group cursor-pointer">
                    {/* Image Container */}
                    <div className="relative h-96 bg-light-gray rounded-lg overflow-hidden mb-4">
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        className="object-cover"
                        style={{ objectPosition: collection.objectPosition ?? 'center' }}
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <button className="bg-gold text-white px-6 py-2 rounded-full text-sm font-dm-sans font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-opacity">
                          Explore <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-cormorant text-xl font-bold text-charcoal mb-1">
                        {collection.name}
                      </h3>
                      <p className="text-gray-500 text-xs font-dm-sans tracking-widest">
                        {collection.count} ITEMS
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
              {collections.map((_, index) => (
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
