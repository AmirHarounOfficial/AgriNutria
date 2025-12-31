import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Mail, Lock, Leaf, Loader2 } from 'lucide-react';

export default function Login() {
    const { login } = useAuth();
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login({ email, password });
            window.location.href = '/dashboard';
        } catch (e) {
            setError(e.response?.data?.message || t('login_failed') || 'Login failed');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white font-sans">
            {/* Left: Image/Brand - Agriox Style */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary">
                <img src="/auth-bg.png" alt="Agriculture Background" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                
                {/* Content */}
                <div className="relative z-10 p-16 flex flex-col justify-between h-full text-white">
                    <div className="flex items-center gap-2">
                         <Leaf className="text-accent h-8 w-8" />
                         <span className="font-heading font-bold text-2xl tracking-wide">AgriNutria</span>
                    </div>
                    
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="text-accent font-handwriting text-2xl font-bold block mb-2">Welcome Back</span>
                            <h1 className="text-5xl font-heading font-bold mb-6 leading-tight">
                                Continue Your <br />
                                <span className="text-accent">Growth Journey</span>
                            </h1>
                            <p className="text-lg text-gray-300 max-w-md leading-relaxed">
                                Access your precision feed formulations and manage your livestock nutrition with advanced AI analytics.
                            </p>
                        </motion.div>
                    </div>
                    
                    <div className="text-sm text-gray-400">
                        &copy; 2025 AgriNutria. All Rights Reserved.
                    </div>
                </div>
            </div>

            {/* Right: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-surface">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
                >
                    <div className="mb-10 text-center">
                        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-8 font-medium text-sm">
                            <ArrowLeft size={16} /> {t('back_to_home') || 'Back to Home'}
                        </Link>
                        <h2 className="text-3xl font-heading font-bold text-primary mb-2">{t('sign_in') || 'Sign In'}</h2>
                        <p className="text-gray-500">{t('dont_have_account') || "Don't have an account?"} <Link to="/register" className="text-accent font-bold hover:underline">{t('get_started') || 'Get Started'}</Link></p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100 flex items-center gap-2"
                        >
                            <span className="block w-1.5 h-1.5 rounded-full bg-red-500"></span>
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-primary mb-2 pl-1">{t('email_address') || 'Email Address'}</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    className="w-full bg-gray-50 border-gray-200 border p-4 pl-12 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none font-medium text-gray-700 placeholder-gray-400"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2 pl-1">
                                <label className="block text-sm font-bold text-primary">{t('password') || 'Password'}</label>
                                <Link to="/forgot-password" className="text-xs text-gray-500 hover:text-accent font-medium">{t('forgot_password') || 'Forgot Password?'}</Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    className="w-full bg-gray-50 border-gray-200 border p-4 pl-12 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none font-medium text-gray-700 placeholder-gray-400"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <button
                            disabled={loading}
                            className={`w-full bg-primary text-white p-4 rounded-xl font-bold font-heading track-wide hover:bg-accent hover:text-primary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex justify-center items-center gap-2 uppercase tracking-wider text-sm ${loading ? 'opacity-80 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    {t('signing_in') || 'Signing In...'}
                                </>
                            ) : (
                                t('sign_in') || 'Sign In'
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
