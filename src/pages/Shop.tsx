import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../types';
import { cn } from '../lib/utils';

export const Shop = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hoodies' | 'tees' | 'accessories'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high'>('newest');

  const filteredProducts = PRODUCTS.filter(p => 
    activeCategory === 'all' ? true : p.category === activeCategory
  ).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // 'newest' is default order in mock
  });

  const categories = [
    { id: 'all', name: 'ALL PRODUCTS' },
    { id: 'hoodies', name: 'HOODIES' },
    { id: 'tees', name: 'TEES' },
    { id: 'accessories', name: 'ACCESSORIES' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <header className="mb-16">
        <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-4">SHOP ALL</h1>
        <p className="text-gray-500 max-w-xl">
          Explore our complete collection of minimal streetwear. Every piece is a limited drop, designed for the bold.
        </p>
      </header>

      {/* Filters & Sort */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0 border-b border-black/5 pb-8">
        <div className="flex flex-wrap gap-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={cn(
                "text-xs font-bold tracking-widest px-4 py-2 transition-all",
                activeCategory === cat.id 
                  ? "bg-black text-white" 
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-[10px] font-bold tracking-widest text-gray-400">SORT BY:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-xs font-bold tracking-widest outline-none bg-transparent cursor-pointer"
          >
            <option value="newest">NEWEST</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {filteredProducts.map((product, idx) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group"
          >
            <Link to={`/product/${product.id}`}>
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {product.stock < 5 && (
                  <span className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold px-2 py-1 tracking-widest">
                    LIMITED STOCK
                  </span>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm tracking-widest group-hover:opacity-50 transition-opacity">{product.name}</h3>
                  <p className="text-gray-400 text-[10px] tracking-widest mt-1 uppercase">{product.category}</p>
                </div>
                <p className="font-bold text-sm">${product.price}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-32 text-center">
          <p className="text-gray-500 tracking-widest">NO PRODUCTS FOUND IN THIS CATEGORY.</p>
        </div>
      )}
    </div>
  );
};
