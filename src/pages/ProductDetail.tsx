import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Truck, RefreshCcw, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import { PRODUCTS, Product } from '../types';
import { useCart } from '../CartContext';
import { cn } from '../lib/utils';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [activeImage, setActiveImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      if (found.sizes && found.sizes.length > 0) {
        setSelectedSize(found.sizes[0]);
      }
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Link to="/shop" className="inline-flex items-center text-xs font-bold tracking-widest mb-12 hover:opacity-50 transition-opacity">
        <ArrowLeft className="w-4 h-4 mr-2" />
        BACK TO SHOP
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={product.images[activeImage]} 
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.stock < 5 && (
              <span className="absolute top-6 left-6 bg-black text-white text-[10px] font-bold px-3 py-1.5 tracking-widest">
                ONLY {product.stock} LEFT
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={cn(
                  "aspect-square overflow-hidden bg-gray-100 border-2 transition-all",
                  activeImage === idx ? "border-black" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tighter mb-4">{product.name}</h1>
            <p className="text-2xl font-bold">${product.price}</p>
          </div>

          <div className="mb-8">
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.sizes && (
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold tracking-widest">SELECT SIZE</span>
                <button className="text-[10px] font-bold tracking-widest border-b border-black pb-0.5 hover:opacity-50">SIZE GUIDE</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-12 h-12 flex items-center justify-center text-xs font-bold border transition-all",
                      selectedSize === size 
                        ? "bg-black text-white border-black" 
                        : "bg-white text-black border-gray-200 hover:border-black"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={cn(
              "w-full py-5 text-sm font-bold tracking-widest transition-all flex items-center justify-center",
              isAdded 
                ? "bg-green-600 text-white" 
                : "bg-black text-white hover:bg-brand-gray"
            )}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                ADDED TO CART
              </>
            ) : (
              "ADD TO CART"
            )}
          </button>

          {/* Trust Badges */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-black/5">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="w-5 h-5 text-gray-400" />
              <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">SECURE CHECKOUT</span>
            </div>
            <div className="flex items-center space-x-3">
              <Truck className="w-5 h-5 text-gray-400" />
              <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">FAST SHIPPING</span>
            </div>
            <div className="flex items-center space-x-3">
              <RefreshCcw className="w-5 h-5 text-gray-400" />
              <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">30-DAY RETURNS</span>
            </div>
          </div>

          {/* Reviews Preview */}
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-extrabold tracking-tighter">REVIEWS</h3>
              <div className="flex items-center">
                <div className="flex mr-2">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-black text-black" />)}
                </div>
                <span className="text-[10px] font-bold tracking-widest text-gray-400">({product.reviews.length})</span>
              </div>
            </div>
            
            {product.reviews.length > 0 ? (
              <div className="space-y-6">
                {product.reviews.map(review => (
                  <div key={review.id} className="border-b border-black/5 pb-6 last:border-0">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold tracking-widest">{review.user}</span>
                      <span className="text-[10px] text-gray-400">{review.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 italic">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic">No reviews yet. Be the first to wear it.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
