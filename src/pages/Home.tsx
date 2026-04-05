import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Instagram, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { PRODUCTS } from '../types';
import { cn } from '../lib/utils';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-black">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-60 scale-105"
            alt="Hero Model"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl text-white font-display font-extrabold tracking-tighter mb-6">
              OWN THE <span className="text-outline-white">DARK</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium tracking-wide">
              Minimal black streetwear for confident individuals. Designed for those who speak through silence.
            </p>
            <Link 
              to="/shop" 
              className="inline-flex items-center bg-white text-black px-10 py-4 text-sm font-bold tracking-widest hover:bg-gray-200 transition-all group"
            >
              SHOP NOW
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 space-y-4 md:space-y-0">
          <div>
            <h2 className="text-4xl font-display font-extrabold tracking-tighter">NEW DROPS</h2>
            <p className="text-gray-500 mt-2">The latest from our studio.</p>
          </div>
          <Link to="/shop" className="text-sm font-bold tracking-widest border-b-2 border-black pb-1 hover:opacity-50 transition-opacity">
            VIEW ALL
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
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
                <h3 className="font-bold text-sm tracking-widest">{product.name}</h3>
                <p className="text-gray-500 text-sm mt-1">${product.price}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Identity / Statement */}
      <section className="bg-black text-white py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tighter mb-8 leading-tight">
              "WE DON'T FOLLOW TRENDS. WE CREATE THE VOID THEY FALL INTO."
            </h2>
            <div className="w-20 h-1 bg-white mx-auto mb-8" />
            <p className="text-gray-400 text-lg leading-relaxed">
              BLSCK is more than a brand. It's a statement of intent. We believe in the power of minimalism. 
              In a world of noise, we choose the silence of black. Every piece is crafted with precision, 
              designed for those who are confident enough to be simple.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/collections/hoodies" className="relative group overflow-hidden h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Hoodies"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-4xl font-display font-extrabold tracking-tighter mb-4">HOODIES</h3>
              <span className="text-sm font-bold tracking-widest border-b border-white pb-1">EXPLORE</span>
            </div>
          </Link>
          <div className="grid grid-rows-2 gap-8">
            <Link to="/collections/tees" className="relative group overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Tees"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-3xl font-display font-extrabold tracking-tighter mb-4">TEES</h3>
                <span className="text-sm font-bold tracking-widest border-b border-white pb-1">EXPLORE</span>
              </div>
            </Link>
            <Link to="/collections/accessories" className="relative group overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1576871337622-98d48d43c95c?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Accessories"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-3xl font-display font-extrabold tracking-tighter mb-4">ACCESSORIES</h3>
                <span className="text-sm font-bold tracking-widest border-b border-white pb-1">EXPLORE</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <ShieldCheck className="w-10 h-10 mx-auto mb-6" />
            <h4 className="font-bold tracking-widest text-sm mb-2">SECURE CHECKOUT</h4>
            <p className="text-gray-500 text-sm">Your data is protected with industry-standard encryption.</p>
          </div>
          <div className="text-center">
            <Truck className="w-10 h-10 mx-auto mb-6" />
            <h4 className="font-bold tracking-widest text-sm mb-2">FAST SHIPPING</h4>
            <p className="text-gray-500 text-sm">Global shipping within 3-5 business days.</p>
          </div>
          <div className="text-center">
            <RefreshCcw className="w-10 h-10 mx-auto mb-6" />
            <h4 className="font-bold tracking-widest text-sm mb-2">EASY RETURNS</h4>
            <p className="text-gray-500 text-sm">30-day hassle-free return policy for all orders.</p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-center text-4xl font-display font-extrabold tracking-tighter mb-16">WHAT THEY SAY</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white p-8 border border-black/5 shadow-sm">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-4 h-4 fill-black text-black" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">
                "The quality of the heavyweight cotton is insane. It feels like a high-end designer piece but at a fraction of the cost. BLSCK is my new go-to."
              </p>
              <p className="font-bold text-xs tracking-widest">— MARCUS R.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-24 border-t border-black/5">
        <div className="text-center mb-12">
          <Instagram className="w-8 h-8 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-extrabold tracking-tighter">JOIN THE COMMUNITY</h2>
          <p className="text-gray-500 mt-2">Tag @BLSCK_OFFICIAL to be featured.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aspect-square overflow-hidden relative group">
              <img 
                src={`https://images.unsplash.com/photo-${1550000000000 + i * 10000}?q=80&w=500&auto=format&fit=crop`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                alt="Social"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
