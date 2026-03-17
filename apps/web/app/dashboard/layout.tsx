'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import styles from './layout.module.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) router.replace('/auth');
    }, [user, loading, router]);

    // ⚠️ IMPORTANT: Always render Navbar + main + Footer consistently on both
    // server and client to avoid hydration mismatch (removeChild error).
    // Auth guards are placed INSIDE main, never at the layout return level.
    return (
        <>
            <Navbar />
            <main className={styles.main} style={{ paddingTop: '80px', minHeight: '80vh' }}>
                {loading ? (
                    <div className={styles.loading}>
                        <div className={styles.spinner} />
                        <span>Loading your dashboard…</span>
                    </div>
                ) : !user ? (
                    <div className={styles.loading}>
                        <div className={styles.spinner} />
                        <span>Redirecting…</span>
                    </div>
                ) : (
                    children
                )}
            </main>
            <Footer />
        </>
    );
}
