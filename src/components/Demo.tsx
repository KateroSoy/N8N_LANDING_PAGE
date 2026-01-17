import React from 'react';
import { motion } from 'framer-motion';

const Demo: React.FC = () => {
    return (
        <section id="demo" className="py-24 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter"
                    >
                        See it in Action
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 max-w-2xl mx-auto text-lg"
                    >
                        Watch how easy it is to import and use our n8n templates.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl shadow-green-900/20"
                >
                    <video
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        loop
                        muted
                        preload="metadata"
                        playsInline
                        poster="/video-thumbnail.jpg"
                    >
                        <source src="/demo.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </motion.div>
            </div>
        </section>
    );
};

export default Demo;
