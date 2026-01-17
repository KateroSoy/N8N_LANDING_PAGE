import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import Button from './ui/Button';
import Badge from './ui/Badge';
import { motion } from 'framer-motion';

const Pricing: React.FC = () => {
  const features = [
    "7000+ template n8n format JSON",
    "Panduan penggunaan lengkap",
    "Update mingguan seumur hidup",
    "Kategori lengkap (komunikasi, data, laporan, dll)",
    "Support via email",
    "Lisensi penggunaan pribadi & bisnis"
  ];

  return (
    <section className="py-24 bg-background border-t border-white/5" id="harga">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge tone="warning" className="mb-6">Promo Terbatas</Badge>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
            Satu Harga.<br />Akses Selamanya.
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Bayar sekali, dapatkan 7000+ template dan update mingguan seumur hidup. Tanpa biaya langganan bulanan.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-900 rounded-[2rem] p-8 border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors duration-300"
          >
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-green-500/20 transition-colors duration-500" />

            <div className="text-center mb-8 relative z-10">
              <div className="flex items-end justify-center gap-2 mb-2">
                <span className="text-6xl md:text-7xl font-bold text-white tracking-tighter">99k</span>
                <span className="text-xl text-gray-500 mb-2 line-through">299k</span>
              </div>
              <p className="text-sm text-green-400 uppercase tracking-widest font-medium">Hemat 67% Hari Ini</p>
            </div>

            <div className="space-y-4 mb-10 relative z-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <a href="https://lynk.id/katero/pmd92j85d7kp/checkout" target="_blank" rel="noopener noreferrer" className="block relative z-10">
              <Button
                variant="primary"
                size="lg"
                className="w-full justify-center group"
                icon={<ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
              >
                Mulai Sekarang
              </Button>
            </a>

            <p className="text-center text-xs text-gray-600 mt-6 relative z-10">
              Garansi download aman & instant delivery.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
