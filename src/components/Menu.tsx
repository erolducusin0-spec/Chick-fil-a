import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Original Chicken Sandwich',
    desc: 'Breaded to perfection with pickles on a toasted bun.',
    price: '$5.49',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=400',
    emoji: '🍔'
  },
  {
    id: 2,
    name: 'Spicy Deluxe Sandwich',
    desc: 'Zesty breading with lettuce, tomato, and pepper jack.',
    price: '$6.89',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=400',
    emoji: '🔥'
  },
  {
    id: 3,
    name: 'Waffle Potato Fries',
    desc: 'Skin-on waffles, cooked in canola oil and salted.',
    price: '$2.99',
    image: 'https://images.unsplash.com/photo-1573081155633-ce2562d98991?auto=format&fit=crop&q=80&w=400',
    emoji: '🍟'
  },
  {
    id: 4,
    name: 'Hand-Spun Milkshake',
    desc: 'Old-fashioned flavor topped with whipped cream.',
    price: '$4.29',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400',
    emoji: '🥤'
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            Fan Favorites
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
          >
            The classics that keep you coming back. Freshly prepared, every single day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="menu-card group cursor-pointer"
            >
              <div className="relative mb-6 overflow-hidden rounded-xl aspect-square">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-lg shadow-sm">
                  {item.emoji}
                </div>
              </div>
              <h3 className="text-xl font-black mb-2 text-cfa-warm-black group-hover:text-cfa-red transition-colors">
                {item.name}
              </h3>
              <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                {item.desc}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-lg font-black text-cfa-red">{item.price}</span>
                <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-cfa-red hover:text-white transition-all transform active:scale-90">
                  <Plus size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="btn-secondary group">
            View Full Menu
            <Plus size={16} className="inline ml-2 group-hover:rotate-90 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
