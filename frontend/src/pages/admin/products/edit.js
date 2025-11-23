import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '../../../context/AuthContext';
import { getProductById, updateProduct } from '../../../utils/api'; 
import { Edit3, ArrowLeft } from 'lucide-react';

import {AdminLayout} from '../adminLayout';

const CATEGORIES = ['Bags', 'Jewelry', 'Clothes', 'Other Items'];
const INITIAL_FORM_STATE = {
    name: '',
    category: CATEGORIES[0],
    price: '',
    description: '',
    imageUrl: '',
    stock: 0,
};

const EditProductPage = () => {
    const router = useRouter();
    const { id } = router.query; 
    const { token, isAuthenticated, isAdmin } = useAuth();
    
    const [formData, setFormData] = useState(INITIAL_FORM_STATE);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // --- Data Fetching Effect (No Change) ---
    useEffect(() => {
        if (!id) return; 

        const fetchProductData = async () => {
            if (!isAuthenticated || !isAdmin) {
                setError('Authorization required.');
                router.push('/auth');
                return;
            }

            try {
                setLoading(true);
                const product = await getProductById(id);
                
                setFormData({
                    name: product.name || '',
                    category: product.category || CATEGORIES[0],
                    price: product.price ? product.price.toString() : '', 
                    description: product.description || '',
                    imageUrl: product.imageUrl || '',
                    stock: product.stock || 0,
                });
                setError(null);
            } catch (err) {
                console.error('Fetch Error:', err);
                setError(err.message || 'Failed to load product data.');
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
    }, [id, isAuthenticated, isAdmin, router]);


    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: (type === 'number' && name !== 'price') ? parseInt(value) : (name === 'price' ? parseFloat(value) : value),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsSubmitting(true);

        if (!token) {
            setError('Authorization token missing. Redirecting to login.');
            router.push('/auth');
            return;
        }

        try {
            const productData = {
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock),
            };
            
            const updatedProduct = await updateProduct(id, productData, token);
            setSuccess(`Product "${updatedProduct.name}" updated successfully!`);
            
        } catch (err) {
            console.error('Update Product Error:', err);
            setError(err.message || 'An error occurred while updating the product.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // --- Loading and Error States (Simplified p-12 to p-6) ---
    if (loading) {
        return (
            <AdminLayout>
                <div className="text-center p-6 md:p-12">
                    <p className="text-xl font-semibold text-indigo-600">Loading product data...</p>
                </div>
            </AdminLayout>
        );
    }

    if (error && !isSubmitting) {
        return (
            <AdminLayout>
                <div className="p-4 sm:p-8 bg-white rounded-lg shadow-md max-w-xl mx-auto">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
                    <p className="text-gray-700">{error}</p>
                    <Link href="/admin/products" className="mt-4 inline-flex items-center text-indigo-600 hover:text-indigo-800 transition">
                        <ArrowLeft size={20} className="mr-1" />
                        Back to Product List
                    </Link>
                </div>
            </AdminLayout>
        );
    }
    
    // --- MAIN RENDER: Responsiveness focused on header and container padding ---
    return (
        <AdminLayout>
            <div className="max-w-4xl mx-auto bg-white p-4 sm:p-6 md:p-8 shadow-xl rounded-lg">
                
                {/* --- HEADER: Uses flex-col on small screens --- */}
                <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4 mb-6 space-y-2 sm:space-y-0">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 flex items-center">
                        <Edit3 size={24} className="mr-3 text-indigo-600" />
                        <span className='truncate max-w-[200px] sm:max-w-none'>Edit Product: {formData.name || id}</span>
                    </h1>
                    <Link href="/admin/products" className="flex items-center text-indigo-600 hover:text-indigo-800 transition text-sm sm:text-base">
                        <ArrowLeft size={16} className="mr-1" />
                        Back to List
                    </Link>
                </header>

                {(error || success) && (
                    <div className={`p-4 mb-6 rounded-lg ${error ? 'bg-red-100 text-red-700 border border-red-400' : 'bg-green-100 text-green-700 border border-green-400'}`}>
                        {error || success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Name and Category: Uses default grid-cols-1 on small, grid-cols-2 on md */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name *</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category *</label>
                            <select
                                name="category"
                                id="category"
                                required
                                value={formData.category}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    
                    {/* Price and Stock: Uses default grid-cols-1 on small, grid-cols-2 on md */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price ($) *</label>
                            <input
                                type="number"
                                name="price"
                                id="price"
                                required
                                min="0.01"
                                step="0.01"
                                value={formData.price}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="stock" className="block text-sm font-medium text-gray-700">Stock Quantity *</label>
                            <input
                                type="number"
                                name="stock"
                                id="stock"
                                required
                                min="0"
                                step="1"
                                value={formData.stock}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Image URL and Description remain full width on all screens */}
                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Image URL</label>
                        <input
                            type="url"
                            name="imageUrl"
                            id="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="e.g., https://example.com/image.jpg"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            name="description"
                            id="description"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            maxLength="500"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="A brief description of the product (max 500 characters)."
                        ></textarea>
                    </div>

                    {/* Submission Button is already full width w-full */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white transition duration-300 ${
                                isSubmitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                            }`}
                        >
                            {isSubmitting ? (
                                'Saving Changes...'
                            ) : (
                                <>
                                    <Edit3 size={24} className="mr-2" /> Update Product
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default EditProductPage;