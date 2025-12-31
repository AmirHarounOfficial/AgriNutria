import React, { useState, useEffect } from 'react';
import { getAdminIngredients, createIngredient, deleteIngredient } from '../../services/adminService';

const NUTRIENTS = ['ME', 'protein', 'lysine', 'methionine', 'cystine', 'calcium', 'total_phosphorus', 'available_phosphorus'];

export default function AdminIngredients() {
    const [ingredients, setIngredients] = useState([]);
    const [form, setForm] = useState({
        name: '',
        category: '',
        default_price: '',
        nutrients: NUTRIENTS.reduce((acc, n) => ({ ...acc, [n]: '' }), {})
    });
    const [showForm, setShowForm] = useState(false);
    const [msg, setMsg] = useState('');

    const load = () => getAdminIngredients().then(setIngredients);
    useEffect(() => { load(); }, []);

    const handleAdd = async () => {
        if (!form.name || !form.default_price) return;
        try {
            const nutrientsPayload = Object.entries(form.nutrients)
                .filter(([_, v]) => v !== '' && v !== null)
                .map(([k, v]) => ({ nutrient_key: k, value: parseFloat(v) }));

            await createIngredient({
                ...form,
                default_price: parseFloat(form.default_price),
                nutrients: nutrientsPayload
            });
            setForm({
                name: '',
                category: '',
                default_price: '',
                nutrients: NUTRIENTS.reduce((acc, n) => ({ ...acc, [n]: '' }), {})
            });
            setMsg('Ingredient added successfully!');
            setShowForm(false);
            load();
            setTimeout(() => setMsg(''), 3000);
        } catch (e) {
            alert('Failed to add ingredient: ' + (e.response?.data?.message || e.message));
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this ingredient?')) return;
        try {
            await deleteIngredient(id);
            load();
        } catch (e) {
            alert('Failed to delete');
        }
    };

    const updateNutrient = (key, value) => {
        setForm(prev => ({
            ...prev,
            nutrients: { ...prev.nutrients, [key]: value }
        }));
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Ingredients Management</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    {showForm ? 'Cancel' : '+ Add Ingredient'}
                </button>
            </div>

            {msg && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{msg}</div>}

            {showForm && (
                <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-green-200">
                    <h2 className="text-lg font-bold mb-4 text-green-800">New Ingredient</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-semibold mb-1">Name</label>
                            <input className="w-full border p-2 rounded" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-1">Category</label>
                            <input className="w-full border p-2 rounded" placeholder="e.g. Energy" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-1">Price / Kg</label>
                            <input className="w-full border p-2 rounded" type="number" step="0.01" value={form.default_price} onChange={e => setForm({ ...form, default_price: e.target.value })} />
                        </div>
                    </div>

                    <h3 className="font-semibold text-gray-700 mb-2 border-b pb-1">Nutritional Values (per kg/%)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {NUTRIENTS.map(n => (
                            <div key={n}>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">{n.replace('_', ' ')}</label>
                                <input
                                    className="w-full border p-2 rounded text-sm"
                                    type="number"
                                    step="0.01"
                                    placeholder="0"
                                    value={form.nutrients[n]}
                                    onChange={e => updateNutrient(n, e.target.value)}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end">
                        <button className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700" onClick={handleAdd}>
                            Save Ingredient
                        </button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Category</th>
                            <th className="p-4 text-center">Protein %</th>
                            <th className="p-4 text-center">ME (Kcal)</th>
                            <th className="p-4 text-right">Price</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {ingredients.map(ing => (
                            <tr key={ing.id} className="hover:bg-gray-50">
                                <td className="p-4 font-semibold text-gray-800">{ing.name}</td>
                                <td className="p-4 text-gray-500">{ing.category}</td>
                                <td className="p-4 text-center">
                                    {ing.nutrients?.find(n => n.nutrient_key === 'protein')?.value || '-'}
                                </td>
                                <td className="p-4 text-center">
                                    {ing.nutrients?.find(n => n.nutrient_key === 'ME')?.value || '-'}
                                </td>
                                <td className="p-4 text-right font-mono">${ing.default_price}</td>
                                <td className="p-4 text-right">
                                    <button className="text-red-500 hover:text-red-700 font-medium" onClick={() => handleDelete(ing.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {ingredients.length === 0 && (
                            <tr><td colSpan="6" className="p-8 text-center text-gray-400">No ingredients found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
