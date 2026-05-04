import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cfa-warm-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20 text-sm">
          <div className="col-span-2">
            <a href="/" className="text-3xl font-black tracking-tight mb-8 block">
              Chick-fil-A
            </a>
            <p className="text-white/50 mb-8 max-w-xs leading-relaxed">
              We didn't invent the chicken, just the chicken sandwich. Serving warmth and hospitality since 1946.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cfa-red transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white/90">Menu</h4>
            <ul className="space-y-4 text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Breakfast</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lunch & Dinner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Treats</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white/90">Giving</h4>
            <ul className="space-y-4 text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Shared Table</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Scholarships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">True Inspiration</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white/90">About</h4>
            <ul className="space-y-4 text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Our History</a></li>
              <li><a href="#" className="hover:text-white transition-colors">S. Truett Cathy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Newsroom</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white/90">Contact</h4>
            <ul className="space-y-4 text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Customer Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Franchising</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">
          <p>© 2026 Chick-fil-A, Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">CA Transparency</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
