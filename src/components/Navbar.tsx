import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Locations', href: '#' },
    { name: 'Catering', href: '#catering' },
    { name: 'Rewards', href: '#' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-nav"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="text-2xl font-black text-cfa-red tracking-tight flex items-center">
            Chick-fil-A
          </a>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-semibold text-gray-600 hover:text-cfa-red transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-cfa-red transition-colors">
            <ShoppingBag size={18} />
            <span>Sign In</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            Order Now
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
