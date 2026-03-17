'use client';

import { useState, useEffect } from 'react';
import styles from './HcpAvailability.module.css';
import { useAuth } from '@/context/AuthContext';

interface HcpSlot {
    id: number;
    hospital_id: number;
    department: string;
    hcp_name: string;
    available_date: string;
    available_time: string;
    created_at: string;
}

export default function HcpAvailability() {
    const { user } = useAuth();
    const [slots, setSlots] = useState<HcpSlot[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchSlots();
    }, []);

    const fetchSlots = async () => {
        try {
            const res = await fetch('/api/hcp-availability');
            if (!res.ok) throw new Error('Failed to fetch slots');
            const data = await res.json();
            setSlots(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    };

    const requestMeeting = async (slot: HcpSlot) => {
        try {
            const res = await fetch('/api/meeting-requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    hcp_id: slot.id,
                    user_name: user?.name || 'Guest User',
                    user_email: user?.email || '',
                    user_phone: user?.phone || '',
                    meeting_with: slot.hcp_name,
                    requested_date: slot.available_date,
                    requested_time: slot.available_time,
                    contact_method: 'WhatsApp',
                    notes: 'Requested from HCP Availability page'
                })
            });
            if (!res.ok) throw new Error('Failed to request meeting');
            alert('Meeting request submitted successfully!');
        } catch (err) {
            alert('Failed to request meeting: ' + (err instanceof Error ? err.message : 'Unknown error'));
        }
    };

    if (loading) return <div className={styles.container}><p>Loading availability...</p></div>;
    if (error) return <div className={styles.container}><p className={styles.error}>Error: {error}</p></div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Available Specialists</h1>
            <p className={styles.subtitle}>Choose an expert and request a meeting instantly.</p>
            
            <div className={styles.grid}>
                {slots.map(slot => (
                    <div key={slot.id} className={styles.card}>
                        <h3>{slot.hcp_name}</h3>
                        <p>
                            <span>🏢</span>
                            <strong>{slot.department}</strong>
                        </p>
                        <p>
                            <span>📅</span>
                            {new Date(slot.available_date).toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                            })}
                        </p>
                        <p>
                            <span>⏰</span>
                            {slot.available_time}
                        </p>
                        <button onClick={() => requestMeeting(slot)} className={styles.btnRequest}>
                            Request Meeting
                        </button>
                    </div>
                ))}
            </div>
            
            {slots.length === 0 && (
                <div className={styles.emptyState}>
                    <h3>No specialists available right now</h3>
                    <p>Please check back later or contact support for assistance.</p>
                </div>
            )}
        </div>
    );
}