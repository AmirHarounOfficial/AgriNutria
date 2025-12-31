import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAnimals } from '../services/animalService';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Dashboard() {
    const [animals, setAnimals] = useState([]);
    const { user } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        getAnimals().then(setAnimals).catch(console.error);
    }, []);

    // Helper to get image for category
    const getCatImage = (name) => {
        const lower = name.toLowerCase();
        if (lower.includes('poultry') || lower.includes('chicken')) return '/images/cat-poultry.png';
        if (lower.includes('ruminant') || lower.includes('cattle') || lower.includes('cow')) return '/images/cat-livestock.png';
        if (lower.includes('swine') || lower.includes('pig')) return '/images/cat-swine.png';
        if (lower.includes('goat') || lower.includes('sheep')) return '/images/goat.png';
        return '/images/cat-livestock.png'; // Fallback
    };

    return (
        <div className="space-y-8">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative bg-green-900 rounded-3xl overflow-hidden shadow-xl text-white p-8 md:p-12 min-h-[300px] flex flex-col justify-end rtl:text-right"
            >
                <img src="/images/dash-banner.png" className="absolute inset-0 w-full h-full object-cover opacity-40 hover:scale-105 transition-transform duration-[20s]" alt="Farm Banner" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900 via-transparent to-transparent"></div>

                <div className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight">
                            {t('good_morning', { name: user?.name || 'Partner' })}
                        </h1>
                        <p className="text-green-100 text-lg max-w-xl">
                            {t('ready_to_formulate')}
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/formulator')}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-green-50 cursor-pointer group hover:border-green-500 transition-all text-left rtl:text-right"
                >
                    <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-2xl mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">🧪</div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">{t('new_formulation')}</h2>
                    <p className="text-gray-500 text-sm">{t('new_formulation_desc')}</p>
                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/my-formulations')}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-blue-50 cursor-pointer group hover:border-blue-500 transition-all text-left rtl:text-right"
                >
                    <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">📋</div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">{t('my_mixes')}</h2>
                    <p className="text-gray-500 text-sm">{t('my_formulations_desc')}</p>
                </motion.div>
            </div>

            {/* Animal Categories */}
            <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 ">
                    <span className="w-2 h-8 bg-green-500 rounded-full"></span>
                    {t('available_categories')}
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {animals.map((animal, idx) => (
                        <motion.div
                            key={animal.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * idx }}
                            whileHover={{ y: -5 }}
                            onClick={() => navigate('/formulator')}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-xl transition-all"
                        >
                            <div className="h-40 bg-gray-100 relative overflow-hidden">
                                <img src={getCatImage(animal.name)} alt={animal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <h4 className="absolute bottom-3 left-3 rtl:right-3 rtl:left-auto text-white font-bold text-lg">{animal.name}</h4>
                            </div>
                            <div className="p-4 text-left rtl:text-right">
                                <div className="flex flex-wrap gap-2">
                                    {animal.subtypes.slice(0, 3).map(sub => (
                                        <span key={sub.id} className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">
                                            {sub.name}
                                        </span>
                                    ))}
                                    {animal.subtypes.length > 3 && <span className="text-xs text-gray-400">+{animal.subtypes.length - 3} more</span>}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
