import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, LogIn, UserPlus } from 'lucide-react';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false); // Changed name from 'loading' for clarity
    
    const { login, register, isAuthenticated, isAdmin } = useAuth(); 
    const router = useRouter(); 

    useEffect(() => {
        if (isAuthenticated) {
            router.push(isAdmin ? '/admin/dashboard' : '/');
        }
    }, [isAuthenticated, isAdmin, router]);

    const handleRegistration = async () => {
        await register({ name, email, password });
        alert('Registration successful! Please sign in.');
        setIsLogin(true); // Switch to login view after successful registration
    };

    const handleLogin = async () => {
        // login() now returns the user object on success or throws an error
        const loggedInUser = await login({ email, password });
        
        // Role-based redirection upon successful login
        if (loggedInUser.isAdmin) {
            router.push('/admin/dashboard'); 
        } else {
            router.push('/'); 
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        if (!email || !password || (!isLogin && !name)) {
            setError('Please fill in all required fields.');
            setIsSubmitting(false);
            return;
        }

        try {
            if (isLogin) {
                await handleLogin();
            } else {
                await handleRegistration();
            }
        } catch (err) {
            // Context functions throw the error, so we catch it here and display the message.
            console.error('Auth Error:', err);
            setError(err.message || `Failed to ${isLogin ? 'log in' : 'register'}. Please try again.`);
        } finally {
            setIsSubmitting(false);
        }
    };

    // ... (The rest of your JSX remains the same, but update all 'loading' references to 'isSubmitting')

    if (isAuthenticated) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-lg text-gray-600">Redirecting...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h1>
                <p className="text-center text-gray-500 mb-8">
                    {isLogin ? 'Sign in to access your dashboard or orders.' : 'Start managing your store today.'}
                </p>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Full Name</label>
                            <div className="relative">
                                <User size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400" />
                                <input
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500 transition"
                                    placeholder="Your Name"
                                    required={!isLogin}
                                    disabled={isSubmitting} // Use isSubmitting
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email Address</label>
                        <div className="relative">
                            <Mail size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400" />
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500 transition"
                                placeholder="you@example.com"
                                required
                                disabled={isSubmitting} // Use isSubmitting
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
                        <div className="relative">
                            <Lock size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400" />
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500 transition"
                                placeholder="********"
                                required
                                disabled={isSubmitting} // Use isSubmitting
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-md text-white bg-pink-600 hover:bg-pink-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                        disabled={isSubmitting} // Use isSubmitting
                    >
                        {isSubmitting ? (
                            <span className="animate-spin h-5 w-5 border-b-2 border-white rounded-full"></span>
                        ) : isLogin ? (
                            <><LogIn size={20} className="mr-2" /> Sign In</>
                        ) : (
                            <><UserPlus size={20} className="mr-2" /> Register</>
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm font-medium text-pink-600 hover:text-pink-700 transition"
                        disabled={isSubmitting} // Use isSubmitting
                    >
                        {isLogin ? "Need an account? Register here." : "Already have an account? Sign in."}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;