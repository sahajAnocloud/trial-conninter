'use client';

import { useState, useEffect } from 'react';
import styles from './ScheduleMeetingModal.module.css';
import { useScheduleMeetingModal } from '@/context/ScheduleMeetingModalContext';
import { useAuth } from '@/context/AuthContext';

interface FormData {
    name: string;
    email: string;
    phone: string;
    meetingWith: string;
    date: string;
    time: string;
    contactMethod: string;
    message: string;
}

export default function ScheduleMeetingModal() {
    const { close } = useScheduleMeetingModal();
    const { user } = useAuth();
    const [form, setForm] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        meetingWith: '',
        date: new Date().toISOString().split('T')[0],
        time: '09:00',
        contactMethod: 'WhatsApp',
        message: ''
    });

    useEffect(() => {
        if (user) {
            setForm(prev => ({
                ...prev,
                name: user.name || prev.name,
                email: user.email || prev.email,
                phone: user.phone || prev.phone
            }));
        }
    }, [user]);

    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [submissionError, setSubmissionError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const errs: Partial<FormData> = {};
        if (!form.name.trim()) errs.name = 'Full name is required';
        if (!form.email.trim()) errs.email = 'Email is required';
        if (!form.phone.trim()) errs.phone = 'Phone number is required';
        if (!form.meetingWith.trim()) errs.meetingWith = 'Please specify who you want to meet';
        if (!form.date.trim()) errs.date = 'Please select a date';
        if (!form.time.trim()) errs.time = 'Please select a time';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmissionError(null);
        if (!validate()) return;
        setSubmitting(true);
        try {
            const res = await fetch('/api/meeting-requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_name: form.name,
                    user_email: form.email,
                    user_phone: form.phone,
                    meeting_with: form.meetingWith,
                    requested_date: form.date,
                    requested_time: form.time,
                    contact_method: form.contactMethod,
                    notes: form.message
                })
            });
            if (!res.ok) {
                const json = await res.json().catch(() => null);
                throw new Error(json?.error || 'Failed to submit');
            }
            setSuccess(true);
        } catch (err) {
            console.error(err);
            setSubmissionError(
                err instanceof Error ? err.message : 'Submission failed. Please try again later.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className={styles.overlay} onClick={close}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={close} aria-label="Close">
                    &times;
                </button>
                {!success ? (
                    <form onSubmit={handleSubmit} className={styles.form} noValidate>
                        <h2>Schedule a Meeting</h2>
                        {submissionError && <div className={styles.alert}>{submissionError}</div>}
                        <div className={styles.section}>
                            <h3 className={styles.sectionTitle}>Your details</h3>
                            <div className={styles.formGrid}>
                                <div className={styles.field}>
                                    <label htmlFor="name">Full Name*</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        value={form.name}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <span className={styles.error}>{errors.name}</span>}
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="email">Email*</label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="phone">Phone Number*</label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        value={form.phone}
                                        onChange={handleChange}
                                    />
                                    {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="meetingWith">Meeting With*</label>
                                    <input
                                        id="meetingWith"
                                        name="meetingWith"
                                        type="text"
                                        value={form.meetingWith}
                                        onChange={handleChange}
                                        placeholder="Doctor / Specialist name"
                                    />
                                    {errors.meetingWith && <span className={styles.error}>{errors.meetingWith}</span>}
                                </div>
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h3 className={styles.sectionTitle}>Meeting details</h3>
                            <div className={styles.formGrid}>
                                <div className={styles.field}>
                                    <label htmlFor="date">Preferred Date*</label>
                                    <input
                                        id="date"
                                        name="date"
                                        type="date"
                                        value={form.date}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                    {errors.date && <span className={styles.error}>{errors.date}</span>}
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="time">Preferred Time*</label>
                                    <input
                                        id="time"
                                        name="time"
                                        type="time"
                                        value={form.time}
                                        onChange={handleChange}
                                    />
                                    {errors.time && <span className={styles.error}>{errors.time}</span>}
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="contactMethod">Contact Method</label>
                                    <select
                                        id="contactMethod"
                                        name="contactMethod"
                                        value={form.contactMethod}
                                        onChange={handleChange}
                                    >
                                        <option value="WhatsApp">WhatsApp</option>
                                        <option value="Call">Phone Call</option>
                                        <option value="Video">Video Meeting</option>
                                        <option value="Email">Email</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="message">Additional notes</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                value={form.message}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit" className="btn-primary" disabled={submitting} style={{ width: '100%' }}>
                            {submitting ? 'Sending...' : 'Send meeting request'}
                        </button>
                    </form>
                ) : (
                    <div className={styles.confirmation}>
                        <h2>Thank you.</h2>
                        <p>We&apos;ll send you a confirmation and be in touch shortly.</p>
                        <button className="btn-primary" onClick={close} style={{ marginTop: '1rem' }}>
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
