'use client';

import { useState, useEffect } from 'react';
import styles from './BookingForm.module.css';
import { useAuth } from '@/context/AuthContext';

interface BookingFormProps {
    hospitalName: string;
    onClose: () => void;
}

export default function BookingForm({ hospitalName, onClose }: BookingFormProps) {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        visitType: 'In-Person',
        department: '',
        date: '',
        message: ''
    });

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || prev.name,
                email: user.email || prev.email,
                phone: user.phone || prev.phone
            }));
        }
    }, [user]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch('http://localhost:5000/api/booking', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    visitType: formData.visitType,
                    date: formData.date,
                    department: formData.department || 'General',
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Booking failed. Please try again.');
            }

            setSuccess(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>&times;</button>

                {success ? (
                    /* ── Success State ── */
                    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <div style={{ fontSize: '56px', marginBottom: '16px' }}>✅</div>
                        <h2 style={{ color: '#1a56db', marginBottom: '8px' }}>Booking Confirmed!</h2>
                        <p style={{ color: '#6b7280', marginBottom: '24px' }}>
                            Your appointment request for <strong>{hospitalName}</strong> has been submitted.
                            You will receive a confirmation email shortly.
                        </p>
                        <button className="btn-primary" onClick={onClose} style={{ padding: '12px 32px' }}>
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <div className={styles.header}>
                            <h2 className={styles.title}>Book Appointment</h2>
                            <p className={styles.subtitle}>Fill in the details for <strong>{hospitalName}</strong></p>
                        </div>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.row}>
                                <div className={styles.field}>
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div className={styles.field}>
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="Enter your contact number"
                                        value={formData.phone}
                                        onChange={e => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                />
                            </div>

                            <div className={styles.row}>
                                <div className={styles.field}>
                                    <label>Visit Type</label>
                                    <select
                                        value={formData.visitType}
                                        onChange={e => setFormData({...formData, visitType: e.target.value})}
                                    >
                                        <option value="In-Person">In-Person</option>
                                        <option value="Online">Online</option>
                                        <option value="Home Visit">Home Visit</option>
                                    </select>
                                </div>
                                <div className={styles.field}>
                                    <label>Preferred Date</label>
                                    <input
                                        type="date"
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                        value={formData.date}
                                        onChange={e => setFormData({...formData, date: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label>Department</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Cardiology, Oncology"
                                    value={formData.department}
                                    onChange={e => setFormData({...formData, department: e.target.value})}
                                />
                            </div>

                            <div className={styles.field}>
                                <label>Additional Notes</label>
                                <textarea
                                    placeholder="Tell us more about your visit..."
                                    rows={3}
                                    value={formData.message}
                                    onChange={e => setFormData({...formData, message: e.target.value})}
                                />
                            </div>

                            {error && (
                                <p style={{ color: '#ef4444', fontSize: '14px', marginBottom: '12px', background: '#fef2f2', padding: '10px 14px', borderRadius: '8px' }}>
                                    ⚠️ {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="btn-primary"
                                style={{ width: '100%', padding: '14px' }}
                                disabled={loading}
                            >
                                {loading ? 'Submitting...' : 'Confirm Booking Request'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
