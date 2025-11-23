// frontend/src/pages/index.js
import React, { useState, useEffect } from 'react';
import Link from 'next/link'; 
import { useAuth } from '../context/AuthContext'; // FIX: Removed extra /src
import { useCart } from '../context/CartContext'; // FIX: Removed extra /src
import { getProducts } from '../utils/api';       // FIX: Removed extra /src
import ProductCard from '../components/ProductCard'; // FIX: Removed extra /src
import CartSidebar from '../components/CartSidebar'; // FIX: Removed extra /src
import { ShoppingCart, LogOut, LogIn } from 'lucide-react'; 

// --- Components ---
const Header = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const { totalItems } = useCart(); 

    return (
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-gray-800 tracking-wider">
            <Link href="/">
                <span className="cursor-pointer">ZAM <span className="text-pink-600">STORES</span></span>
            </Link>
          </h1>
          <nav className="hidden md:flex space-x-6 text-gray-600 font-medium">
            {/* FIX: Removed nested <a> tag */}
            <Link href="/" className="hover:text-pink-600 transition">Home</Link>
            <a href="#" className="hover:text-pink-600 transition">Bags</a>
            <a href="#" className="hover:text-pink-600 transition">Sale</a>
          </nav>
          <div className="flex items-center space-x-4">
            
            {isAuthenticated ? (
                // Authenticated View
                <>
                    <span className="text-sm font-semibold text-gray-700 hidden sm:block">
                        Welcome, {user.name.split(' ')[0]}
                    </span>
                    <button className="p-2 text-gray-600 hover:text-pink-600 rounded-full transition relative">
                        <ShoppingCart size={20} />
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">{totalItems}</span>
                    </button>
                    <button 
                        onClick={logout} 
                        className="flex items-center space-x-1 p-2 text-white bg-pink-600 rounded-lg hover:bg-pink-700 transition duration-300 shadow-md text-sm"
                        title="Logout"
                    >
                        <LogOut size={16} />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </>
            ) : (
                // Guest View
                <Link href="/auth" 
                      className="flex items-center space-x-1 p-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 shadow-md text-sm"
                > 
                    <LogIn size={16} />
                    <span className="hidden sm:inline">Login / Register</span>
                </Link>
            )}

          </div>
        </div>
      </header>
    );
};

const Footer = () => (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Zam Stores. All rights reserved.
      </div>
    </footer>
);

// --- Main Page Component ---
const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const authContext = useAuth(); 

    useEffect(() => {
        if (authContext.loading) return; 

        const fetchProductsData = async () => {
            setLoading(true);
            const data = await getProducts(); 
            setProducts(data);
            setLoading(false);
        };
        fetchProductsData();
    }, [authContext.loading]); 

    return (
        <div className="min-h-screen flex flex-col antialiased bg-gray-50">
            <Header /> 
            
            <main className="flex-grow">
                <section className="container mx-auto px-4 py-8">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Products</h2>
                        <p className="text-gray-500">Discover our newest collections.</p>
                    </div>

                    {loading || authContext.loading ? (
                        <div className="flex justify-center items-center h-40">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
                            <p className="ml-4 text-lg text-gray-600">Loading data...</p>
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center p-10 bg-white rounded-xl shadow-md">
                            <h3 className="text-xl font-semibold text-gray-700">No Products Found</h3>
                            <p className="text-gray-500 mt-2">Check if your Express server is running and connected to MongoDB.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <Footer />
            <CartSidebar /> 
        </div>
    );
};

export default HomePage;