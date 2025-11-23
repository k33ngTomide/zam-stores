import React, { createContext, useContext, useState, useEffect } from 'react';
// IMPORT the dedicated API functions from the utility file
import { loginUser, registerUser } from '../utils/api'; 

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedToken = localStorage.getItem('userToken');
            const storedUserData = localStorage.getItem('userData');
            
            if (storedToken && storedUserData) {
                try {
                    const parsedUser = JSON.parse(storedUserData);
                    setUser(parsedUser);
                    setToken(storedToken);
                } catch (e) {
                    console.error("Corrupted storage data:", e);
                    localStorage.removeItem('userToken');
                    localStorage.removeItem('userData');
                }
            }
        }
        setLoading(false);
    }, []);

    // --- 2. Registration Logic (Using api.js) ---
    const register = async (formData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await registerUser(formData); 
            
            return response;
        } catch (err) {
            console.error('Registration Error:', err.message);
            setError(err.message);
            throw err; // Throw error for component to handle
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials) => {
        setLoading(true);
        setError(null);
        try {
            const { user: userData, token: userToken } = await loginUser(credentials);

            localStorage.setItem('userToken', userToken);
            localStorage.setItem('userData', JSON.stringify(userData));
            
            setUser(userData);
            setToken(userToken);
            
            return userData; 
        } catch (err) {
            console.error('Login Error:', err.message);
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // --- 4. Logout Logic ---
    const logout = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('userData');
        setUser(null);
        setToken(null);
    };

    const value = {
        user,
        token,
        loading,
        error,
        login,
        logout,
        register,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false, 
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading Auth...</div>;
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};