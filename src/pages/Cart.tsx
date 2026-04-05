import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard } from 'lucide-react';
import { useCart } from '../CartContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-32 px-6 text-center max-w-7xl mx-auto">
        <ShoppingBag className="w-16 h-16 mx-auto mb-8 text-gray-200" />
        <h1 className="text-4xl font-display font-extrabold tracking-tighter mb-6">YOUR CART IS EMPTY</h1>
        <p className="text-gray-500 mb-10">Looks like you haven't added anything to your void yet.</p>
        <Link 
          to="/shop" 
          className="inline-flex items-center bg-black text-white px-10 py-4 text-sm font-bold tracking-widest hover:bg-brand-gray transition-all"
        >
          START SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-display font-extrabold tracking-tighter mb-16">SHOPPING CART</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex space-x-6 pb-8 border-b border-black/5 last:border-0">
              <div className="w-24 h-32 md:w-32 md:h-40 bg-gray-100 overflow-hidden flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sm tracking-widest uppercase">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="text-gray-400 hover:text-black transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[10px] font-bold tracking-widest text-gray-400 mb-4">
                    SIZE: {item.selectedSize || 'N/A'}
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-black/10">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <p className="font-bold text-sm">${item.price * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8 sticky top-32">
            <h2 className="text-xl font-display font-extrabold tracking-tighter mb-8">ORDER SUMMARY</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">SUBTOTAL</span>
                <span className="font-bold">${cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">SHIPPING</span>
                <span className="font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">TAXES</span>
                <span className="font-bold">CALCULATED AT CHECKOUT</span>
              </div>
              <div className="pt-4 border-t border-black/5 flex justify-between">
                <span className="font-bold tracking-widest text-sm">TOTAL</span>
                <span className="font-bold text-xl">${cartTotal}</span>
              </div>
            </div>

            <button className="w-full bg-black text-white py-5 text-sm font-bold tracking-widest hover:bg-brand-gray transition-all mb-4 flex items-center justify-center">
              CHECKOUT
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>

            <div className="space-y-3">
              <p className="text-[10px] text-center text-gray-400 font-bold tracking-widest mb-4">ACCELERATED PAYMENTS</p>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white border border-black/5 h-10 flex items-center justify-center rounded">
                  <span className="text-[10px] font-bold">Apple Pay</span>
                </div>
                <div className="bg-white border border-black/5 h-10 flex items-center justify-center rounded">
                  <span className="text-[10px] font-bold">Google Pay</span>
                </div>
                <div className="bg-white border border-black/5 h-10 flex items-center justify-center rounded">
                  <span className="text-[10px] font-bold">Shop Pay</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-2 text-gray-400">
              <CreditCard className="w-4 h-4" />
              <span className="text-[10px] font-bold tracking-widest uppercase">SECURE TRANSACTION</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
