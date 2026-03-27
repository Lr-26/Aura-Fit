import { Instagram, Twitter, Facebook, ArrowUp, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Footer() {
    const { t } = useTranslation();

    const socialLinks = [
        { Icon: Instagram, href: "#", name: "Instagram" },
        { Icon: Twitter, href: "#", name: "Twitter" },
        { Icon: Facebook, href: "#", name: "Facebook" }
    ];

    const footerLinks = {
        explore: [
            { name: t('navbar.men'), id: 'coleccion', filter: 'training' },
            { name: t('navbar.women'), id: 'coleccion', filter: 'yoga' },
            { name: t('navbar.accessories'), id: 'coleccion', filter: 'accessories' },
            { name: t('footer.newArrivals'), id: 'coleccion', filter: 'all' }
        ],
        support: [
            { name: t('footer.shipping'), href: "#" },
            { name: t('footer.returns'), href: "#" },
            { name: t('footer.sizing'), href: "#" },
            { name: t('footer.contact'), href: "#" }
        ]
    };

    const handleFilterClick = (filter) => {
        window.dispatchEvent(new CustomEvent('filter-products', { detail: filter }));
    };

    return (
        <footer id="contacto" className="bg-[#05080f] text-white pt-24 pb-12 relative overflow-hidden border-t border-brand-primary/10">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-brand-primary/15 rounded-full blur-[140px] pointer-events-none opacity-60" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-accent/10 rounded-full blur-[140px] pointer-events-none opacity-60" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 lg:gap-24">

                    {/* Brand Section */}
                    <div className="md:col-span-12 lg:col-span-5 space-y-8">
                        <div
                            className="flex items-center gap-3 cursor-pointer group w-fit"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-brand-primary/30 blur-md rounded-full group-hover:bg-brand-accent/50 transition-colors duration-500"></div>
                                <img src="/logo.jpg" alt="Logo" className="relative h-12 w-12 rounded-full object-cover transition-all duration-500 hover:scale-105 border border-white/10" />
                            </div>
                            <span className="text-3xl font-serif italic tracking-tighter text-white drop-shadow-md">
                                Aura <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-purple-500 to-brand-accent not-italic font-sans font-black uppercase tracking-widest text-xl drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">Fit</span>
                            </span>
                        </div>

                        <p className="text-slate-400 text-lg leading-relaxed max-w-md italic font-serif">
                            "{t('footer.description')}"
                        </p>

                        <div className="flex gap-4">
                            {socialLinks.map(({ Icon, name }, i) => (
                                <motion.a
                                    key={i}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    href="#"
                                    className="h-12 w-12 rounded-full bg-[#0a0f1d] border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)] flex items-center justify-center hover:bg-gradient-to-br hover:from-brand-primary hover:to-brand-accent hover:border-transparent hover:text-white text-slate-400 transition-all duration-300"
                                    aria-label={name}
                                >
                                    <Icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column 1 */}
                    <div className="md:col-span-4 lg:col-span-2 space-y-8">
                        <h4 className="text-brand-accent font-black tracking-[0.3em] uppercase text-[10px] drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">{t('footer.explore')}</h4>
                        <ul className="space-y-4">
                            {footerLinks.explore.map((link, i) => (
                                <li key={i}>
                                    <button
                                        onClick={() => handleFilterClick(link.filter)}
                                        className="text-slate-400 hover:text-brand-primary transition-colors text-sm font-medium tracking-wide flex items-center gap-2 group"
                                    >
                                        <span className="h-[1px] w-0 bg-brand-primary transition-all duration-300 group-hover:w-3"></span>
                                        {link.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div className="md:col-span-4 lg:col-span-2 space-y-8">
                        <h4 className="text-brand-accent font-black tracking-[0.3em] uppercase text-[10px] drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">{t('footer.help')}</h4>
                        <ul className="space-y-4">
                            {footerLinks.support.map((link, i) => (
                                <li key={i}>
                                    <a href={link.href} className="text-slate-400 hover:text-brand-primary transition-colors text-sm font-medium tracking-wide flex items-center gap-2 group">
                                        <span className="h-[1px] w-0 bg-brand-primary transition-all duration-300 group-hover:w-3"></span>
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Section */}
                    <div className="md:col-span-4 lg:col-span-3 space-y-8">
                        <h4 className="text-brand-accent font-black tracking-[0.3em] uppercase text-[10px] drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">{t('sections.auraClub')}</h4>
                        <div className="space-y-4">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                                {t('sections.newsletterDesc')}
                            </p>
                            <div className="relative group">
                                <input
                                    type="email"
                                    placeholder={t('sections.emailPlaceholder')}
                                    className="w-full bg-[#0a0f1d] border border-white/10 rounded-full px-6 py-4 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all pr-14 shadow-inner text-slate-200 placeholder-slate-600"
                                />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent text-white flex items-center justify-center hover:scale-105 transition-transform group-hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]">
                                    <Send size={16} className="-ml-1" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-24 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] text-slate-500 font-black tracking-[0.4em] uppercase">
                        {t('footer.rights')}
                    </p>

                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="group flex items-center gap-4 text-[10px] font-black tracking-[0.4em] uppercase text-slate-500 hover:text-white transition-colors"
                    >
                        Volver al inicio
                        <div className="h-10 w-10 rounded-full border border-white/10 bg-[#0a0f1d] flex items-center justify-center group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-brand-primary group-hover:to-brand-accent group-hover:text-white transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                            <ArrowUp size={16} />
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
}
