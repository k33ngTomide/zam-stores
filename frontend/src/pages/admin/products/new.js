import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '../../../context/AuthContext';
import { addProduct } from '../../../utils/api'; 
import { PlusCircle, ArrowLeft } from 'lucide-react';

import {AdminLayout} from '../adminLayout'; 

const CATEGORIES = ['Bags', 'Jewelry', 'Clothes', 'Other Items'];

const AddProductPage = () => {
    const router = useRouter();
    const { token, isAuthenticated, isAdmin } = useAuth(); 
    
    const [formData, setFormData] = useState({
        name: '',
        category: CATEGORIES[0],
        price: '',
        description: '',
        imageUrl: 'https://placehold.co/400x300/E5E7EB/6B7280?text=Zam+Store',
        stock: 0,
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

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

        // Basic validation
        if (!formData.name || !formData.category || !formData.price || formData.stock === null) {
            setError('Please fill in all required fields (Name, Price, Category, and Stock).');
            setIsSubmitting(false);
            return;
        }
        
        if (!isAuthenticated || !isAdmin || !token) {
            setError('Authorization failed. Please log in as an administrator.');
            setIsSubmitting(false);
            router.push('/auth'); 
            return;
        }

        try {
            const productData = {
                ...formData,
                price: parseFloat(formData.price).toFixed(2),
                stock: parseInt(formData.stock),
            };
            
            const newProduct = await addProduct(productData, token);

            setSuccess(`Product "${newProduct.name}" created successfully!`);
            setError('');
            
            // Reset form after success
            setFormData({
                name: '',
                category: CATEGORIES[0],
                price: '',
                description: '',
                imageUrl: 'https://placehold.co/400x300/E5E7EB/6B7280?text=Zam+Store',
                stock: 0,
            });

        } catch (err) {
            console.error('Add Product Error:', err);
            setError(err.message || 'An error occurred while creating the product.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AdminLayout>
            {/* Adjusted padding for smaller screens */}
            <div className="max-w-4xl mx-auto bg-white p-4 sm:p-6 md:p-8 shadow-xl rounded-lg">
                
                {/* --- HEADER: Uses flex-col on small screens --- */}
                <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4 mb-6 space-y-2 sm:space-y-0">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                        <PlusCircle size={24} className="mr-3 text-green-600" />
                        Add New Product
                    </h1>
                    {/* Adjusted link for better mobile visibility */}
                    <Link href="/admin/products" className="flex items-center text-indigo-600 hover:text-indigo-800 transition text-sm sm:text-base">
                        <ArrowLeft size={16} className="mr-1" />
                        Back to Products List
                    </Link>
                </header>

                {(error || success) && (
                    <div className={`p-4 mb-6 rounded-lg ${error ? 'bg-red-100 text-red-700 border border-red-400' : 'bg-green-100 text-green-700 border border-green-400'}`}>
                        {error || success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Name and Category - Stacks on mobile */}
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
                    
                    {/* Price and Stock - Stacks on mobile */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (N) *</label>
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

                    {/* Image URL (Full width) */}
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

                    {/* Description (Full width) */}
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

                    {/* Submission Button (Full width) */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white transition duration-300 ${
                                isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
                            }`}
                        >
                            {isSubmitting ? (
                                'Adding Product...'
                            ) : (
                                <>
                                    <PlusCircle size={24} className="mr-2" /> Save New Product
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default AddProductPage;