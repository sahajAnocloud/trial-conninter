'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface User {
    uid: string;
    name?: string;
    email?: string;
    phone?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    token: string | null;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    token: null,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Read token from localStorage (set by AuthPage on login/signup)
        const storedToken = localStorage.getItem('conninter_token');

        if (storedToken) {
            setToken(storedToken);

            // Try to decode the JWT payload to get user info
            try {
                const payload = JSON.parse(atob(storedToken.split('.')[1]));
                setUser({
                    uid: payload.id || payload.uid || 'user',
                    name: payload.name,
                    email: payload.email,
                    phone: payload.phone,
                });
            } catch {
                // Token exists but not a valid JWT (e.g. dev token) — still treat as logged in
                setUser({ uid: 'user' });
            }
        }
        // If no token → user stays null → Navbar shows Sign In / Get Started

        setLoading(false);
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, token }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

