import Image from 'next/image';

export default function GiftCombosBanner() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Full-width background image */}
      <div className="relative h-72 sm:h-96 lg:h-[500px] w-full">
        <Image
          src="/img3.jpg"
          alt="Pastel Pearls – Best Jewellers in Chembur"
          fill
          className="object-cover object-center"
        />

        {/* Dark gradient overlay — stronger at the bottom for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

        {/* Text content — bottom-left aligned like a luxury editorial */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-12 lg:px-20 pb-10 sm:pb-14 lg:pb-16">
          {/* Label */}
          <p className="font-dm-sans text-xs sm:text-sm text-gold uppercase tracking-[0.3em] font-semibold mb-3">
            Chembur's Finest Since 1995
          </p>

          {/* Heading */}
          <h2 className="font-cormorant text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 max-w-2xl">
            The Best Jewellers,<br className="hidden sm:block" /> Right Here in Chembur
          </h2>

          {/* Body */}
          <p className="font-dm-sans text-sm sm:text-base text-white/80 leading-relaxed max-w-xl mb-8">
            Every piece at Pastel Pearls is BIS Hallmarked — a guarantee of purity, craftsmanship,
            and trust. Visit us in Chembur and experience jewellery that's made to last a lifetime.
          </p>

          {/* CTA */}
          <a
            href="#"
            className="group inline-flex items-center gap-3 font-dm-sans text-sm font-semibold text-white uppercase tracking-widest border-b-2 border-gold pb-1 w-fit hover:text-gold transition-colors duration-300"
          >
            Visit Our Store
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
