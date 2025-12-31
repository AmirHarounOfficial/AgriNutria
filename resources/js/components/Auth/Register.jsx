import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, User, Mail, Lock, CheckCircle, Leaf, Loader2 } from 'lucide-react';

export default function Register() {
    const { register } = useAuth();
    const { t } = useTranslation();
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(form);
            window.location.href = '/dashboard';
        } catch (e) {
            setError(e.response?.data?.message || t('registration_failed') || 'Registration failed');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white font-sans">
             {/* Left: Image/Brand - Copy of Login style */}
             <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary">
                <img src="/auth-bg.png" alt="Agriculture Background" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                
                <div className="relative z-10 p-16 flex flex-col justify-between h-full text-white">
                    <div className="flex items-center gap-2">
                         <Leaf className="text-accent h-8 w-8" />
                         <span className="font-heading font-bold text-2xl tracking-wide">AgriNutria</span>
                    </div>
                    
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="text-accent font-handwriting text-2xl font-bold block mb-2">Join the Revolution</span>
                        <h1 className="text-5xl font-heading font-bold mb-6 leading-tight">
                            Start Formulating <br />
                            <span className="text-accent">Smarter Feeds</span>
                        </h1>
                        <p className="text-lg text-gray-300 max-w-md leading-relaxed mb-8">
                            Join thousands of farmers and nutritionists optimizing their livestock feed with AI-driven insights.
                        </p>
                        
                        <div className="space-y-4">
                            {['Free 14-day trial', 'Access to global ingredient database', 'AI-powered optimization'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle size={20} className="text-accent" />
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    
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
                    <div className="mb-8 text-center">
                        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-6 font-medium text-sm">
                            <ArrowLeft size={16} /> {t('back_to_home') || 'Back to Home'}
                        </Link>
                        <h2 className="text-3xl font-heading font-bold text-primary mb-2">{t('create_account') || 'Create Account'}</h2>
                        <p className="text-gray-500">{t('already_member') || "Already a member?"} <Link to="/login" className="text-accent font-bold hover:underline">{t('log_in') || 'Log in'}</Link></p>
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

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-primary mb-2 pl-1">{t('full_name') || 'Full Name'}</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    name="name"
                                    className="w-full bg-gray-50 border-gray-200 border p-4 pl-12 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none font-medium text-gray-700 placeholder-gray-400"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-primary mb-2 pl-1">{t('email_address') || 'Email Address'}</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    name="email"
                                    className="w-full bg-gray-50 border-gray-200 border p-4 pl-12 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none font-medium text-gray-700 placeholder-gray-400"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-primary mb-2 pl-1">{t('password') || 'Password'}</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        name="password"
                                        className="w-full bg-gray-50 border-gray-200 border p-4 pl-12 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none font-medium text-gray-700 placeholder-gray-400"
                                        type="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-primary mb-2 pl-1">{t('confirm') || 'Confirm'}</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        name="password_confirmation"
                                        className="w-full bg-gray-50 border-gray-200 border p-4 pl-12 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none font-medium text-gray-700 placeholder-gray-400"
                                        type="password"
                                        value={form.password_confirmation}
                                        onChange={handleChange}
                                        required
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <button
                            disabled={loading}
                            className={`w-full bg-primary text-white p-4 rounded-xl font-bold font-heading track-wide hover:bg-accent hover:text-primary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex justify-center items-center gap-2 uppercase tracking-wider text-sm mt-4 ${loading ? 'opacity-80 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    {t('creating_account') || 'Creating Account...'}
                                </>
                            ) : (
                                t('create_account') || 'Create Account'
                            )}
                        </button>
                    </form>
                    <p className="text-xs text-gray-400 mt-6 text-center">By signing up, you agree to our Terms and Privacy Policy.</p>
                </motion.div>
            </div>
        </div>
    );
}
