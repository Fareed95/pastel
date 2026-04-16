'use client';

export default function OfferBanner() {
  return (
    <section className="w-full mt-12 lg:mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 h-auto lg:h-96">
        {/* Left: Image */}
        <div 
          className="relative h-48 sm:h-64 lg:h-96 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://static.vecteezy.com/system/resources/thumbnails/071/710/319/small/close-up-of-a-dazzling-necklace-with-a-large-vibrant-orange-gemstone-set-in-intricate-metalwork-resting-on-a-textured-brown-surface-photo.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Right: Text Content */}
        <div 
          className="flex flex-col items-center justify-center px-6 lg:px-16 py-10 lg:py-0"
          style={{ backgroundColor: '#FAF6EF' }}
        >
          <div className="text-center max-w-sm">
            {/* Label */}
            <p className="font-dm-sans text-xs lg:text-sm text-gold uppercase tracking-wider font-semibold mb-4">
              Festive Special
            </p>

            {/* Headline */}
            <h2 className="font-cormorant text-5xl lg:text-7xl text-charcoal font-normal leading-tight mb-4">
              Flat 20% Off
            </h2>

            {/* Subtext */}
            <p className="font-dm-sans text-sm lg:text-base text-gray-600 mb-8 leading-relaxed">
              On all gold jewellery purchases above Rs. 50,000. Valid till 30th April 2025.
            </p>

            {/* CTA Button */}
            <button 
              className="border-2 border-gold bg-transparent text-gold font-dm-sans text-xs lg:text-sm font-semibold uppercase tracking-widest px-9 py-3.5 hover:bg-gold hover:text-charcoal transition-all duration-250 cursor-pointer"
              style={{ letterSpacing: '0.05em' }}
              onClick={() => {
                window.location.href = '#featured-products';
              }}
            >
              Shop the Offer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
