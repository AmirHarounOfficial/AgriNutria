import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import Login from './Auth/Login';
import Register from './Auth/Register';
import Dashboard from './Dashboard';
import Formulator from './Formulator';
import MyFormulations from './MyFormulations';
import AdminAnimals from './admin/AdminAnimals';
import AdminIngredients from './admin/AdminIngredients';
import AdminFormulations from './admin/AdminFormulations';
import AdminDashboard from './admin/Dashboard';
import AdminLayout from './AdminLayout';
import LandingPage from './LandingPage';
import About from './About';
import Contact from './Contact';
import Services from './Services';
import Layout from './Layout';

import { PageLoader } from './Loader';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <PageLoader />;
    return user ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <PageLoader />;
    return user ? <Navigate to="/dashboard" /> : children;
};

const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <PageLoader />;
    if (!user) return <Navigate to="/login" />;
    if (user.role !== 'admin') return <Navigate to="/dashboard" />;
    return <AdminLayout>{children}</AdminLayout>;
};

export default function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                    <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                    <Route path="/formulator" element={<PrivateRoute><Formulator /></PrivateRoute>} />
                    <Route path="/my-formulations" element={<PrivateRoute><MyFormulations /></PrivateRoute>} />

                    {/* Admin Routes */}
                    <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                    <Route path="/admin/animals" element={<AdminRoute><AdminAnimals /></AdminRoute>} />
                    <Route path="/admin/ingredients" element={<AdminRoute><AdminIngredients /></AdminRoute>} />
                    <Route path="/admin/formulations" element={<AdminRoute><AdminFormulations /></AdminRoute>} />

                    <Route path="/about" element={<PublicRoute><About /></PublicRoute>} />
                    <Route path="/services" element={<PublicRoute><Services /></PublicRoute>} />
                    <Route path="/contact" element={<PublicRoute><Contact /></PublicRoute>} />
                    <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}
