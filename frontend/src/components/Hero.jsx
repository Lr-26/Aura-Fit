import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';

export default function Hero() {
  const { t } = useTranslation();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center bg-brand-dark pt-20 overflow-hidden"
    >
      {/* Dynamic Background with Parallax */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[80%] lg:w-[70%] h-[70%] bg-brand-primary/15 rounded-full blur-[100px] lg:blur-[160px] opacity-70" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[70%] lg:w-[60%] h-[60%] bg-brand-accent/15 rounded-full blur-[100px] lg:blur-[140px] opacity-70" />
        <div className="absolute top-[40%] left-[20%] w-[30%] h-[30%] bg-[#a855f7]/10 rounded-full blur-[120px] opacity-50 animate-[pulse_6s_ease-in-out_infinite]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-8 lg:py-0 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-24 items-center h-full">

          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ opacity }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 md:gap-3 py-1.5 md:py-2 px-5 md:px-6 rounded-full bg-[#1e293b]/60 backdrop-blur-md border border-brand-primary/30 text-white mb-6 md:mb-10 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-brand-accent animate-pulse shadow-[0_0_10px_rgba(244,114,182,0.8)]" />
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-slate-200">
                {t('hero.collection')}
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.9] mb-4 md:mb-10 tracking-tighter italic drop-shadow-md">
              Aura <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary not-italic font-sans font-black tracking-tighter block mt-1 md:mt-2">
                Fit
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-sm md:text-xl text-slate-300 max-w-lg mx-auto lg:mx-0 mb-6 md:mb-12 font-medium leading-relaxed px-2 lg:px-0">
              Elevando tu energía a través del movimiento y el estilo. Ropa diseñada para tu mejor versión con tecnología premium.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-8">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59,130,246,0.6)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.dispatchEvent(new CustomEvent('filter-products', { detail: 'all' }))}
                className="bg-gradient-to-r from-brand-primary to-brand-accent text-white px-6 md:px-12 py-3 md:py-5 rounded-full font-black tracking-[0.1em] md:tracking-[0.2em] uppercase text-[10px] md:text-xs transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] border border-transparent hover:border-white/20"
              >
                {t('hero.buyNow')}
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-auto justify-center flex items-center order-1 lg:order-2 mb-8 md:mb-12 lg:mb-0"
          >
            <motion.div
              style={{ y: y2 }}
              className="relative z-10 w-full max-w-[280px] sm:max-w-md md:max-w-lg lg:max-w-none mx-auto aspect-[4/5] lg:h-[85vh] overflow-hidden rounded-[24px] md:rounded-[40px] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <img
                src="/src/assets/hero_aura.png"
                alt="Aura Fit Lifestyle"
                className="w-full h-full object-cover mix-blend-lighten opacity-90 brightness-110 contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/80 via-transparent to-brand-primary/20 mix-blend-overlay" />
            </motion.div>

            {/* Floating Card - Hidden on very small screens, visible on sm+ */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -bottom-6 -left-4 sm:-bottom-10 sm:-left-10 lg:-left-20 z-20 bg-[#0a0f1d]/85 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-5 md:p-10 rounded-2xl md:rounded-3xl border border-brand-primary/20 max-w-[180px] md:max-w-[280px]"
            >
              <div className="flex flex-col gap-2 md:gap-4">
                <div className="flex -space-x-2 md:-space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#0a0f1d] bg-slate-800 overflow-hidden ring-1 ring-brand-primary/30">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="opacity-80" />
                    </div>
                  ))}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#0a0f1d] bg-gradient-to-br from-brand-accent to-purple-500 text-white flex items-center justify-center text-[8px] md:text-[10px] font-bold shadow-[0_0_15px_rgba(244,114,182,0.5)]">+5k</div>
                </div>
                <p className="text-[9px] md:text-xs text-brand-primary font-bold uppercase tracking-[0.2em] leading-tight">Comunidad Aura Fit</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
