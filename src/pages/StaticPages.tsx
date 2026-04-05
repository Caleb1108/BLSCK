import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-12">THE VOID</h1>
        <div className="space-y-8 text-lg text-gray-600 leading-relaxed">
          <p>
            BLSCK was born from a simple observation: the world is too loud. 
            In an era of constant distraction and fleeting trends, we chose to embrace the silence.
          </p>
          <p>
            Our philosophy is rooted in minimalism. We believe that black is not just a color, but a canvas for confidence. 
            When you strip away the unnecessary, only the essential remains.
          </p>
          <div className="aspect-video overflow-hidden bg-gray-100 my-16">
            <img 
              src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1500&auto=format&fit=crop" 
              alt="Studio" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tighter text-black mt-16 mb-6">CRAFTED WITH PRECISION</h2>
          <p>
            Every BLSCK garment is the result of meticulous design and premium sourcing. 
            We use heavyweight organic cottons, technical nylons, and high-density prints to ensure that our pieces don't just look good—they last.
          </p>
          <p>
            We don't do seasons. We do drops. Limited quantities, high intent. 
            Once it's gone, it's gone.
          </p>
        </div>
      </div>
    </div>
  );
};

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-8">CONTACT</h1>
          <p className="text-gray-500 mb-12 max-w-md">
            Have a question about your order or just want to say hello? Reach out to us. 
            We usually respond within 24 hours.
          </p>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold tracking-widest mb-2 uppercase">EMAIL</h3>
              <p className="text-lg font-medium">SUPPORT@BLSCK.COM</p>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest mb-2 uppercase">STUDIO</h3>
              <p className="text-lg font-medium">123 VOID ST, LOS ANGELES, CA</p>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest mb-2 uppercase">SOCIAL</h3>
              <div className="flex space-x-6 mt-2">
                <a href="#" className="text-sm font-bold tracking-widest hover:opacity-50 transition-opacity">INSTAGRAM</a>
                <a href="#" className="text-sm font-bold tracking-widest hover:opacity-50 transition-opacity">TIKTOK</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-10">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase">NAME</label>
                <input type="text" className="w-full bg-white border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase">EMAIL</label>
                <input type="email" className="w-full bg-white border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase">SUBJECT</label>
              <input type="text" className="w-full bg-white border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase">MESSAGE</label>
              <textarea rows={5} className="w-full bg-white border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black resize-none"></textarea>
            </div>
            <button className="w-full bg-black text-white py-5 text-xs font-bold tracking-widest hover:bg-brand-gray transition-all">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
