import React, { useState, useEffect } from 'react';
import { getAdminAnimals, createCategory, deleteCategory, createSubtype, deleteSubtype, updateSubtypeRequirements } from '../../services/adminService';

const NUTRIENTS = ['ME', 'protein', 'lysine', 'methionine', 'cystine', 'calcium', 'total_phosphorus', 'available_phosphorus'];

export default function AdminAnimals() {
    const [animals, setAnimals] = useState([]);
    const [newCat, setNewCat] = useState('');
    const [newSub, setNewSub] = useState({ name: '', catId: '' });

    // Requirements Modal State
    const [selectedSubtype, setSelectedSubtype] = useState(null);
    const [reqForm, setReqForm] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [msg, setMsg] = useState('');

    const load = () => getAdminAnimals().then(setAnimals);
    useEffect(() => { load(); }, []);

    const handleAddCategory = async () => {
        if (!newCat) return;
        try {
            await createCategory({ name: newCat });
            setNewCat('');
            load();
        } catch (e) { alert('Error adding category'); }
    };

    const handleDeleteCategory = async (id) => {
        if (!confirm('Delete this category?')) return;
        await deleteCategory(id);
        load();
    };

    const handleAddSubtype = async () => {
        if (!newSub.name || !newSub.catId) return;
        await createSubtype({ animal_category_id: newSub.catId, name: newSub.name });
        setNewSub({ name: '', catId: '' });
        load();
    };

    const openRequirements = (subtype) => {
        setSelectedSubtype(subtype);
        // Find existing 'Standard' requirements values
        const standardReq = subtype.nutrient_requirements?.find(r => r.name === 'Standard');
        const values = {};
        NUTRIENTS.forEach(n => values[n] = '');

        if (standardReq && standardReq.values) {
            standardReq.values.forEach(v => {
                values[v.nutrient_key] = v.value;
            });
        }
        setReqForm(values);
        setShowModal(true);
    };

    const [loading, setLoading] = useState(false);

    const saveRequirements = async () => {
        if (!selectedSubtype) return;
        setLoading(true);
        try {
            await updateSubtypeRequirements(selectedSubtype.id, reqForm);
            setMsg('Requirements saved!');
            setTimeout(() => setMsg(''), 2000);
            setShowModal(false);
            load(); // Reload to get updated data
        } catch (e) {
            alert('Failed to save requirements');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Animal Management</h1>
            {msg && <div className="fixed top-4 right-4 bg-green-500 text-white p-3 rounded shadow z-50">{msg}</div>}

            {/* Modal for Requirements */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 bg-blur">
                    <div className="bg-white p-6 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4 text-green-800">
                            Requirements: {selectedSubtype?.name}
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            {NUTRIENTS.map(n => (
                                <div key={n}>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">{n.replace('_', ' ')}</label>
                                    <input
                                        type="number"
                                        className="border p-2 rounded w-full"
                                        value={reqForm[n]}
                                        onChange={e => setReqForm({ ...reqForm, [n]: e.target.value })}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded" disabled={loading}>Cancel</button>
                            <button
                                onClick={saveRequirements}
                                disabled={loading}
                                className="px-6 py-2 bg-green-600 text-white rounded font-bold hover:bg-green-700 flex items-center gap-2 disabled:opacity-75"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Saving...
                                    </>
                                ) : (
                                    'Save Requirements'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-3 text-gray-700">New Category</h3>
                    <div className="flex gap-2">
                        <input className="border p-2 rounded flex-1" placeholder="Name (e.g. Swine)" value={newCat} onChange={e => setNewCat(e.target.value)} />
                        <button className="bg-green-600 text-white px-4 rounded" onClick={handleAddCategory}>Add</button>
                    </div>
                </div>
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-3 text-gray-700">New Subtype</h3>
                    <div className="flex gap-2">
                        <select className="border p-2 rounded w-1/3" value={newSub.catId} onChange={e => setNewSub({ ...newSub, catId: e.target.value })}>
                            <option value="">Category</option>
                            {animals.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                        <input className="border p-2 rounded flex-1" placeholder="Subtype Name" value={newSub.name} onChange={e => setNewSub({ ...newSub, name: e.target.value })} />
                        <button className="bg-blue-600 text-white px-4 rounded" onClick={handleAddSubtype}>Add</button>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {animals.map(cat => (
                    <div key={cat.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
                        <div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-800">{cat.name}</h3>
                            <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-400 hover:text-red-600 text-sm">Delete Category</button>
                        </div>
                        <div className="p-4">
                            {cat.subtypes.length === 0 ? <p className="text-gray-400 text-sm italic">No subtypes.</p> : (
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="text-left text-gray-500 border-b">
                                            <th className="pb-2">Subtype</th>
                                            <th className="pb-2 text-center">Requirements</th>
                                            <th className="pb-2 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cat.subtypes.map(sub => (
                                            <tr key={sub.id} className="border-b last:border-0 hover:bg-gray-50">
                                                <td className="py-3 font-medium">{sub.name}</td>
                                                <td className="py-3 text-center">
                                                    <button
                                                        onClick={() => openRequirements(sub)}
                                                        className="text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1 rounded text-xs font-semibold"
                                                    >
                                                        Manage Requirements
                                                    </button>
                                                </td>
                                                <td className="py-3 text-right">
                                                    <button onClick={async () => { if (confirm('Delete?')) { await deleteSubtype(sub.id); load(); } }} className="text-red-400 hover:text-red-600">Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
