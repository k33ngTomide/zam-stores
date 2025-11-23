import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { getProducts, deleteProduct } from '../../utils/api';
import { useAuth } from '../../context/AuthContext'; 
import { AdminLayout } from './adminLayout'; // Assuming this path is correct
import { Trash2, Edit3, DollarSign, Package } from 'lucide-react';

const AdminProductsPage = () => {
    const { token, isAuthenticated, isAdmin } = useAuth();
    const router = useRouter(); 

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleteError, setDeleteError] = useState(null); 

    const fetchAllProducts = async () => {
        if (!isAuthenticated || !isAdmin) {
            return; 
        }
        try {
            setLoading(true);
            const data = await getProducts();
            setProducts(data);
            setError(null);
        } catch (err) {
            console.error("Error fetching products:", err);
            setError('Failed to load products. Please check the network and API status.');
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated && isAdmin) {
            fetchAllProducts();
        }
    }, [isAuthenticated, isAdmin]); 

    const handleDelete = async (productId, productName) => {
        setDeleteError(null);
        if (!window.confirm(`Are you sure you want to permanently delete the product: ${productName}?`)) {
            return;
        }

        if (!token) {
            setDeleteError('Authorization token missing. Please re-login.');
            router.push('/auth');
            return;
        }

        try {
            setLoading(true);
            await deleteProduct(productId, token);
            setProducts(prevProducts => prevProducts.filter(p => p._id !== productId));
        } catch (err) {
            console.error('Delete Error:', err);
            setDeleteError(err.message || `Failed to delete ${productName}.`);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="container mx-auto p-4 text-center">
                    <p className="text-xl font-semibold text-indigo-600">Loading products...</p>
                </div>
            </AdminLayout>
        );
    }

    if (error) {
        return (
            <AdminLayout>
                <div className="container mx-auto p-4 text-center">
                    <p className="text-xl text-red-600 font-bold">{error}</p>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="container mx-auto p-2 sm:p-4 md:p-6">
                
                {/* --- HEADER: Adjusted for mobile stacking --- */}
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-3 sm:space-y-0">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">📦 Product Management</h1>
                    <Link
                        href="/admin/products/new"
                        className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 text-center"
                    >
                        ➕ New Product
                    </Link>
                </header>
                
                {/* Delete Error Message */}
                {deleteError && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm" role="alert">
                        {deleteError}
                    </div>
                )}
                
                {/* --- PRODUCTS CONTENT: Conditional View --- */}
                
                {products.length === 0 ? (
                    <div className="bg-white p-8 text-center rounded-lg shadow-xl">
                         <p className="text-gray-500 text-lg">No products found. Add a new one to get started!</p>
                    </div>
                ) : (
                    <>
                        {/* --- 1. DESKTOP/TABLET VIEW (Table) --- */}
                        <div className="hidden md:block bg-white shadow-xl rounded-lg overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {products.map((product) => (
                                        <tr key={product._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {product._id ? product._id.substring(0, 8) : 'N/A'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-700 font-semibold max-w-xs truncate">
                                                {product.name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                ${product.price ? parseFloat(product.price).toFixed(2) : '0.00'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {product.stock || 0}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-center space-x-2">
                                                <Link
                                                    href={`/admin/products/${product._id}/edit`} 
                                                    className="text-indigo-600 hover:text-indigo-900 transition duration-150 p-1"
                                                >
                                                    <Edit3 size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(product._id, product.name)} 
                                                    className="text-red-600 hover:text-red-900 transition duration-150 p-1"
                                                    disabled={loading} 
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* --- 2. MOBILE VIEW (Stacked Cards) --- */}
                        <div className="grid grid-cols-1 gap-4 md:hidden">
                            {products.map((product) => (
                                <div key={product._id} className="bg-white p-4 rounded-lg shadow-md border-l-4 border-pink-500">
                                    {/* Name and ID */}
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
                                        <p className="text-xs text-gray-500">ID: {product._id ? product._id.substring(0, 8) : 'N/A'}</p>
                                    </div>

                                    {/* Details */}
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <div className="flex items-center">
                                            <DollarSign size={16} className="text-green-500 mr-2" />
                                            <span>Price: **${parseFloat(product.price).toFixed(2)}**</span>
                                        </div>
                                        <div className="flex items-center">
                                            <Package size={16} className="text-blue-500 mr-2" />
                                            <span>Stock: **{product.stock || 0}** units</span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-4 flex justify-end space-x-3 border-t pt-3">
                                        <Link
                                            href={`/admin/products/${product._id}/edit`} 
                                            className="flex items-center text-indigo-600 hover:text-indigo-800 transition text-sm font-medium"
                                        >
                                            <Edit3 size={16} className="mr-1" /> Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(product._id, product.name)} 
                                            className="flex items-center text-red-600 hover:text-red-800 transition text-sm font-medium"
                                            disabled={loading} 
                                        >
                                            <Trash2 size={16} className="mr-1" /> Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminProductsPage;