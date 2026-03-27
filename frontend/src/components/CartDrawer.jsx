import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose, cart = [], updateQuantity, removeFromCart }) {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 0 : 0; // Free shipping for now
    const total = subtotal + shipping;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0a0f1d]/95 backdrop-blur-3xl border-l border-brand-primary/20 z-[160] shadow-[-20px_0_50px_rgba(0,0,0,0.8)] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="text-brand-accent drop-shadow-[0_0_8px_rgba(244,114,182,0.6)]" />
                                <h2 className="text-xl font-serif italic text-white drop-shadow-md">Tu Carrito</h2>
                                <span className="bg-brand-primary/20 border border-brand-primary/30 text-brand-primary text-[10px] px-2 py-0.5 rounded-full font-black shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                                    {cart.reduce((acc, item) => acc + item.quantity, 0)} ITEMS
                                </span>
                            </div>
                            <button
                                onClick={onClose}
                                className="h-10 w-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-brand-primary/20 hover:text-brand-primary border border-white/5 hover:border-brand-primary/30 text-white transition-all duration-300"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary/50 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                                        <ShoppingBag size={40} />
                                    </div>
                                    <p className="text-slate-400 font-medium">Tu carrito está vacío</p>
                                    <button
                                        onClick={onClose}
                                        className="text-brand-accent font-black uppercase text-[10px] tracking-widest hover:text-white transition-colors drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]"
                                    >
                                        Continuar Comprando
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        className="flex gap-4 group p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-primary/30 transition-all duration-300"
                                    >
                                        <div className="h-24 w-24 rounded-xl overflow-hidden bg-slate-900 border border-white/5 flex-shrink-0 shadow-inner">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover mix-blend-lighten" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-slate-200 font-serif italic text-lg leading-tight">{item.name}</h3>
                                                    <p className="text-brand-accent text-[10px] font-black uppercase tracking-widest mt-1 opacity-80">
                                                        {t(`products.${item.category}`)}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-white/20 hover:text-red-400 bg-black/20 p-2 rounded-full hover:bg-red-400/10 transition-colors"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>

                                            <div className="flex justify-between items-end">
                                                <div className="flex items-center bg-black/40 rounded-full border border-white/10 p-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="h-6 w-6 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white text-slate-400 transition-colors"
                                                    >
                                                        <Minus size={12} />
                                                    </button>
                                                    <span className="w-8 text-center text-white text-xs font-bold">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="h-6 w-6 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white text-slate-400 transition-colors"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>
                                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent font-black text-xl drop-shadow-sm">${item.price * item.quantity}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Summary */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-[#05080f]/90 backdrop-blur-md border-t border-brand-primary/20 space-y-4 shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-slate-400 text-sm">
                                        <span>Subtotal</span>
                                        <span>${subtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400 text-sm">
                                        <span>Envío</span>
                                        <span className="text-brand-accent font-bold uppercase text-[10px] drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">Gratis</span>
                                    </div>
                                    <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-4" />
                                    <div className="flex justify-between items-end">
                                        <span className="text-white font-bold">Total</span>
                                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-purple-500 to-brand-accent tracking-tighter drop-shadow-md">${total}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        onClose();
                                        navigate('/checkout');
                                    }}
                                    className="w-full bg-gradient-to-r from-brand-primary to-brand-accent text-white py-4 rounded-full font-black tracking-[0.2em] uppercase text-xs hover:shadow-[0_0_25px_rgba(244,114,182,0.6)] hover:scale-[1.02] transition-all duration-300 mt-2 border border-transparent hover:border-white/20"
                                >
                                    Finalizar Compra
                                </button>
                                <p className="text-[10px] text-slate-500 text-center font-bold tracking-widest uppercase pb-2 mt-4">
                                    Pagos seguros con Aura Fit
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
