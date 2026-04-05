import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'SHOP', path: '/shop' },
    { name: 'COLLECTIONS', path: '/collections' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/90 backdrop-blur-md border-b border-black/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link to="/" className="text-2xl font-display font-extrabold tracking-tighter">
          BLSCK
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-sm font-medium tracking-widest hover:opacity-50 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:opacity-50 transition-opacity">
            <Search className="w-5 h-5" />
          </button>
          <Link to="/cart" className="p-2 hover:opacity-50 transition-opacity relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-sm bg-white z-50 p-8 lg:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl font-display font-extrabold tracking-tighter">BLSCK</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col space-y-6">
                {navLinks.map(link => (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    className="text-xl font-display font-bold tracking-tight"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <h3 className="text-2xl font-display font-extrabold tracking-tighter mb-6">BLSCK</h3>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Minimal black streetwear for confident individuals. Designed for the modern era.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm tracking-widest">SHOP</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/collections/hoodies" className="hover:text-white transition-colors">Hoodies</Link></li>
            <li><Link to="/collections/tees" className="hover:text-white transition-colors">Tees</Link></li>
            <li><Link to="/collections/accessories" className="hover:text-white transition-colors">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm tracking-widest">SUPPORT</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link to="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm tracking-widest">NEWSLETTER</h4>
          <p className="text-gray-400 text-sm mb-4">Join the dark side. Get 10% off your first order.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-brand-gray border-none px-4 py-2 text-sm w-full focus:ring-1 focus:ring-white outline-none"
            />
            <button className="bg-white text-black px-4 py-2 text-xs font-bold tracking-widest hover:bg-gray-200 transition-colors">
              JOIN
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-[10px] text-gray-500 tracking-widest">© 2024 BLSCK STREETWEAR. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-[10px] tracking-widest">INSTAGRAM</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-[10px] tracking-widest">TIKTOK</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-[10px] tracking-widest">TWITTER</a>
        </div>
      </div>
    </footer>
  );
};
