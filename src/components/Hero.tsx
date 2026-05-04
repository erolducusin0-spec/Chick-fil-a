import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-cfa-offwhite via-white to-red-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-cfa-red font-black text-sm uppercase tracking-widest mb-4"
          >
            ESTABLISHED 1946
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-6 text-cfa-warm-black">
            More Than <br />
            <span className="text-cfa-red">a Meal.</span> <br />
            It's a Feeling.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
            Fresh ingredients. Iconic taste. Always made with the care and hospitality you deserve.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary group flex items-center gap-2 px-8">
              Order Online
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button className="btn-secondary flex items-center gap-2 px-8">
              <MapPin size={20} />
              Find a Location
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-cfa-red/10 rounded-full blur-3xl" />
          <img 
            src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800" 
            alt="Chick-fil-A Sandwich"
            className="relative z-10 w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-700 pointer-events-none"
          />
          
          {/* Accent decoration */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ 
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`absolute hidden lg:block bg-white p-4 rounded-xl shadow-xl z-20 border border-gray-100 ${
                i === 0 ? 'top-0 right-0' : 
                i === 1 ? 'bottom-20 -left-10' : 
                'top-40 -right-10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cfa-red/10 flex items-center justify-center text-xl">
                  {i === 0 ? '🍔' : i === 1 ? '🍟' : '🥤'}
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Fan Favorite</div>
                  <div className="text-xs font-black">
                    {i === 0 ? 'Original' : i === 1 ? 'Waffle Fries' : 'Milkshake'}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Background decoration elements */}
      <div className="absolute top-0 right-0 -z-0 opacity-10">
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none">
          <circle cx="450" cy="150" r="300" fill="#E31837" />
        </svg>
      </div>
    </section>
  );
}
