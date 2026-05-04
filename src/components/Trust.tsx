import { motion } from 'motion/react';
import { ShieldCheck, Heart, Zap } from 'lucide-react';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Fresh, Never Frozen',
    desc: 'Our chicken is 100% whole breast meat, with no added fillers or hormones.',
    bg: 'bg-blue-50',
    color: 'text-blue-600'
  },
  {
    icon: Heart,
    title: 'Made With Care',
    desc: 'Crafted by local operators who care about your community and your experience.',
    bg: 'bg-red-50',
    color: 'text-cfa-red'
  },
  {
    icon: Zap,
    title: 'Fast & Friendly',
    desc: 'Our signature speed of service, delivered with a smile every single time.',
    bg: 'bg-amber-50',
    color: 'text-amber-600'
  }
];

export default function Trust() {
  return (
    <section className="py-24 bg-cfa-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {VALUES.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className={`w-16 h-16 ${value.bg} ${value.color} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:rotate-6 shadow-sm`}>
                <value.icon size={32} />
              </div>
              <h3 className="text-2xl font-black mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
