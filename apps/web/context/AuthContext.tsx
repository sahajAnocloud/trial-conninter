'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface User {
    uid: string;
    phoneNumber?: string;
    displayName?: string;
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
        // Simple Mock Admin User for Local Development
        setUser({ uid: 'dev-admin-uid', phoneNumber: '+919999999999', displayName: 'Admin User' });
        setToken('dev-admin-token');
        localStorage.setItem('conninter_token', 'dev-admin-token');
        setLoading(false);
    }, []);

    const value = {
        user,
        loading,
        token,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

