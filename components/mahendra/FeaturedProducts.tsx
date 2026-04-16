'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  isNew: boolean;
  isSale: boolean;
  discount?: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Classic Diamond Solitaire',
    category: 'rings',
    price: 125000,
    image: 'https://cdn.orra.co.in/media/catalog/product/cache/10238651d5f95594b9023f998383bb67/o/s/osn23a11_2_1.jpg',
    rating: 5,
    reviews: 24,
    isNew: true,
    isSale: false,
  },
  {
    id: 2,
    name: 'Gold Pendant Necklace',
    category: 'necklaces',
    price: 45000,
    image: 'https://cdn.orra.co.in/media/catalog/product/cache/10238651d5f95594b9023f998383bb67/o/p/ops18034_1_3geucp1wfuzqtljd.jpg',
    rating: 4.5,
    reviews: 18,
    isNew: false,
    isSale: true,
    discount: 20,
  },
  {
    id: 3,
    name: 'Diamond Stud Earrings',
    category: 'earrings',
    price: 65000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmxgMsi9OMml2aVSrmMOMe4vOeeGPl1XiiFw&s',
    rating: 5,
    reviews: 32,
    isNew: false,
    isSale: false,
  },
  {
    id: 4,
    name: 'Emerald Bracelet',
    category: 'bracelets',
    price: 95000,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSHX8-q_alOHn_oof_g52z4pJcigWao78dqOSiTTUSki7VmYLuptyT2j-rmVU7wgAElJhLtolJWuiXAorUoxhC1uiZg4UXR',
    rating: 4,
    reviews: 12,
    isNew: true,
    isSale: false,
  },
  {
    id: 5,
    name: 'Pearl Bangle Set',
    category: 'bangles',
    price: 35000,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQgmtYhdJxBiks4-ODWiPwETevIChBbhRnstkSKtC9W_dxlhVN9rPKAcYGm6eEvOgX9bOc48a3YVWU0sEYONWLdhFN-gZ_sgiMANrl1uCWwEvUm8h9umbq-vpE',
    rating: 4.5,
    reviews: 21,
    isNew: false,
    isSale: false,
  },
  {
    id: 6,
    name: 'Sapphire Ring',
    category: 'rings',
    price: 155000,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS-3im2uep5XFac_APks6KMp200oEkLiWool494ekRG7wv2kPWS0GVtTlnEcfQpyLvJk17HtsHcAsMQGmM8qE90iCC8q12oH9TaVYsTk-k6hJB2Roo9eZdI8A',
    rating: 5,
    reviews: 28,
    isNew: false,
    isSale: true,
    discount: 15,
  },
];

const categories = ['All', 'Necklaces', 'Rings', 'Bangles', 'Earrings', 'Bracelets'];

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [wishlist, setWishlist] = useState<number[]>([]);

  const filteredProducts = products.filter((p) =>
    activeCategory === 'all' ? true : p.category === activeCategory.toLowerCase()
  );

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-16 lg:py-24 px-4 lg:px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-charcoal mb-4 tracking-wider">
            Featured Products
          </h2>
          <p className="text-gray-600 font-dm-sans text-sm lg:text-base tracking-wide mb-8">
            Handpicked Pieces for Every Occasion
          </p>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className={`px-6 py-2 text-xs font-dm-sans font-semibold tracking-widest transition-all ${
                  activeCategory === category.toLowerCase()
                    ? 'bg-gold text-white'
                    : 'bg-white text-charcoal border border-light-gray hover:border-gold'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              {/* Image */}
              <div className="relative h-80 lg:h-96 bg-light-gray overflow-hidden group">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.isNew && (
                    <span className="bg-gold text-white text-xs px-3 py-1 rounded-full font-dm-sans font-semibold">
                      NEW
                    </span>
                  )}
                  {product.isSale && (
                    <span className="bg-rose-gold text-white text-xs px-3 py-1 rounded-full font-dm-sans font-semibold">
                      SALE {product.discount}%
                    </span>
                  )}
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow hover:shadow-lg transition-shadow"
                >
                  <Heart
                    size={18}
                    className={`${
                      wishlist.includes(product.id)
                        ? 'fill-gold text-gold'
                        : 'text-charcoal'
                    } transition-colors`}
                  />
                </button>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <button className="bg-gold text-white px-6 py-2 rounded-full text-sm font-dm-sans font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-opacity">
                    <ShoppingBag size={16} /> Add to Cart
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-cormorant text-lg font-bold text-charcoal mb-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'fill-gold text-gold'
                            : 'text-light-gray'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 font-dm-sans ml-1">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-cormorant text-xl font-bold text-charcoal">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.isSale && (
                      <span className="text-xs text-gray-400 line-through ml-2">
                        ₹{Math.round(product.price / (1 - (product.discount || 0) / 100)).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
