import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { 
    LayoutDashboard, FlaskConical, Beaker, LogOut, 
    User, Settings, ChevronDown, Menu as MenuIcon, Bell
} from 'lucide-react';

export default function Layout({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-surface font-sans text-text-main">
            
            {/* Top Navigation Bar */}
            <nav className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        
                        {/* Left Side: Logo & Main Links */}
                        <div className="flex items-center gap-12">
                            <Link to="/dashboard" className="flex items-center gap-2 group">
                                <img
                                    src="/logo.png"
                                    alt="AgriNutria"
                                    className="h-10 w-auto"
                                />
                                <span className="font-heading font-bold text-xl text-primary hidden md:block">AgriNutria</span>
                            </Link>
                            
                            {/* Desktop Nav */}
                            <div className="hidden md:flex items-center gap-1">
                                <NavLink to="/dashboard" active={isActive('/dashboard')} icon={<LayoutDashboard size={18} />}>
                                    {t('dashboard')}
                                </NavLink>
                                <NavLink to="/formulator" active={isActive('/formulator')} icon={<FlaskConical size={18} />}>
                                    {t('formulator')}
                                </NavLink>
                                <NavLink to="/my-formulations" active={isActive('/my-formulations')} icon={<Beaker size={18} />}>
                                    {t('my_mixes')}
                                </NavLink>
                                
                                {user?.role === 'admin' && (
                                    <div className="relative group ml-2">
                                        <button className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 font-medium text-sm ${isActive('/admin') ? 'bg-accent/10 text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'}`}>
                                            <Settings size={18} />
                                            {t('admin')} 
                                            <ChevronDown size={14} />
                                        </button>
                                        <div className="absolute left-0 rtl:right-0 rtl:left-auto pt-2 hidden group-hover:block w-56 z-50">
                                            <div className="bg-white shadow-xl rounded-xl border border-gray-100 p-2 animate-in fade-in slide-in-from-top-2">
                                                <Link to="/admin/animals" className="block px-4 py-3 rounded-lg hover:bg-green-50 hover:text-green-700 transition-colors text-sm font-medium">
                                                    {t('manage_animals')}
                                                </Link>
                                                <Link to="/admin/ingredients" className="block px-4 py-3 rounded-lg hover:bg-green-50 hover:text-green-700 transition-colors text-sm font-medium">
                                                    {t('manage_ingredients')}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Side: User Profile & Actions */}
                        <div className="flex items-center gap-6">
                            <LanguageSwitcher />
                            
                            {/* Notifications Placeholder */}
                            <button className="relative text-gray-400 hover:text-primary transition-colors">
                                <Bell size={20} />
                                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>

                            <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

                            <div className="flex items-center gap-4">
                                <div className="text-right hidden sm:block rtl:text-left leading-tight">
                                    <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-0.5">{user?.role === 'admin' ? 'Administrator' : t('operator')}</p>
                                    <p className="text-primary text-sm font-heading font-bold">{user?.name}</p>
                                </div>
                                
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-primary font-bold border-2 border-white shadow-sm">
                                        {user?.name?.charAt(0) || <User size={20} />}
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                                        title={t('logout')}
                                    >
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}

function NavLink({ to, children, active, icon }) {
    return (
        <Link 
            to={to} 
            className={`
                relative px-4 py-2.5 rounded-xl transition-all duration-300 font-medium text-sm flex items-center gap-2
                ${active 
                    ? 'bg-primary text-white shadow-md shadow-green-900/10' 
                    : 'text-gray-600 hover:bg-green-50 hover:text-primary'
                }
            `}
        >
            {icon}
            {children}
        </Link>
    );
}
