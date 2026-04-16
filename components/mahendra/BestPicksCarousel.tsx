'use client';

import Image from 'next/image';

const cards = [
  {
    title: 'Signature Mangalsutra',
    subtitle: 'Gold & black bead chain',
    description: 'A classic mangalsutra designed for everyday wear and ceremonies.',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRBW38DPXv4ir3VbBYZoa3wsfw4LVJQfGFQWZ-DF45Fx0kuuCnTh7eDu_DYPuBx9ec_MKMp8Z4fxclvAUFrnh_Mz88DFoQwDw',
  },
  {
    title: 'Gold Chain Masterpiece',
    subtitle: 'Intricate craftsmanship in gold',
    description: 'A bold statement chain with rich texture and shine.',
    image: 'https://cdn.orra.co.in/media/catalog/product/cache/10238651d5f95594b9023f998383bb67/e/p/epd26g16.jpg',
  },
  {
    title: 'Diamond Accent Pendant',
    subtitle: 'Sparkling gem detail',
    description: 'A premium pendant piece with a radiant diamond touch.',
    image: 'https://cdn.orra.co.in/media/catalog/product/cache/10238651d5f95594b9023f998383bb67/o/p/ops22049_1_ritte6nbhgunkgrf.jpg',
  },
];

export default function BestPicksCarousel() {
  return (
    <section className="pt-12 lg:pt-20 pb-5 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-6">
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-gold font-semibold mb-3">
            Our Best Picks
          </p>
          <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-charcoal">
            Curated Jewelry Selection
          </h2>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="best-picks-carousel">
          <div className="best-picks-group" aria-hidden="true">
            {cards.map((card) => (
              <div key={`${card.title}-1`} className="best-picks-card">
                <div className="best-picks-card-image">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
                <div className="best-picks-card-content">
                  <span className="best-picks-card-label">Best Seller</span>
                  <h3>{card.title}</h3>
                  <p className="best-picks-card-subtitle">{card.subtitle}</p>
                  <p className="best-picks-card-description">{card.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="best-picks-group" aria-hidden>
            {cards.map((card) => (
              <div key={`${card.title}-2`} className="best-picks-card">
                <div className="best-picks-card-image">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
                <div className="best-picks-card-content">
                  <span className="best-picks-card-label">Best Seller</span>
                  <h3>{card.title}</h3>
                  <p className="best-picks-card-subtitle">{card.subtitle}</p>
                  <p className="best-picks-card-description">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .best-picks-carousel {
          display: flex;
          gap: 20px;
          min-width: 100%;
          padding: 0 20px;
        }

        .best-picks-group {
          display: flex;
          gap: 20px;
          animation: bestPicksScroll 16s linear infinite;
          will-change: transform;
        }

        .best-picks-card {
          flex: 0 0 360px;
          min-width: 360px;
          min-height: 520px;
          border-radius: 0;
          background: #ffffff;
          color: #1f1f1f;
          box-shadow: rgba(0, 0, 0, 0.1) 5px 5px 20px 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .best-picks-card-image {
          position: relative;
          width: 100%;
          min-height: 320px;
          background: #f3f3f3;
        }

        .best-picks-card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 10px;
        }

        .best-picks-card-label {
          display: inline-block;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-size: 0.75rem;
          color: #b8860b;
        }

        .best-picks-card h3 {
          font-size: 1.9rem;
          line-height: 1.05;
          margin: 0;
          color: #111827;
        }

        .best-picks-card-subtitle {
          margin: 0;
          color: #6b7280;
          font-weight: 500;
        }

        .best-picks-card-description {
          margin-top: 1rem;
          font-size: 0.95rem;
          color: #374151;
          line-height: 1.75;
        }

        .best-picks-carousel:hover .best-picks-group {
          animation-play-state: paused;
        }

        @keyframes bestPicksScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 1024px) {
          .best-picks-card {
            flex: 0 0 320px;
            min-width: 320px;
            min-height: 480px;
          }
        }

        @media (max-width: 768px) {
          .best-picks-card {
            flex: 0 0 280px;
            min-width: 280px;
            min-height: 460px;
          }
        }

        @media (max-width: 560px) {
          .best-picks-card {
            flex: 0 0 240px;
            min-width: 240px;
            min-height: 420px;
          }

          .best-picks-card-content {
            padding: 18px;
          }

          .best-picks-card h3 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
