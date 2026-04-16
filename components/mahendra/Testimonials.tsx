'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  date: string;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Nair',
    location: 'Chembur Mumbai',
    date: 'March 2025',
    text: 'The bridal set I purchased was absolutely stunning. The craftsmanship is beyond compare and the staff was incredibly patient throughout. Highly recommended.',
  },
  {
    id: 2,
    name: 'Kavita Mehta',
    location: 'Ghatkopar Mumbai',
    date: 'February 2025',
    text: 'I have been buying gold from Pastel Pearls for over ten years. The quality is consistent and the prices are always fair. A truly trustworthy jeweller.',
  },
  {
    id: 3,
    name: 'Sunita Sharma',
    location: 'Govandi Mumbai',
    date: 'January 2025',
    text: 'Got my daughter\'s wedding jewellery done here. The custom design team understood exactly what we wanted. Beautiful work and delivered on time.',
  },
];

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-32 px-5 lg:px-12" style={{ backgroundColor: '#FAF6EF' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-cormorant text-5xl text-charcoal mb-6 tracking-wider font-normal">
            What Our Customers Say
          </h2>
          <div className="h-1 w-16 bg-gold mx-auto" />
        </div>

        {/* Desktop View - 3 Cards */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-8 border-2"
              style={{ borderColor: '#E8E0D0' }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-gold text-gold"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="font-cormorant text-lg text-charcoal leading-relaxed mb-6 italic font-normal">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t" style={{ borderColor: '#E8E0D0' }}>
                <div className="pt-4">
                  <h4 className="font-dm-sans text-sm font-semibold text-charcoal mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-500 font-dm-sans text-xs">
                    {testimonial.location} — {testimonial.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View - Single Card with Controls */}
        <div className="lg:hidden">
          <div className="bg-white rounded-3xl p-8 border-2 mb-6" style={{ borderColor: '#E8E0D0' }}>
            {/* Rating */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="fill-gold text-gold"
                />
              ))}
            </div>

            {/* Text */}
            <p className="font-cormorant text-base text-charcoal leading-relaxed mb-6 italic font-normal">
              "{testimonials[activeSlide].text}"
            </p>

            {/* Author */}
            <div className="border-t" style={{ borderColor: '#E8E0D0' }}>
              <div className="pt-4">
                <h4 className="font-dm-sans text-sm font-semibold text-charcoal mb-1">
                  {testimonials[activeSlide].name}
                </h4>
                <p className="text-gray-500 font-dm-sans text-xs">
                  {testimonials[activeSlide].location} — {testimonials[activeSlide].date}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevSlide}
              className="bg-gold text-white p-2 rounded-full hover:bg-opacity-90 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dot Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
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
