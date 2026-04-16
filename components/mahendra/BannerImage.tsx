import Image from 'next/image';

export default function BannerImage() {
  return (
    <section className="w-full relative overflow-hidden">
      <div className="relative h-64 sm:h-80 lg:h-[480px] w-full">
        <Image
          src="/img1.jpg"
          alt="Pastel Pearls Collection Banner"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="font-dm-sans text-xs lg:text-sm text-gold uppercase tracking-widest font-semibold mb-3">
            New Arrivals
          </p>
          <h2 className="font-cormorant text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-wider mb-4">
            Crafted with Passion
          </h2>
          <p className="font-dm-sans text-sm lg:text-base text-gray-200 max-w-md mb-8">
            Every piece tells a story. Explore our exquisite range of certified diamond jewellery.
          </p>
          <button className="bg-gold text-white font-dm-sans text-xs lg:text-sm font-semibold uppercase tracking-widest px-10 py-3.5 hover:bg-opacity-90 transition-all duration-250">
            Explore Collection
          </button>
        </div>
      </div>
    </section>
  );
}
