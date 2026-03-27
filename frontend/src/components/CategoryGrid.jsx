import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Plus, Maximize2 } from 'lucide-react';

const categories = [
    {
        id: 'training',
        nameKey: 'navbar.training',
        image: '/src/assets/top_impact_rosa_1770172218257.png',
        size: 'col-span-1 md:col-span-1',
        gradient: 'from-orange-500/20 to-pink-500/20'
    },
    {
        id: 'accessories',
        nameKey: 'navbar.accessories',
        image: '/src/assets/yoga_mat_premium_1770172275971.png',
        size: 'col-span-1 md:col-span-1',
        gradient: 'from-blue-500/20 to-cyan-500/20'
    },
    {
        id: 'clothing',
        nameKey: 'navbar.sportswear',
        image: '/src/assets/biker_shorts_active_1770172256837.png',
        size: 'col-span-1 md:col-span-2', // Featured larger item
        gradient: 'from-purple-500/20 to-indigo-500/20'
    }
];

export default function CategoryGrid() {
    const { t } = useTranslation();
    const [selectedImage, setSelectedImage] = useState(null);

    const handleCategoryClick = (categoryId) => {
        // Dispatch event to filter products
        window.dispatchEvent(new CustomEvent('filter-products', { detail: categoryId }));

        // Scroll to collection section
        const element = document.getElementById('coleccion');
        if (element) {
            const yOffset = -80; // height of navbar
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };
    return (
        <section className="py-20 bg-brand-dark relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[100px] pointer-events-none opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-brand-accent font-black tracking-[0.3em] uppercase text-[10px] drop-shadow-[0_0_8px_rgba(244,114,182,0.6)]">Explora por Categoría</span>
                    <h2 className="text-4xl md:text-5xl font-serif italic text-white mt-4 drop-shadow-md">Encuentra tu Estilo</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => handleCategoryClick(category.id)}
                            className={`group relative rounded-[2rem] overflow-hidden cursor-pointer ${category.size} shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_40px_rgba(59,130,246,0.3)] transition-all duration-500 border border-brand-primary/20`}
                        >
                            {/* Background with Gradient */}
                            <div className={`absolute inset-0 bg-[#0a0f1d] group-hover:bg-[#1e293b]/50 transition-colors duration-500`} />
                            {/* Inner Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Image with View Option */}
                            <div className="absolute inset-0 flex items-center justify-center p-8">
                                <button 
                                    className="absolute top-6 left-6 z-40 h-8 w-8 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-primary hover:text-white hover:scale-110"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedImage({ image: category.image, name: t(category.nameKey) });
                                    }}
                                >
                                    <Maximize2 size={16} />
                                </button>
                                <motion.img
                                    whileHover={{ scale: 1.1, rotate: 2 }}
                                    transition={{ duration: 0.5 }}
                                    src={category.image}
                                    alt={t(category.nameKey)}
                                    className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] z-10 mix-blend-lighten"
                                />
                            </div>

                            {/* Overlay Content */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 z-20" />

                            <div className="absolute bottom-0 left-0 p-8 z-30">
                                <h3 className="text-lg md:text-2xl font-serif italic text-white mb-1 group-hover:translate-x-2 transition-transform duration-300 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
                                    {t(category.nameKey)}
                                </h3>
                                <div className="h-[2px] w-0 bg-gradient-to-r from-brand-primary to-brand-accent group-hover:w-full transition-all duration-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                            </div>

                            <div className="absolute bottom-8 right-8 z-40 h-10 w-10 rounded-full bg-brand-primary/20 backdrop-blur-md text-brand-primary shadow-[0_0_15px_rgba(59,130,246,0.3)] border border-brand-primary/50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-primary group-hover:to-brand-accent group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(244,114,182,0.6)] group-hover:scale-110 transition-all duration-300">
                                <ArrowRight size={18} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Professional Lightbox Modal */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
                        >
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                className="relative max-w-lg w-full bg-[#0a0f1d]/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="aspect-square w-full relative group">
                                    <img
                                        src={selectedImage.image}
                                        alt={selectedImage.name}
                                        className="w-full h-full object-contain p-8 select-none"
                                    />
                                    
                                    {/* Modal Info */}
                                    <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black/80 to-transparent">
                                        <h3 className="text-2xl font-serif italic text-white mb-2">{selectedImage.name}</h3>
                                        <p className="text-white/60 text-sm font-medium">Colección Exclusiva Aura Fit</p>
                                    </div>

                                    {/* Close Button */}
                                    <button 
                                        onClick={() => setSelectedImage(null)}
                                        className="absolute top-6 right-6 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                                    >
                                        <Plus className="rotate-45" size={24} />
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
