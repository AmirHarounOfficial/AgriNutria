import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function AdminLayout({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;
    const linkClass = (path) => `block px-4 py-3 rounded-lg mb-1 transition-colors ${isActive(path) ? 'bg-green-700 text-white font-bold' : 'text-green-100 hover:bg-green-700 hover:text-white'}`;

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar Overlay for Mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 z-30 w-64 bg-green-800 text-white transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                md:relative md:translate-x-0
            `}>
                <div className="p-6 border-b border-green-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="Logo" className="h-8 w-8 bg-white rounded-full p-1" />
                        <span className="font-bold text-xl tracking-tight">AgriNutria</span>
                    </div>
                    {/* Close button for mobile */}
                    <button className="md:hidden text-green-200" onClick={() => setSidebarOpen(false)}>✕</button>
                </div>

                <nav className="p-4 mt-4 h-full overflow-y-auto pb-20">
                    <p className="px-4 text-xs font-semibold text-green-400 uppercase tracking-wider mb-2">Platform</p>
                    <Link to="/admin/dashboard" className={linkClass('/admin/dashboard')} onClick={() => setSidebarOpen(false)}>
                        Dashboard
                    </Link>

                    <p className="px-4 text-xs font-semibold text-green-400 uppercase tracking-wider mb-2 mt-6">Management</p>
                    <Link to="/admin/animals" className={linkClass('/admin/animals')} onClick={() => setSidebarOpen(false)}>
                        Animals & Requirements
                    </Link>
                    <Link to="/admin/ingredients" className={linkClass('/admin/ingredients')} onClick={() => setSidebarOpen(false)}>
                        Ingredients & Nutrients
                    </Link>
                    <Link to="/admin/formulations" className={linkClass('/admin/formulations')} onClick={() => setSidebarOpen(false)}>
                        User Formulations
                    </Link>

                    <p className="px-4 text-xs font-semibold text-green-400 uppercase tracking-wider mb-2 mt-6">System</p>
                    <Link to="/" className="block px-4 py-3 rounded-lg mb-1 text-green-100 hover:bg-green-700 hover:text-white transition-colors">
                        ← Back to App
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-lg text-red-200 hover:bg-red-900 transition-colors">
                        Logout
                    </button>
                </nav>

                <div className="absolute bottom-0 w-64 p-4 border-t border-green-700 bg-green-800">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center font-bold">
                            {user?.name?.charAt(0)}
                        </div>
                        <div className="text-sm">
                            <p className="font-semibold">{user?.name}</p>
                            <p className="text-xs text-green-300">Administrator</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full bg-green-800 text-white z-10 p-4 flex justify-between items-center shadow-md">
                <div className="flex items-center gap-3">
                    <button onClick={() => setSidebarOpen(true)} className="text-2xl">☰</button>
                    <span className="font-bold">AgriNutria Admin</span>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8 mt-16 md:mt-0 transition-all">
                {children}
            </main>
        </div>
    );
}
