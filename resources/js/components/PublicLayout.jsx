import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { 
    Facebook, Twitter, Instagram, Mail, Clock, Phone, 
    ArrowRight, MapPin, Menu, X, Leaf, User
} from 'lucide-react';

export default function PublicLayout({ children }) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    // Scroll state for sticky header
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`min-h-screen bg-white font-sans text-text-main ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
            
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-100 hidden md:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex justify-between items-center text-sm text-text-main">
                    <div className="flex items-center gap-6">
                        <span className="font-heading font-medium tracking-wide">Welcome to AgriNutria Feed Optimization</span>
                        <div className="flex gap-4 text-primary">
                             <a href="#" className="hover:text-accent transition-colors"><Facebook size={16} /></a>
                             <a href="#" className="hover:text-accent transition-colors"><Twitter size={16} /></a>
                             <a href="#" className="hover:text-accent transition-colors"><Instagram size={16} /></a>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2 font-medium">
                            <Mail size={16} className="text-accent" /> support@agrinutria.com
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                             <Clock size={16} className="text-accent" /> Mon - Sat 8:00 - 6:30
                        </span>
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-4 border-b border-gray-100'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link to="/">
                                <img src="/logo.png" alt="AgriNutria" className="h-12 w-auto" />
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-primary p-2">
                                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>

                        {/* Main Menu */}
                        <div className="hidden lg:flex items-center gap-8 font-bold font-heading text-primary uppercase tracking-wide text-sm">
                            <Link to="/" className="hover:text-accent transition-colors">{t('home') || 'Home'}</Link>
                            <Link to="/about" className="hover:text-accent transition-colors">{t('about_us') || 'About'}</Link>
                            <Link to="/register" className="hover:text-accent transition-colors">{t('formulator') || 'Formulator'}</Link>
                            <Link to="/services" className="hover:text-accent transition-colors">{t('services') || 'Services'}</Link>
                            <Link to="/contact" className="hover:text-accent transition-colors">{t('contact') || 'Contact'}</Link>
                        </div>

                        {/* Right Area */}
                        <div className="hidden lg:flex items-center gap-6">
                            <div className="w-px h-8 bg-gray-200"></div>
                            <Link to="/login" className="hover:text-accent transition-colors" title={t('log_in') || 'Login'}>
                                <User size={20} />
                            </Link>
                            <LanguageSwitcher />
                            <div className="hidden xl:flex items-center gap-4">
                                <div className="p-2 border border-accent/30 rounded-full">
                                    <Phone size={20} className="text-accent" />
                                </div>
                                <div className="leading-tight">
                                    <p className="text-xs text-gray-400 font-sans">{t('call_anytime') || 'Call Anytime'}</p>
                                    <p className="text-sm font-bold text-primary font-heading">666 888 0000</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-white border-t border-gray-100 overflow-hidden lg:hidden"
                        >
                            <div className="flex flex-col p-4 space-y-4 font-heading font-bold text-primary">
                                <Link to="/" className="hover:text-accent">{t('home') || 'Home'}</Link>
                                <Link to="/about" className="hover:text-accent">{t('about_us') || 'About'}</Link>
                                <Link to="/register" className="hover:text-accent">{t('formulator') || 'Formulator'}</Link>
                                <Link to="/services" className="hover:text-accent">{t('services') || 'Services'}</Link>
                                <Link to="/contact" className="hover:text-accent">{t('contact') || 'Contact'}</Link>
                                <Link to="/login" className="text-accent">{t('log_in')}</Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {children}

            {/* Footer */}
            <footer className="bg-primary text-white pt-24 pb-12 relative overflow-hidden">
                 {/* Decorative background leaf */}
                 <Leaf className="absolute -bottom-20 -right-20 text-white/5 w-96 h-96 rotate-12" />

                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                     <div className="grid md:grid-cols-4 gap-12 mb-16">
                         <div className="col-span-1 md:col-span-1">
                             <div className="flex items-center gap-2 mb-6">
                                 <Leaf className="text-accent" size={32} />
                                 <span className="text-2xl font-heading font-bold">AgriNutria</span>
                             </div>
                             <p className="text-gray-300 leading-relaxed mb-8">
                                 {t('footer_desc') || 'Empowering farmers with precision nutrition technology.'}
                             </p>
                             <div className="flex gap-4">
                                 <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"><Facebook size={18} /></a>
                                 <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"><Twitter size={18} /></a>
                                 <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"><Instagram size={18} /></a>
                             </div>
                         </div>
                         
                         <div>
                             <h4 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
                                 <span className="w-1 h-6 bg-accent block"></span> {t('explore') || 'Explore'}
                             </h4>
                             <ul className="space-y-4 text-gray-300">
                                 <li><Link to="/about" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-accent" /> {t('about_us') || 'About'}</Link></li>
                                 <li><Link to="/services" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-accent" /> {t('services') || 'Services'}</Link></li>
                                 <li><Link to="/projects" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-accent" /> {t('projects') || 'Projects'}</Link></li>
                             </ul>
                         </div>

                          <div>
                             <h4 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
                                 <span className="w-1 h-6 bg-accent block"></span> {t('contact') || 'Contact'}
                             </h4>
                             <ul className="space-y-4 text-gray-300">
                                 <li className="flex items-start gap-3">
                                     <MapPin size={20} className="text-accent mt-1" />
                                     <div>
                                         666 888 0000 <br />
                                         80 Broklyn Golden Street, USA
                                     </div>
                                 </li>
                                 <li className="flex items-center gap-3">
                                     <Mail size={20} className="text-accent" />
                                     needhelp@company.com
                                 </li>
                                 <li className="flex items-center gap-3">
                                     <Clock size={20} className="text-accent" />
                                     Mon - Sat 8:00 - 6:30
                                 </li>
                             </ul>
                         </div>
                         
                         <div>
                             <h4 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
                                 <span className="w-1 h-6 bg-accent block"></span> {t('newsletter') || 'Newsletter'}
                             </h4>
                             <p className="text-gray-300 mb-6">{t('subscribe_desc') || 'Subscribe to get latest news and updates.'}</p>
                             <div className="relative">
                                 <input type="email" placeholder={t('email_placeholder') || 'Email Address'} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-accent text-white placeholder-gray-500" />
                                 <button className="absolute right-2 top-2 w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-primary hover:bg-white transition-colors">
                                     <ArrowRight size={18} />
                                 </button>
                             </div>
                         </div>
                     </div>
                     
                     <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm font-medium">
                         &copy; 2025 AgriNutria. {t('all_rights_reserved') || 'All Rights Reserved.'}
                     </div>
                 </div>
            </footer>
        </div>
    );
}
