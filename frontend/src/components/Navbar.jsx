import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, Globe, User, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ toggleMenu, cartCount, toggleCart }) {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Toggle Language
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    // Map specific category IDs to the collection section
    let targetId = id;
    if (['training', 'accessories', 'clothing'].includes(id)) {
      targetId = 'coleccion';
    }

    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        const yOffset = -80;
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
    if (id === 'coleccion') {
      window.dispatchEvent(new CustomEvent('filter-products', { detail: 'all' }));
    }
    // Dispatch specific category filters
    if (['training', 'accessories', 'clothing'].includes(id)) {
      window.dispatchEvent(new CustomEvent('filter-products', { detail: id }));
    }
  };

  const navLinks = [
    { name: t('navbar.home'), id: 'inicio' },
    { name: t('navbar.collections'), id: 'coleccion' },
    { name: t('navbar.contact'), id: 'contacto' },
  ];

  // Derived styles for the new navbar structure
  const logoColor = "rgba(248, 250, 252, 1)";
  const textColor = "rgba(248, 250, 252, 1)";

  return (
    <>
      <motion.nav
        style={isScrolled ? {
          backgroundColor: "rgba(10, 15, 29, 0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(59, 130, 246, 0.2)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.5)"
        } : {
          backgroundColor: "transparent",
          backdropFilter: "blur(0px)",
          borderBottom: "1px solid transparent"
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">

            {/* Logo */}
            <div className="flex-shrink-0 relative z-50">
              <Link to="/">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-brand-primary/20 blur-md rounded-full"></div>
                    <motion.img
                      src="/logo.jpg"
                      alt="AuraFit Logo"
                      className="relative h-9 md:h-12 w-auto object-contain rounded-full border border-white/10"
                    />
                  </div>
                  <motion.span
                    style={{ color: logoColor }}
                    className="text-xl md:text-3xl font-serif italic font-bold tracking-tighter drop-shadow-md"
                  >
                    Aura <span className="font-sans font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent not-italic">Fit</span>
                  </motion.span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 lg:gap-12">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.id)}
                  className="text-xs font-bold uppercase tracking-[0.2em] hover:text-brand-accent transition-colors relative group"
                  style={{ color: textColor }}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(244,114,182,0.8)]" />
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 md:gap-6">

              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors hover:text-brand-accent"
                  style={{ color: textColor }}
                >
                  <Globe size={18} />
                  <span>{i18n.language === 'es' ? 'ES' : 'EN'}</span>
                </button>
                <AnimatePresence>
                  {langMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-4 bg-[#0a0f1d]/95 backdrop-blur-xl rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] border border-brand-primary/20 p-2 min-w-[120px] flex flex-col gap-1 overflow-hidden"
                    >
                      <button onClick={() => changeLanguage('es')} className="text-left px-4 py-2 hover:bg-brand-primary/10 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors">Español</button>
                      <button onClick={() => changeLanguage('en')} className="text-left px-4 py-2 hover:bg-brand-primary/10 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors">English</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>


              {/* User Auth */}
              <div className="hidden md:block">
                {user ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={logout}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1e293b]/60 hover:bg-red-500/10 hover:text-red-400 border border-white/5 text-xs font-black uppercase tracking-widest transition-all"
                  >
                    <LogOut size={14} />
                    {t('auth.logout', 'Salir')}
                  </motion.button>
                ) : (
                  <div className="flex items-center gap-3">
                    <Link to="/login" className="hidden sm:block">
                      <button
                        className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors"
                      >
                        {t('auth.signIn', 'Ingresar')}
                      </button>
                    </Link>
                    <Link to="/register">
                      <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59,130,246,0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent text-white text-xs font-black uppercase tracking-widest hover:shadow-[0_0_20px_rgba(244,114,182,0.6)] transition-all shadow-lg border border-white/10"
                      >
                        {t('auth.register', 'Registrarse')}
                      </motion.button>
                    </Link>
                  </div>
                )}
              </div>


              {/* Cart Button */}
              <button
                onClick={toggleCart}
                className="relative group w-10 h-10 flex items-center justify-center"
                style={{ color: textColor }}
              >
                <ShoppingBag size={22} strokeWidth={2} className="group-hover:scale-110 transition-transform duration-300" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 h-5 w-5 bg-brand-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden p-2"
                style={{ color: textColor }}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
      </AnimatePresence>
    </>
  );
}
