import React from 'react';
import Link from 'next/link';
// Update import path to AdminLayout
import { AdminLayout } from './adminLayout'; // Adjust path as needed
import { useAuth } from '../../context/AuthContext'; 

const AdminDashboardPage = () => {
    const { user } = useAuth();
    
    return (
        <AdminLayout>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Hello, {user?.name || 'Admin'}! 👋</h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
                Welcome to the Zam Store Admin Dashboard.
            </p>

            {/* Grid is already responsive using md:grid-cols-3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Dashboard Cards */}
                <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-pink-500">
                    <h3 className="text-lg font-semibold text-gray-700">Total Products</h3>
                    <p className="text-4xl font-bold text-gray-900 mt-2">120</p>
                    <Link href="/admin/products" className="text-sm text-pink-600 hover:text-pink-800 mt-4 block">
                        Manage Products →
                    </Link>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-green-500">
                    <h3 className="text-lg font-semibold text-gray-700">New Orders</h3>
                    <p className="text-4xl font-bold text-gray-900 mt-2">15</p>
                    <span className="text-sm text-green-600 mt-4 block">Last 24 hours</span>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-indigo-500">
                    <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
                    <p className="text-4xl font-bold text-gray-900 mt-2">850</p>
                    <Link href="/admin/users" className="text-sm text-indigo-600 hover:text-indigo-800 mt-4 block">
                        Manage Users →
                    </Link>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboardPage;