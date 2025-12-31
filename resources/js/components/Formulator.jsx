import React, { useState, useEffect } from 'react';
import { getAnimals } from '../services/animalService';
import { getIngredients } from '../services/ingredientService';
import { calculateFormulation, saveFormulation, downloadFormulationPdf } from '../services/formulationService';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Formulator() {
    const [step, setStep] = useState(1);
    const [animals, setAnimals] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubtype, setSelectedSubtype] = useState(null);
    const [ingredients, setIngredients] = useState([]);
    const [selectedIngredients, setSelectedIngredients] = useState([]);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);
    const [animalStats, setAnimalStats] = useState({
        body_weight: '',
        daily_gain: '',
        milk_yield: ''
    });
    const { t, i18n } = useTranslation();

    useEffect(() => {
        getAnimals().then(setAnimals);
        getIngredients().then(setIngredients);
    }, []);

    // Helper for images
    const getCatImage = (name) => {
        const lower = name.toLowerCase();
        if (lower.includes('poultry') || lower.includes('chicken')) return '/images/cat-poultry.png';
        if (lower.includes('ruminant') || lower.includes('cattle') || lower.includes('cow')) return '/images/cat-livestock.png';
        if (lower.includes('swine') || lower.includes('pig')) return '/images/cat-swine.png';
        if (lower.includes('goat') || lower.includes('sheep')) return '/images/goat.png'; // Fallback to livestock for now
        return '/images/cat-livestock.png';
    };

    const addIngredient = (id) => {
        if (!selectedIngredients.find(i => i.id === id)) {
            setSelectedIngredients([...selectedIngredients, { id, percentage: 0 }]);
        }
    };

    const removeIngredient = (id) => {
        setSelectedIngredients(selectedIngredients.filter(i => i.id !== id));
    };

    const updatePercentage = (id, value) => {
        setSelectedIngredients(selectedIngredients.map(i =>
            i.id === id ? { ...i, percentage: parseFloat(value) || 0 } : i
        ));
    };

    const autoBalance = () => {
        const count = selectedIngredients.length;
        if (count === 0) return;
        const equal = 100 / count;
        setSelectedIngredients(selectedIngredients.map(i => ({ ...i, percentage: equal })));
    };

    const handleCalculate = async () => {
        setError('');
        setLoading(true);
        try {
            const total = selectedIngredients.reduce((sum, i) => sum + i.percentage, 0);
            if (Math.abs(total - 100) > 0.01) throw new Error(t('must_equal_100'));

            const ingredientIds = selectedIngredients.map(i => i.id);
            const percentages = {};
            selectedIngredients.forEach(i => percentages[i.id] = i.percentage);

            const res = await calculateFormulation(
                selectedSubtype.id,
                ingredientIds,
                percentages,
                selectedCategory.is_ruminant ? animalStats : null
            );
            setResult(res);
            setStep(4);
        } catch (e) {
            setError(e.response?.data?.message || e.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOptimize = async () => {
        setError('');
        setLoading(true);
        try {
            const ingredientIds = selectedIngredients.map(i => i.id);
            const res = await calculateFormulation(
                selectedSubtype.id,
                ingredientIds,
                null,
                selectedCategory.is_ruminant ? animalStats : null
            );
            setResult(res);
            setStep(4);
        } catch (e) {
            setError(e.response?.data?.message || e.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!result) return;
        setLoading(true);
        try {
            await saveFormulation({
                animal_subtype_id: selectedSubtype.id,
                name: `${selectedSubtype.name} Formulation`,
                total_cost: result.total_cost_per_kg,
                items: result.mix.map(m => ({
                    ingredient_name: m.ingredient,
                    percentage: m.percentage,
                    weight_kg: m.weight_kg,
                    cost: m.cost
                })),
                nutritional_analysis: result.nutritional_analysis
            });
            setMsg(t('saved_success'));
        } catch (e) {
            setError(t('failed_save'));
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setStep(1);
        setSelectedCategory(null);
        setSelectedSubtype(null);
        setSelectedIngredients([]);
        setAnimalStats({ body_weight: '', daily_gain: '', milk_yield: '' });
        setResult(null);
        setError('');
        setMsg('');
    };

    const totalPercentage = selectedIngredients.reduce((sum, i) => sum + i.percentage, 0);
    const hasPercentages = selectedIngredients.some(i => i.percentage > 0);

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Progress Header */}
            <div className="flex items-center justify-between mb-8 ">
                <div className="rtl:text-right">
                    <h1 className="text-3xl font-bold text-gray-900">{t('feed_formulator')}</h1>
                    <p className="text-gray-500">{t('step')} {step}: {t(`step_${step}`)}</p>
                </div>
                <div className="flex items-center gap-4 ">
                    {[1, 2, 3, 4].map(s => (
                        <div key={s} className="flex items-center gap-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= s ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-gray-100 text-gray-400'}`}>
                                {s}
                            </div>
                            {s < 4 && <div className={`w-8 h-1 rounded flex-1 ${step > s ? 'bg-green-600' : 'bg-gray-100'}`}></div>}
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                    >
                        {!selectedCategory ? (
                            <>
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 rtl:text-right">{t('choose_animal')}</h2>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                    {animals.map(cat => (
                                        <motion.div
                                            key={cat.id}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setSelectedCategory(cat)}
                                            className="cursor-pointer group relative rounded-2xl overflow-hidden aspect-square shadow-md"
                                        >
                                            <img src={getCatImage(cat.name)} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                            <div className="absolute bottom-4 left-4 rtl:right-4 rtl:auto text-white rtl:text-right">
                                                <h3 className="font-bold text-xl">{cat.name}</h3>
                                                <p className="text-sm opacity-80">{cat.subtypes.length} Types</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <button onClick={() => setSelectedCategory(null)} className="text-gray-500 hover:text-green-600 font-medium mb-6 flex items-center gap-2 ">
                                    <span>←</span> {t('back_to_categories')}
                                </button>
                                <h3 className="text-2xl font-bold mb-6 text-gray-800 rtl:text-right">{t('select_type', { category: selectedCategory.name })} <span className="text-green-600"></span>:</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {selectedCategory.subtypes.map(sub => (
                                        <motion.div
                                            key={sub.id}
                                            whileHover={{ scale: 1.02, backgroundColor: '#f0fdf4', borderColor: '#22c55e' }}
                                            onClick={() => { setSelectedSubtype(sub); setStep(2); }}
                                            className="border-2 border-gray-100 p-6 rounded-xl cursor-pointer bg-white transition-all text-center"
                                        >
                                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🧬</div>
                                            <h4 className="font-bold text-lg text-gray-800">{sub.name}</h4>
                                            <p className="text-sm text-gray-500 mt-2">{t('standard_requirements')}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <button onClick={() => setStep(1)} className="text-gray-500 hover:text-green-600 font-medium flex items-center gap-2">← {t('back')}</button>
                            <h2 className="text-2xl font-bold text-gray-800 rtl:text-right">{t('choose_ingredients')}</h2>
                            <button 
                                onClick={() => setStep(3)} 
                                disabled={selectedIngredients.length === 0}
                                className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-50 bg-green-600 text-white px-8 py-2 rounded-full font-bold shadow-lg shadow-green-100 disabled:opacity-50"
                            >
                                {t('continue')} →
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {ingredients.map(ing => {
                                const isSelected = selectedIngredients.find(s => s.id === ing.id);
                                return (
                                    <motion.div
                                        key={ing.id}
                                        whileHover={{ y: -5 }}
                                        onClick={() => isSelected ? removeIngredient(ing.id) : addIngredient(ing.id)}
                                        className={`relative border-2 rounded-2xl overflow-hidden cursor-pointer transition-all ${isSelected ? 'border-green-500 bg-green-50/30 ring-4 ring-green-100' : 'border-gray-100 bg-white hover:border-green-200'}`}
                                    >
                                        <div className="aspect-video relative overflow-hidden bg-gray-100">
                                            {ing.image ? (
                                                <img src={ing.image} alt={ing.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-4xl">🌾</div>
                                            )}
                                            <div className="absolute top-2 right-2">
                                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'bg-green-500 border-green-500 text-white' : 'bg-white/80 border-gray-300'}`}>
                                                    {isSelected && '✓'}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold text-gray-800 mb-1">{ing.name}</h3>
                                            <p className="text-xs text-gray-500 mb-3">{ing.category} • ${ing.default_price}/kg</p>
                                            <div className="grid grid-cols-2 gap-2">
                                                {ing.nutrients?.slice(0, 4).map(n => (
                                                    <div key={n.nutrient_key} className="bg-gray-50 p-1.5 rounded-lg text-center">
                                                        <p className="text-[10px] text-gray-400 uppercase font-bold">{n.nutrient_key}</p>
                                                        <p className="text-xs font-black text-gray-700">{Number(n.value).toFixed(2)}{n.unit}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                    >
                        <div className="flex justify-between items-center mb-6 ">
                            <div className="flex items-center gap-4 ">
                                <button onClick={() => setStep(2)} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">←</button>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                        {t('configure_mix')} <span className="text-green-600">for {selectedSubtype?.name}</span>
                                    </h2>
                                </div>
                            </div>
                        </div>

                        {selectedCategory?.is_ruminant && (
                            <div className="mb-6 p-4 bg-amber-50 rounded-2xl border border-amber-200">
                                <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
                                    <span>⚖️</span> {t('advanced_ruminant_inputs')}
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-amber-700 mb-1">{t('body_weight_kg')}</label>
                                        <input
                                            type="number"
                                            value={animalStats.body_weight}
                                            onChange={e => setAnimalStats({ ...animalStats, body_weight: e.target.value })}
                                            className="w-full border border-amber-200 rounded-lg p-2 focus:ring-2 focus:ring-amber-500 outline-none"
                                            placeholder="e.g. 500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-amber-700 mb-1">{t('target_daily_gain_kg')}</label>
                                        <input
                                            type="number"
                                            value={animalStats.daily_gain}
                                            onChange={e => setAnimalStats({ ...animalStats, daily_gain: e.target.value })}
                                            className="w-full border border-amber-200 rounded-lg p-2 focus:ring-2 focus:ring-amber-500 outline-none"
                                            placeholder="e.g. 1.0"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-amber-700 mb-1">{t('milk_yield_l')}</label>
                                        <input
                                            type="number"
                                            value={animalStats.milk_yield}
                                            onChange={e => setAnimalStats({ ...animalStats, milk_yield: e.target.value })}
                                            className="w-full border border-amber-200 rounded-lg p-2 focus:ring-2 focus:ring-amber-500 outline-none"
                                            placeholder="e.g. 20"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="border border-green-200 rounded-2xl overflow-hidden flex flex-col bg-green-50/30 mb-8">
                            <div className="p-4 bg-green-100/50 border-b border-green-200 font-bold text-green-800 flex justify-between items-center ">
                                <span>{t('my_formulation_mix')}</span>
                                <button onClick={autoBalance} className="text-xs bg-white text-green-700 border border-green-200 px-3 py-1 rounded-full hover:bg-green-50">{t('auto_balance')}</button>
                            </div>
                            <div className="p-4 space-y-3">
                                {selectedIngredients.map(item => {
                                    const ing = ingredients.find(i => i.id === item.id);
                                    return (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            className="bg-white p-3 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                                    <img src={ing?.image} className="w-full h-full object-cover" />
                                                </div>
                                                <span className="font-bold text-gray-800">{ing?.name}</span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2 w-32">
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        value={item.percentage}
                                                        onChange={(e) => updatePercentage(item.id, e.target.value)}
                                                        className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none text-right"
                                                        placeholder="0"
                                                    />
                                                    <span className="text-gray-500 font-bold text-sm">%</span>
                                                </div>
                                                <button onClick={() => removeIngredient(item.id)} className="text-red-400 hover:text-red-600 text-sm">×</button>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                            <div className={`p-4 border-t border-gray-200 bg-white ${Math.abs(totalPercentage - 100) > 0.01 && hasPercentages ? 'text-red-600 bg-red-50' : 'text-green-700 bg-green-50'}`}>
                                <div className="flex justify-between font-bold text-lg ">
                                    <span>{t('total_composition')}</span>
                                    <span>{totalPercentage.toFixed(2)}%</span>
                                </div>
                                {Math.abs(totalPercentage - 100) > 0.01 && hasPercentages && <p className="text-xs mt-1 rtl:text-right">{t('must_equal_100')}</p>}
                            </div>
                        </div>

                        {error && <div className="mb-6 bg-red-100 text-red-700 p-4 rounded-xl border border-red-200 rtl:text-right">{error}</div>}

                        <div className="flex gap-4">
                            <button
                                onClick={handleOptimize}
                                disabled={selectedIngredients.length === 0 || loading}
                                className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-500 text-white p-4 rounded-xl font-bold shadow-lg shadow-yellow-200 hover:scale-[1.02] active:scale-95 transition-all text-lg flex items-center justify-center gap-2 "
                            >
                                {loading ? t('optimizing') : <>🤖 {t('ai_optimize')}</>}
                            </button>
                            <button
                                onClick={handleCalculate}
                                disabled={selectedIngredients.length === 0 || loading || !hasPercentages || Math.abs(totalPercentage - 100) > 0.01}
                                className="flex-1 bg-white border-2 border-green-600 text-green-700 p-4 rounded-xl font-bold hover:bg-green-50 transition-all text-lg disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {loading ? t('calculating') : t('calculate_mix')}
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 4 && result && (
                    <motion.div
                        key="step4"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                    >
                        {/* Results UI */}
                        <div className="flex justify-between items-start mb-8 ">
                            <div className="rtl:text-right">
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('optimization_complete')}</h2>
                                <p className="text-gray-500">{t('perfect_formula_msg')}</p>
                            </div>
                            <button onClick={reset} className="px-6 py-2 bg-gray-100 rounded-full font-bold text-gray-600 hover:bg-gray-200">{t('start_over')}</button>
                        </div>

                        <div className="bg-gradient-to-r from-green-700 to-green-600 rounded-2xl p-8 text-white mb-8 flex items-center justify-between shadow-lg shadow-green-200 ">
                            <div className="rtl:text-right">
                                <p className="text-green-100 font-medium mb-1">{t('target_animal')}</p>
                                <div className="flex items-center gap-3">
                                    <h3 className="text-3xl font-bold">{result.animal}</h3>
                                    {result.is_ruminant && (
                                        <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full border border-white/30">Ruminant Mode</span>
                                    )}
                                </div>
                            </div>
                            <div className="text-right rtl:text-left">
                                <p className="text-green-100 font-medium mb-1">{t('total_cost')}</p>
                                <h3 className="text-4xl font-extrabold">${result.total_cost_per_kg}<span className="text-lg font-normal opacity-80">/kg</span></h3>
                            </div>
                        </div>

                        {/* Ruminant Specific Stats */}
                        {result.is_ruminant && result.nutritional_analysis && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-center">
                                    <p className="text-amber-600 font-bold text-xs uppercase">TDN (Energy)</p>
                                    <p className="text-2xl font-black text-amber-800">{result.nutritional_analysis.tdn ? parseFloat(result.nutritional_analysis.tdn).toFixed(1) : '-'}%</p>
                                    <p className="text-xs text-amber-500">Target: {result.target_nutrients?.tdn || '-'}</p>
                                </div>
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
                                    <p className="text-blue-600 font-bold text-xs uppercase">Crude Protein</p>
                                    <p className="text-2xl font-black text-blue-800">{result.nutritional_analysis.protein ? parseFloat(result.nutritional_analysis.protein).toFixed(1) : '-'}%</p>
                                    <p className="text-xs text-blue-500">Target: {result.target_nutrients?.protein || '-'}</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-center">
                                    <p className="text-purple-600 font-bold text-xs uppercase">Calcium</p>
                                    <p className="text-2xl font-black text-purple-800">{result.nutritional_analysis.calcium ? parseFloat(result.nutritional_analysis.calcium).toFixed(2) : '-'}%</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-center">
                                    <p className="text-gray-600 font-bold text-xs uppercase">Dry Matter</p>
                                    <p className="text-2xl font-black text-gray-800">100%</p>
                                    <p className="text-xs text-gray-500">Basis</p>
                                </div>
                            </div>
                        )}

                        <div className="space-y-8">
                            {/* Ingredient Mix Table (Matrix style from PDF) */}
                            <div>
                                <h3 className="text-xl font-bold bg-gray-100 p-4 rounded-t-2xl border-x border-t border-gray-200 uppercase tracking-tight text-gray-600">{t('ingredient_mix')}</h3>
                                <div className="bg-white border-x border-b border-gray-200 rounded-b-2xl overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider">
                                            <tr>
                                                <th className="p-4 text-left rtl:text-right sticky left-0 bg-gray-50 min-w-[150px] shadow-sm">{t('ingredient')}</th>
                                                <th className="p-4 text-center min-w-[100px]">{t('percentage')}</th>
                                                <th className="p-4 text-center min-w-[120px]">{t('weight_1000kg')}</th>
                                                <th className="p-4 text-right rtl:text-left min-w-[100px]">{t('cost_estimate')}</th>
                                                {/* Dynamic Nutrient Headers */}
                                                {Object.keys(result.nutritional_analysis || {}).map(nutrient => (
                                                    <th key={nutrient} className="p-4 text-center min-w-[80px]">{nutrient}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {result.mix.map((item, idx) => (
                                                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                                                    <td className="p-4 font-bold text-gray-800 rtl:text-right sticky left-0 bg-white group-hover:bg-gray-50 shadow-sm">{item.ingredient}</td>
                                                    <td className="p-4 text-center">
                                                        <span className="bg-green-100 text-green-700 py-0.5 px-2 rounded-full font-bold text-xs">{item.percentage}%</span>
                                                    </td>
                                                    <td className="p-4 text-center text-gray-600">{item.weight_kg_as_fed ? parseFloat(item.weight_kg_as_fed).toFixed(2) : parseFloat(item.weight_kg).toFixed(2)} kg</td>
                                                    <td className="p-4 text-right font-medium text-gray-900 rtl:text-left">${item.cost.toFixed(2)}</td>
                                                    {/* Nutrition breakdown per ingredient */}
                                                    {Object.keys(result.nutritional_analysis || {}).map(nutrient => (
                                                        <td key={nutrient} className="p-4 text-center text-gray-500 italic">
                                                            {item.nutrients && item.nutrients[nutrient] ? ((item.nutrients[nutrient] * item.percentage) / 100).toFixed(2) : '0.00'}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                            <tr className="bg-gray-50 font-bold border-t-2 border-gray-200">
                                                <td className="p-4 sticky left-0 bg-gray-50 shadow-sm border-r border-gray-100">{t('total')}</td>
                                                <td className="p-4 text-center">100.00%</td>
                                                <td className="p-4 text-center">1000.00 kg</td>
                                                <td className="p-4 text-right rtl:text-left">${result.total_cost_per_kg}</td>
                                                {Object.keys(result.nutritional_analysis || {}).map(nutrient => (
                                                    <td key={nutrient} className="p-4 text-center text-green-700">
                                                        {(result.nutritional_analysis[nutrient] || 0).toFixed(2)}
                                                    </td>
                                                ))}
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Nutritional Analysis vs Requirements Table */}
                            <div>
                                <h3 className="text-xl font-bold bg-gray-100 p-4 rounded-t-2xl border-x border-t border-gray-200 uppercase tracking-tight text-gray-600">{t('nutritional_analysis_report')}</h3>
                                <div className="bg-white border-x border-b border-gray-200 rounded-b-2xl overflow-hidden">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-xs">
                                            <tr>
                                                <th className="p-4 text-left rtl:text-right">{t('nutrient')}</th>
                                                <th className="p-4 text-center">{t('value')}</th>
                                                <th className="p-4 text-center">{t('requirement')}</th>
                                                <th className="p-4 text-center">{t('status')}</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {(() => {
                                                const analysis = result.nutritional_analysis || {};
                                                const targets = result.target_nutrients || {};
                                                const allKeys = [...new Set([
                                                    ...Object.keys(analysis),
                                                    ...Object.keys(targets).map(k => k.replace(/(_min|_max)$/, ''))
                                                ])].sort();

                                                return allKeys.map(key => {
                                                    const val = analysis[key];
                                                    if (val === undefined && !targets[key] && !targets[`${key}_min`] && !targets[`${key}_max`]) return null;

                                                    const reqMin = targets[`${key}_min`] ?? targets[key] ?? null;
                                                    const reqMax = targets[`${key}_max`] ?? null;

                                                    let statusBadge = null;
                                                    if (reqMin !== null || reqMax !== null) {
                                                        const currentVal = val || 0;
                                                        if (reqMin !== null && currentVal < reqMin) {
                                                            statusBadge = <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">{t('low')}</span>;
                                                        } else if (reqMax !== null && currentVal > reqMax) {
                                                            statusBadge = <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">{t('high')}</span>;
                                                        } else {
                                                            statusBadge = <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">{t('perfect')}</span>;
                                                        }
                                                    }

                                                    let reqString = '-';
                                                    if (reqMin !== null && reqMax !== null) {
                                                        reqString = `${parseFloat(reqMin).toFixed(2)} - ${parseFloat(reqMax).toFixed(2)}`;
                                                    } else if (reqMin !== null) {
                                                        reqString = `> ${parseFloat(reqMin).toFixed(2)}`;
                                                    } else if (reqMax !== null) {
                                                        reqString = `< ${parseFloat(reqMax).toFixed(2)}`;
                                                    }

                                                    return (
                                                        <tr key={key} className="hover:bg-green-50/30 transition-colors">
                                                            <td className="p-4 font-bold text-gray-700 rtl:text-right">{key.replace(/_/g, ' ').toUpperCase()}</td>
                                                            <td className="p-4 text-center text-lg font-black text-gray-900">{(val || 0).toFixed(2)}</td>
                                                            <td className="p-4 text-center text-gray-500 font-medium">{reqString}</td>
                                                            <td className="p-4 text-center">{statusBadge || '-'}</td>
                                                        </tr>
                                                    );
                                                });
                                            })()}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4 ">
                            <button
                                onClick={handleSave}
                                disabled={loading}
                                className="flex-1 bg-green-600 text-white p-4 rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-green-700 transition-all flex items-center justify-center gap-2 disabled:opacity-75"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        {t('saving')}
                                    </>
                                ) : (
                                    t('save_to_dashboard')
                                )}
                            </button>
                            <button
                                onClick={async () => {
                                    setLoading(true);
                                    try {
                                        const blob = await downloadFormulationPdf({ 
                                            ...result, 
                                            locale: i18n.language,
                                            animal_stats: animalStats 
                                        });
                                        const url = window.URL.createObjectURL(new Blob([blob]));
                                        const link = document.createElement('a');
                                        link.href = url;
                                        link.setAttribute('download', `${result.animal}_Formulation.pdf`);
                                        document.body.appendChild(link);
                                        link.click();
                                        link.parentNode.removeChild(link);
                                    } catch (e) {
                                        setError('Failed to download PDF');
                                    } finally {
                                        setLoading(false);
                                    }
                                }}
                                disabled={loading}
                                className="flex-1 bg-gray-800 text-white p-4 rounded-xl font-bold shadow-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-2 disabled:opacity-75"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        {t('generating_pdf')}
                                    </>
                                ) : (
                                    <>📄 {t('download_pdf')}</>
                                )}
                            </button>
                        </div>
                        {msg && <p className="text-green-600 mt-4 text-center font-bold">{msg}</p>}

                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    );
}
