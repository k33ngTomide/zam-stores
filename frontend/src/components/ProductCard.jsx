// frontend/src/components/ProductCard.jsx
import React from 'react';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext'; 

const ProductCard = ({ product }) => {
    const { addItem } = useCart(); 

    const handleAddToCart = () => {
        addItem(product, 1);
        console.log(`Added 1 x ${product.name} to cart.`);
    };

    const imageUrl = product.imageUrl || `https://placehold.co/400x300/F472B6/FFFFFF?text=${encodeURIComponent(product.name)}`;

    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
            <Image
                src={imageUrl}
                alt={product.name}
                width={400}
                height={300}
                className="w-full h-48 object-cover"
                onError={(e) => {
                    const target = e.currentTarget || e.target;
                    if (target) {
                        target.onerror = null;
                        target.src = `https://placehold.co/400x300/F472B6/FFFFFF?text=Image+Not+Found`;
                    }
                }}
                priority
            />
            <div className="p-2">
                <h3 className="text-xl font-semibold text-gray-600 truncate mb-1" title={product.name}>
                    {product.name}
                </h3>
                <p className="text-pink-600 text-2xl font-bold mb-3">
                    <span className="font-light line-through">N</span>
                    {product.price ? product.price.toFixed(2) : 'N/A'}
                </p>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {product.description || 'No description available.'}
                </p>
                
                <button
                    className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-pink-600 hover:bg-pink-700 transition duration-150"
                    onClick={handleAddToCart} 
                >
                    <ShoppingCart size={18} className="mr-2" />
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;