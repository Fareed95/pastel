export default function MarqueeBanner() {
  const items = [
    'Certified Diamonds',
    'Hallmarked Gold',
    'Lifetime Warranty',
    'Expert Craftsmanship',
    'Ethical Sourcing',
  ];

  return (
    <div className="bg-charcoal text-white py-6 overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .marquee-content {
          animation: marquee 28s linear infinite;
        }
        
        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-container overflow-hidden">
        <div className="marquee-content flex gap-8 whitespace-nowrap">
          {/* First set */}
          {items.map((item, idx) => (
            <div key={`first-${idx}`} className="flex items-center gap-8">
              <span className="text-sm font-dm-sans font-semibold tracking-widest uppercase">
                {item}
              </span>
              <span className="text-gold text-2xl">•</span>
            </div>
          ))}
          
          {/* Second set (duplicate for seamless loop) */}
          {items.map((item, idx) => (
            <div key={`second-${idx}`} className="flex items-center gap-8">
              <span className="text-sm font-dm-sans font-semibold tracking-widest uppercase">
                {item}
              </span>
              <span className="text-gold text-2xl">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
