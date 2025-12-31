import React, { useEffect, useState } from 'react';
import { getFormulations, downloadFormulationPdf } from '../services/formulationService';
import { PageLoader } from './Loader';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function MyFormulations() {
    const [formulations, setFormulations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [downloadingId, setDownloadingId] = useState(null);
    const { t } = useTranslation();

    useEffect(() => {
        getFormulations()
            .then(res => {
                // Sort by latest
                setFormulations(res.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const handleDownload = async (f) => {
        setDownloadingId(f.id);
        try {
            // Reconstruct payload for PDF service
            const payload = {
                animal: f.subtype?.name || 'Unknown Animal',
                total_cost_per_kg: parseFloat(f.total_cost),
                mix: f.items.map(i => ({
                    ingredient: i.ingredient_name,
                    percentage: parseFloat(i.percentage),
                    weight_kg: parseFloat(i.weight_kg),
                    cost: parseFloat(i.cost)
                })),
                nutritional_analysis: f.nutritional_analysis || {}, // Fallback if old data
                optimization_mode: 'Saved Formulation',
                target_nutrients: (() => {
                    const reqs = {};
                    if (f.subtype?.nutrient_requirements) {
                        f.subtype.nutrient_requirements.forEach(r => {
                            if (r.values) {
                                r.values.forEach(v => {
                                    reqs[v.nutrient_key] = v.value;
                                });
                            }
                        });
                    }
                    return reqs;
                })()
            };

            const blob = await downloadFormulationPdf(payload);
            const url = window.URL.createObjectURL(new Blob([blob]));
            const link = document.createElement('a');
            const date = new Date(f.created_at).toISOString().split('T')[0];
            link.href = url;
            link.setAttribute('download', `${f.name.replace(/\s+/g, '_')}_${date}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
        } catch (e) {
            console.error("Download failed", e);
            alert("Failed to download PDF. Please try again.");
        } finally {
            setDownloadingId(null);
        }
    };

    if (loading) return <PageLoader />;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-10 rtl:flex-row-reverse">
                <div className="rtl:text-right">
                    <h1 className="text-3xl font-bold text-green-900">{t('my_formulation_library')}</h1>
                    <p className="text-gray-500 mt-1">{t('manage_export_recipes')}</p>
                </div>
                <div className="hidden sm:block">
                    <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold text-sm">
                        Total: {formulations.length} Records
                    </span>
                </div>
            </div>

            {formulations.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-16 rounded-3xl shadow-sm border border-dashed border-gray-300 text-center"
                >
                    <div className="text-6xl mb-6">📂</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('no_formulations')}</h2>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">{t('no_formulations_msg')}</p>
                    <a href="/formulator" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-200">
                        {t('create_formulation')}
                    </a>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {formulations.map((f, idx) => (
                        <motion.div
                            key={f.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group relative"
                        >
                            {/* Card Header (Animal Type) */}
                            <div className="h-24 bg-gradient-to-r from-green-50 to-emerald-50 p-6 relative overflow-hidden rtl:text-right">
                                <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto p-4 opacity-10 font-black text-6xl text-green-900 select-none pointer-events-none">
                                    {f.subtype?.name ? f.subtype.name.substring(0, 2).toUpperCase() : 'NA'}
                                </div>
                                <h3 className="font-bold text-xl text-gray-900 relative z-10 truncate">{f.name}</h3>
                                <p className="text-sm text-green-700 font-medium relative z-10">{f.subtype?.name || 'Custom Mix'}</p>
                            </div>

                            {/* Card Body */}
                            <div className="p-6 flex-1 flex flex-col rtl:text-right">
                                <div className="flex justify-between items-end mb-6 rtl:flex-row-reverse">
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">{t('cost_efficiency')}</p>
                                        <div className="text-3xl font-extrabold text-green-700">
                                            ${parseFloat(f.total_cost).toFixed(4)}
                                            <span className="text-sm font-medium text-gray-400 ml-1">/kg</span>
                                        </div>
                                    </div>
                                    <div className="text-right rtl:text-left">
                                        <p className="text-xs text-gray-400">{new Date(f.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                {/* Ingredients Preview */}
                                <div className="space-y-3 mb-6 flex-1">
                                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">{t('key_ingredients')}</p>
                                    {f.items.slice(0, 3).map((item, i) => (
                                        <div key={i} className="flex justify-between items-center text-sm rtl:flex-row-reverse">
                                            <span className="text-gray-700 font-medium truncate w-3/4">{item.ingredient_name}</span>
                                            <span className="text-gray-400">{parseFloat(item.percentage).toFixed(1)}%</span>
                                        </div>
                                    ))}
                                    {f.items.length > 3 && (
                                        <p className="text-xs text-center text-green-600 font-bold mt-2">
                                            {t('more_ingredients', { count: f.items.length - 3 })}
                                        </p>
                                    )}
                                </div>

                                {/* Action Button */}
                                <button
                                    onClick={() => handleDownload(f)}
                                    disabled={downloadingId === f.id}
                                    className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-70 disabled:cursor-wait"
                                >
                                    {downloadingId === f.id ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            {t('generating')}
                                        </>
                                    ) : (
                                        <>📄 {t('re_download_pdf')}</>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
