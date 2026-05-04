import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

export default function Catering() {
  return (
    <section id="catering" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-cfa-red rounded-[2.5rem] overflow-hidden relative shadow-2xl shadow-cfa-red/30">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-12 md:p-20 text-white z-10">
              <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-black mb-6 leading-tight"
              >
                Feeding a Crowd? <br />
                We've Got You.
              </motion.h2>
              <p className="text-white/80 text-xl mb-10 max-w-md">
                From office meetings to birthday parties, our trays make every occasion more delicious.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-cfa-red px-8 py-4 rounded-full font-black flex items-center gap-2 hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-xl">
                  Explore Catering
                  <ShoppingCart size={20} />
                </button>
                <div className="hidden sm:flex items-center gap-2 text-white/60 text-sm font-bold">
                  <span>Starting at just</span>
                  <span className="text-white text-lg">$24.99</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-full min-h-[300px] md:min-h-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1563379091339-03b21ef4a4f8?auto=format&fit=crop&q=80&w=800" 
                alt="Chick-fil-A Catering Tray"
                className="absolute inset-0 w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-cfa-red via-cfa-red/50 to-transparent md:block hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-cfa-red via-cfa-red/50 to-transparent md:hidden block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
