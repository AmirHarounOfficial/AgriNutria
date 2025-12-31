import React, { useState, useEffect } from 'react';
import api from '../../services/api';

export default function Dashboard() {
    const [stats, setStats] = useState({
        animals: 0,
        ingredients: 0,
        users: 0,
        formulations: 0
    });

    useEffect(() => {
        // Mock stats for now, or fetch if endpoint exists
        // api.get('/admin/stats').then(res => setStats(res.data));
        setStats({ animals: 6, ingredients: 29, users: 12, formulations: 45 });
    }, []);

    const StatCard = ({ title, value, color }) => (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium uppercase">{title}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
            </div>
            <div className={`h-12 w-12 rounded-full ${color} flex items-center justify-center text-white font-bold text-xl`}>
                {title.charAt(0)}
            </div>
        </div>
    );

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Animals" value={stats.animals} color="bg-blue-500" />
                <StatCard title="Ingredients" value={stats.ingredients} color="bg-green-500" />
                <StatCard title="Users" value={stats.users} color="bg-purple-500" />
                <StatCard title="Formulations" value={stats.formulations} color="bg-orange-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="font-bold text-lg mb-4">Recent Activity</h2>
                    <p className="text-gray-400 text-sm">No recent activity log available.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="font-bold text-lg mb-4">Quick Actions</h2>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm font-medium">
                            + Add Ingredient
                        </button>
                        <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm font-medium">
                            + Add Animal Subtype
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
