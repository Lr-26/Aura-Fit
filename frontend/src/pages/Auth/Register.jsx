import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '../../components/InputField';
import { useTranslation } from 'react-i18next';
import { useNotification } from '../../context/NotificationContext';

export default function Register() {
    const { t } = useTranslation();
    const { register } = useAuth();
    const navigate = useNavigate();
    const { addNotification } = useNotification();

    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Password Validation
        if (/\s/.test(formData.password)) {
            addNotification("La contraseña no puede contener espacios.", "error", "Formato Inválido");
            return;
        }

        if (!/[A-Z]/.test(formData.password)) {
            addNotification("La contraseña debe contener al menos una letra mayúscula.", "error", "Contraseña Insegura");
            return;
        }

        if (formData.password.length < 8) {
            addNotification("La contraseña debe tener al menos 8 caracteres.", "error", "Contraseña Insegura");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            addNotification("Asegúrese de que ambas contraseñas coincidan.", "error", "Contraseñas no coinciden");
            return;
        }

        setLoading(true);

        const res = await register(formData.name, formData.email, formData.password, formData.phone);
        if (res.success) {
            if (res.session) {
                addNotification("¡Bienvenido! Tu cuenta ha sido creada y has iniciado sesión.", "success", "Registro Exitoso");
                navigate('/');
            } else {
                addNotification("Cuenta creada. Por favor, confirma tu email para poder entrar.", "info", "Confirmación Requerida");
                navigate('/login');
            }
        } else {
            console.error("Registration Error:", res.error);
            addNotification(res.error || "No pudimos procesar su solicitud en este momento.", "error", "Error en el Registro");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-brand-dark flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[100px]" />
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <Link to="/" className="inline-flex items-center gap-2 mb-6 text-gray-400 hover:text-brand-primary transition-all group">
                    <div className="p-2 rounded-full border border-white/5 bg-white/5 group-hover:border-brand-primary/30 group-hover:bg-brand-primary/10 transition-all">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Regresar al inicio</span>
                </Link>
                <div className="flex justify-center mb-6">
                   <span className="text-3xl font-serif italic text-white">Aura <span className="text-brand-primary not-italic font-sans font-black">Fit</span></span>
                </div>
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center text-3xl font-extrabold text-white"
                >
                    {t('auth.createAccount', 'Crea tu cuenta')}
                </motion.h2>
                <p className="mt-2 text-center text-sm text-gray-400">
                    {t('auth.joinCommunity', 'Únete a la comunidad Aura Fit')}
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-slate-900/50 backdrop-blur-xl py-8 px-4 shadow-2xl sm:rounded-3xl sm:px-10 border border-white/5"
                >
                    <form className="space-y-6" onSubmit={handleSubmit} autoComplete="off">

                        <InputField
                            label={t('auth.name', "Nombre y Apellido")}
                            type="text"
                            name="full-name"
                            autoComplete="off"
                            placeholder="Ej: Juan Pérez"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <InputField
                            label="Email"
                            type="email"
                            name="user-email"
                            autoComplete="off"
                            placeholder="tu@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                        <div className="grid grid-cols-1">
                            <InputField
                                label="Teléfono / Celular"
                                type="tel"
                                name="user-phone"
                                autoComplete="off"
                                placeholder="+54 9..."
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <InputField
                                label={t('auth.password', "Contraseña")}
                                type="password"
                                name="user-password"
                                autoComplete="new-password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                            <InputField
                                label={t('auth.confirmPassword', "Confirmar Contraseña")}
                                type="password"
                                name="confirm-password"
                                autoComplete="new-password"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-brand-primary hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest"
                            >
                                {loading ? 'Cargando...' : t('auth.signUp', 'Registrarse')}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-400">
                            {t('auth.hasAccount', '¿Ya tienes cuenta?')}
                            <Link to="/login" className="font-medium text-brand-primary hover:text-brand-primary/80 ml-2">
                                {t('auth.signIn', 'Inicia Sesión')}
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
