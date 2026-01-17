import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Badge from './ui/Badge';
import Button from './ui/Button';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Grid - CSS Only approach for simplicity */}
      <div className="absolute inset-0 z-0 bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Badge tone="info" className="mb-8">
              GRATIS: 7000+ N8N TEMPLATES
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-none mb-8 max-w-5xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Bangun otomasi <br className="hidden md:block" /> tanpa <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">coding</span>.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Akses <strong>7000+ template n8n</strong> siap pakai. Hemat waktu dan tingkatkan produktivitas bisnis Anda secara instan.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a href="https://lynk.id/katero/pmd92j85d7kp/checkout" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto" icon={<ArrowRight size={20} />}>
                Dapatkan Akses
              </Button>
            </a>
            <a href="#demo" className="w-full sm:w-auto">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto" icon={<Play size={20} />}>
                Lihat Demo
              </Button>
            </a>
          </motion.div>

          {/* Stats / Trust */}
          <motion.div
            className="mt-20 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {[
              { label: 'Templates', value: '7000+' },
              { label: 'Happy Users', value: '1.2k+' },
              { label: 'Time Saved', value: '1000h' },
              { label: 'Support', value: '24/7' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
