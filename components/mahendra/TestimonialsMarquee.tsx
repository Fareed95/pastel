'use client';

import React from 'react';
import { Star } from 'lucide-react';

type TestimonialCard = {
  image: string;
  name: string;
  location: string;
  date: string;
  text: string;
};

const DEFAULT_DATA: TestimonialCard[] = [
  {
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=60',
    name: 'Priya Nair',
    location: 'Chembur Mumbai',
    date: 'March 2025',
    text: 'The bridal set I purchased was absolutely stunning. The craftsmanship is beyond compare and the staff was incredibly patient.',
  },
  {
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=60',
    name: 'Kavita Mehta',
    location: 'Ghatkopar Mumbai',
    date: 'February 2025',
    text: 'I have been buying gold from Pastel Pearls for over ten years. The quality is consistent and the prices are always fair.',
  },
  {
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=60',
    name: 'Sunita Sharma',
    location: 'Govandi Mumbai',
    date: 'January 2025',
    text: 'Got my daughter\'s wedding jewellery done here. The custom design team understood exactly what we wanted. Beautiful work!',
  },
];

const Card = ({ card }: { card: TestimonialCard }) => (
  <div className="p-6 rounded-3xl mx-4 shadow hover:shadow-lg transition-all duration-200 w-80 shrink-0 bg-white border-2" style={{ borderColor: '#E8E0D0' }}>
    {/* Rating */}
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className="fill-gold text-gold"
        />
      ))}
    </div>

    {/* Quote */}
    <p className="font-cormorant text-lg text-charcoal leading-relaxed mb-4 italic font-normal">
      "{card.text}"
    </p>

    {/* Author */}
    <div className="flex gap-3 items-center pt-4 border-t" style={{ borderColor: '#E8E0D0' }}>
      <img className="w-12 h-12 rounded-full object-cover" src={card.image} alt={card.name} />
      <div>
        <p className="font-dm-sans text-sm font-semibold text-charcoal">{card.name}</p>
        <span className="text-xs text-gray-500 font-dm-sans">{card.location} — {card.date}</span>
      </div>
    </div>
  </div>
);

function MarqueeRow({
  data,
  reverse = false,
  speed = 30,
}: {
  data: TestimonialCard[];
  reverse?: boolean;
  speed?: number;
}) {
  const doubled = React.useMemo(() => [...data, ...data, ...data, ...data], [data]);
  return (
    <div className="relative w-full overflow-hidden isolation-isolate">
      <div
        className={`flex transform-gpu min-w-[200%] ${
          reverse ? 'pt-5 pb-10' : 'pt-10 pb-5'
        }`}
        style={{
          animation: `marqueeScroll ${speed}s linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {doubled.map((c, i) => (
          <Card key={i} card={c} />
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsMarquee({
  row1 = DEFAULT_DATA,
  row2 = DEFAULT_DATA,
}: {
  row1?: TestimonialCard[];
  row2?: TestimonialCard[];
}) {
  return (
    <>
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-25%); }
        }
      `}</style>

      <section className="py-20 lg:py-32" style={{ backgroundColor: '#FAF6EF' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-cormorant text-5xl text-charcoal mb-6 tracking-wider font-normal">
              What Our Customers Say
            </h2>
            <div className="h-1 w-16 bg-gold mx-auto" />
          </div>
        </div>

        {/* Marquee Rows */}
        <div className="flex flex-col gap-6">
          <MarqueeRow data={row1} reverse={false} speed={30} />
          <MarqueeRow data={row2} reverse={true} speed={30} />
        </div>
      </section>
    </>
  );
}
