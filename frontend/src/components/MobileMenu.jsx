import { motion, AnimatePresence } from 'framer-motion';
import { X, User, LogOut, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MobileMenu({ isOpen, closeMenu }) {
    const { t } = useTranslation();
    const { user, logout } = useAuth();

    const menuVariants = {
        hidden: { opacity: 0, x: '100%' },
        visible: {
            opacity: 1,
            x: 0,
            transition: { type: 'spring', damping: 25, stiffness: 200 }
        },
        exit: {
            opacity: 0,
            x: '100%',
            transition: { duration: 0.3 }
        }
    };

    const linkVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: 0.1 + i * 0.1 }
        })
    };

    const navLinks = [
        { name: t('navbar.home'), id: 'inicio' },
        { name: t('navbar.collections'), id: 'coleccion' },
        { name: t('navbar.contact'), id: 'contacto' },
    ];

    const handleScrollTo = (id) => {
        closeMenu();
        const element = document.getElementById(id);
        if (element) {
            setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex justify-end">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeMenu}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                        {/* Menu Panel */}
                    <motion.div
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="relative w-full max-w-sm bg-[#0a0f1d]/95 backdrop-blur-3xl border-l border-brand-primary/20 h-full shadow-[-20px_0_50px_rgba(0,0,0,0.8)] flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
                            <span className="text-2xl font-serif italic font-bold text-white drop-shadow-md">
                                Aura <span className="font-sans font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent not-italic drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]">Fit</span>
                            </span>
                            <button
                                onClick={closeMenu}
                                className="p-2 rounded-full hover:bg-brand-primary/20 border border-transparent hover:border-brand-primary/30 text-white transition-all duration-300"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto py-8 px-6 flex flex-col gap-8 no-scrollbar">

                            {/* User Section */}
                            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 shadow-inner">
                                {user ? (
                                    <div className="space-y-4">
                                        <button
                                            onClick={() => { logout(); closeMenu(); }}
                                            className="w-full flex items-center justify-center gap-2 py-4 px-4 bg-red-500/10 border border-red-500/20 hover:border-red-500/50 rounded-xl text-xs font-bold uppercase tracking-widest text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
                                        >
                                            <LogOut size={16} />
                                            {t('auth.logout', 'Salir')}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center space-y-4">
                                        <p className="text-sm text-slate-400 font-medium">{t('auth.accessAccount')}</p>
                                        <div className="grid grid-cols-2 gap-4">
                                            <Link
                                                to="/login"
                                                onClick={closeMenu}
                                                className="py-3 px-4 bg-transparent border border-brand-primary text-brand-primary rounded-xl text-center text-xs font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.1)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                                            >
                                                {t('auth.signIn')}
                                            </Link>
                                            <Link
                                                to="/register"
                                                onClick={closeMenu}
                                                className="py-3 px-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white rounded-xl text-center text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(244,114,182,0.6)] hover:scale-[1.02] transition-all duration-300 border border-transparent hover:border-white/20"
                                            >
                                                {t('auth.signUp')}
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Navigation Links */}
                            <nav className="flex flex-col gap-2">
                                {navLinks.map((link, i) => (
                                    <motion.button
                                        key={link.id}
                                        custom={i}
                                        variants={linkVariants}
                                        initial="hidden"
                                        animate="visible"
                                        onClick={() => handleScrollTo(link.id)}
                                        className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300 group text-left"
                                    >
                                        <span className="text-lg font-bold text-slate-300 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
                                            {link.name}
                                        </span>
                                        <ChevronRight size={20} className="text-slate-600 group-hover:text-brand-primary group-hover:translate-x-1 transition-all duration-300" />
                                    </motion.button>
                                ))}
                            </nav>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
