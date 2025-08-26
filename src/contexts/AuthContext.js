import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem('nh_token') || null);
    const [user, setUser] = useState(() => {
        const raw = localStorage.getItem('nh_user');
        return raw ? JSON.parse(raw) : null;
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (token) localStorage.setItem('nh_token', token); else localStorage.removeItem('nh_token');
    }, [token]);

    useEffect(() => {
        if (user) localStorage.setItem('nh_user', JSON.stringify(user)); else localStorage.removeItem('nh_user');
    }, [user]);

    const login = async (nextToken, nextUser) => {
        setToken(nextToken);
        setUser(nextUser);
    };

    const logout = () => {
        setToken(null);
        setUser(null);
    };

    const value = useMemo(() => ({ token, user, loading, login, logout, isAuthenticated: !!token }), [token, user, loading]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
