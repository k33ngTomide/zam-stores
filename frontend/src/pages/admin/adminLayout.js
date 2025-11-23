import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, ShoppingBag, LogOut, Users, Menu, X } from 'lucide-react';

export const AdminLayout = ({ children }) => {
    const { isAuthenticated, isAdmin, loading, logout } = useAuth();
    const router = useRouter();
    // New state for controlling mobile sidebar visibility
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); 

    if (loading) {
        return <div className="text-center p-8">Loading authorization...</div>;
    }

    if (!isAuthenticated || !isAdmin) {
        router.push('/auth');
        return <div className="text-center p-8 text-red-500">Access Denied. Redirecting...</div>;
    }

    return (
        // Changed overall layout to handle mobile views
        <div className="flex flex-col md:flex-row h-screen bg-gray-100">

            {/* --- Mobile Header and Toggle Button --- */}
            <div className="md:hidden bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">
                <div className="text-xl font-bold">
                    <span className="text-pink-500">Zam</span>Admin
                </div>
                <button 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="p-1 rounded-md text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                    {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* --- Sidebar (Hidden on mobile by default, toggled open, always visible on md+) --- */}
            <aside 
                className={`
                    w-64 bg-gray-800 text-white flex-shrink-0 flex-col z-20 
                    md:flex ${isSidebarOpen ? 'flex absolute inset-y-0 left-0 shadow-2xl' : 'hidden'}
                `}
            >
                {/* Desktop Header */}
                <div className="hidden md:block p-6 text-2xl font-bold border-b border-gray-700">
                    <span className="text-pink-500">Zam</span>Admin
                </div>
                
                {/* Navigation Links */}
                <nav className="flex-grow p-4 space-y-2">
                    <Link 
                        href="/admin/dashboard" 
                        onClick={() => setIsSidebarOpen(false)} // Close on click
                        className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150"
                    >
                        <LayoutDashboard size={20} className="mr-3" /> Dashboard
                    </Link>
                    <Link 
                        href="/admin/products" 
                        onClick={() => setIsSidebarOpen(false)} // Close on click
                        className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150"
                    >
                        <ShoppingBag size={20} className="mr-3" /> Products
                    </Link>
                    <Link 
                        href="/admin/users" 
                        onClick={() => setIsSidebarOpen(false)} // Close on click
                        className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150"
                    >
                        <Users size={20} className="mr-3" /> Users
                    </Link>
                </nav>
                
                {/* Logout Button */}
                <div className="p-4 border-t border-gray-700">
                    <button 
                        onClick={() => { logout(); router.push('/auth'); }}
                        className="w-full flex items-center p-3 rounded-lg text-red-400 hover:bg-gray-700 transition duration-150"
                    >
                        <LogOut size={20} className="mr-3" /> Logout
                    </button>
                </div>
            </aside>
            
            {/* --- Main Content --- */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                {children}
            </main>
        </div>
    );
};