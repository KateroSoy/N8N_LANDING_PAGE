import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Rocket, Globe, Database, Cpu } from 'lucide-react';

const features = [
    {
        title: 'Ready-to-Use',
        description: 'Instantly deployable workflows for any use case.',
        icon: <Rocket className="w-8 h-8 text-white" />,
        colSpan: 'md:col-span-2',
        bg: 'bg-neutral-900',
    },
    {
        title: 'Secure',
        description: 'Enterprise-grade security standards included.',
        icon: <Shield className="w-8 h-8 text-white" />,
        colSpan: 'md:col-span-1',
        bg: 'bg-neutral-800',
    },
    {
        title: 'Global Scale',
        description: 'Built to handle millions of executions.',
        icon: <Globe className="w-8 h-8 text-white" />,
        colSpan: 'md:col-span-1',
        bg: 'bg-neutral-800',
    },
    {
        title: 'Automation Logic',
        description: 'Complex logic made simple with visual nodes.',
        icon: <Cpu className="w-8 h-8 text-white" />,
        colSpan: 'md:col-span-2',
        bg: 'bg-neutral-900',
    },
    {
        title: 'Database Sync',
        description: 'Keep your data consistent across all platforms.',
        icon: <Database className="w-8 h-8 text-white" />,
        colSpan: 'md:col-span-1',
        bg: 'bg-neutral-800',
    },
    {
        title: 'Lightning Fast',
        description: 'Optimized for speed and minimal latency.',
        icon: <Zap className="w-8 h-8 text-white" />,
        colSpan: 'md:col-span-2',
        bg: 'bg-neutral-900',
    },
];

const FeatureGrid: React.FC = () => {
    return (
        <section id="fitur" className="py-32 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter"
                    >
                        Power of Automation
                    </motion.h2>
                    <div className="h-1 w-20 bg-green-500"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-8 rounded-3xl ${feature.bg} hover:bg-neutral-700 transition-colors duration-500 group border border-white/5 ${feature.colSpan}`}
                        >
                            <div className="mb-8 w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-gray-400 font-medium leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureGrid;
