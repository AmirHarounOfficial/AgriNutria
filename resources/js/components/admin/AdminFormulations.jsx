import React, { useState, useEffect } from 'react';
import api from '../../services/api';

export default function AdminFormulations() {
    const [formulations, setFormulations] = useState({ data: [] });
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        load(1);
    }, []);

    const load = (p) => {
        setLoading(true);
        api.get(`/admin/formulations?page=${p}`)
            .then(res => {
                setFormulations(res.data);
                setPage(p);
            })
            .catch(err => alert('Error loading formulations'))
            .finally(() => setLoading(false));
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">User Formulations History</h1>

            <div className="bg-white rounded shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4">Date</th>
                            <th className="p-4">User</th>
                            <th className="p-4">Animal</th>
                            <th className="p-4 text-center">Cost/Kg</th>
                            <th className="p-4 text-center">Status</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {loading ? (
                            <tr><td colSpan="6" className="p-8 text-center">Loading...</td></tr>
                        ) : formulations.data.length === 0 ? (
                            <tr><td colSpan="6" className="p-8 text-center text-gray-500">No formulations found.</td></tr>
                        ) : (
                            formulations.data.map(f => (
                                <tr key={f.id} className="hover:bg-gray-50">
                                    <td className="p-4 text-sm">{new Date(f.created_at).toLocaleString()}</td>
                                    <td className="p-4 font-medium">{f.user?.name || 'Unknown'}</td>
                                    <td className="p-4 text-gray-600">{f.animal_subtype?.name}</td>
                                    <td className="p-4 text-center font-mono">${f.total_cost_per_kg}</td>
                                    <td className="p-4 text-center">
                                        <span className={`px-2 py-1 rounded text-xs border ${f.optimization_mode === 'automatic' ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                                            {f.optimization_mode === 'automatic' ? 'Auto LP' : 'Manual'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">
                                        <button className="text-blue-600 text-sm hover:underline">View Details</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            {formulations.last_page > 1 && (
                <div className="flex justify-center mt-6 gap-2">
                    <button
                        disabled={page === 1}
                        onClick={() => load(page - 1)}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="px-3 py-1">Page {page} of {formulations.last_page}</span>
                    <button
                        disabled={page === formulations.last_page}
                        onClick={() => load(page + 1)}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}
