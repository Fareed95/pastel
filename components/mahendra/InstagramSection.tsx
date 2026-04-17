import Image from 'next/image';
import { Instagram } from 'lucide-react';

export default function InstagramSection() {
  return (
    <section className="py-16 lg:py-24 px-4 lg:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Image */}
          <a
            href="https://www.instagram.com/ksanjewellers/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-1/2 relative aspect-square rounded-lg overflow-hidden group"
          >
            <Image
              src="/khushaal-instagram.jpg"
              alt="Khushaal Shah Amar Nath Jewellers Instagram"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Instagram size={48} className="text-white" />
            </div>
          </a>

          {/* Text */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <p className="font-dm-sans text-xs text-gold uppercase tracking-[0.3em] font-semibold mb-4">
              Follow Our Journey
            </p>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-normal text-charcoal mb-6 tracking-wider">
              See Our Creations
            </h2>
            <p className="font-dm-sans text-gray-500 text-sm lg:text-base leading-relaxed mb-8">
              Explore our latest collections, heritage pieces, and custom designs on Instagram. See the artistry behind 100+ years of jewelry excellence.
            </p>
            <a
              href="https://www.instagram.com/ksanjewellers/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-charcoal text-white font-dm-sans font-semibold px-8 py-3 rounded-full hover:bg-gold transition-colors duration-300"
            >
              <Instagram size={18} />
              @ksanjewellers
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
