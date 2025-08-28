// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['x-auth-token'] = token;
            localStorage.setItem('token', token);
            setIsAuthenticated(true);
        } else {
            delete axios.defaults.headers.common['x-auth-token'];
            localStorage.removeItem('token');
            setIsAuthenticated(false);
        }
    }, [token]);

    const login = async (email, password) => {
        const res = await axios.post('https://my-todo-app-api.onrender.com/api/auth/login', { email, password });
        setToken(res.data.token);
    };

    const register = async (name, email, password) => {
        const res = await axios.post('https://my-todo-app-api.onrender.com/api/auth/register', { name, email, password });
        setToken(res.data.token);
    };

    const logout = () => {
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ token, isAuthenticated, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};