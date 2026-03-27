import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import React, { useRef } from 'react';

/**
 * @param {{ speed?: number }} props
 */
export default function Marquee({ speed = 35 }) {
    const { t } = useTranslation();
    const containerRef = useRef(null);
    
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });
    
    const smoothProgress = useSpring(scrollYProgress, { damping: 20, mass: 0.5, stiffness: 60 });
    const y = useTransform(smoothProgress, [0, 1], [20, -20]);

    const marqueeVariants = {
        animate: {
            x: [0, -1200],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: speed,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <motion.div 
            ref={containerRef}
            style={{ y }}
            className="group relative flex overflow-hidden py-6 bg-[#0a0f1d] z-20 mx-[-20px] shadow-[0_0_30px_rgba(59,130,246,0.15)] transform -rotate-2 scale-105 border-y border-brand-primary/30 hover:border-brand-primary/60 transition-colors duration-500 will-change-transform"
        >
            {/* Ambient dynamic background glows */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/10 via-brand-accent/5 to-brand-primary/10 blur-[40px] opacity-40 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            {/* Top & Bottom neon lines */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-700"></div>

            <motion.div
                className="flex whitespace-nowrap items-center gap-10 sm:gap-16"
                variants={marqueeVariants}
                animate="animate"
            >
                {[...Array(8)].map((_, i) => (
                    <React.Fragment key={i}>
                        {/* AURA FIT Context */}
                        <div className="flex items-center gap-10 sm:gap-16 hover:-translate-y-1 transition-transform duration-500 ease-out cursor-default">
                            <span className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 italic tracking-tighter drop-shadow-sm">
                                {t('marquee.aurafit', 'AURA FIT')}
                            </span>
                            
                            <div className="relative flex justify-center items-center">
                                <div className="absolute w-[140%] h-[140%] rounded-full bg-brand-primary/30 blur-lg animate-pulse duration-1000"></div>
                                <img 
                                    src="/src/assets/logo.jpg" 
                                    alt="Aura Logo" 
                                    className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 object-cover ring-1 ring-white/10 group-hover:ring-brand-primary/50 shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
                                />
                            </div>

                            <span className="text-3xl sm:text-5xl font-light text-white/30 italic tracking-normal uppercase">
                                {t('marquee.performance', 'RENDIMIENTO')}
                            </span>
                        </div>
                    </React.Fragment>
                ))}
            </motion.div>
        </motion.div>
    );
}
