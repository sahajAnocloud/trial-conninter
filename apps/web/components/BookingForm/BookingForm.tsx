'use client';

import { useState } from 'react';
import styles from './BookingForm.module.css';

interface BookingFormProps {
    hospitalName: string;
    onClose: () => void;
}

export default function BookingForm({ hospitalName, onClose }: BookingFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        visitType: 'Visit',
        department: '',
        date: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        console.log('Booking submitted:', formData);
        alert(`Booking request sent to ${hospitalName}! A representative will contact you shortly.`);
        onClose();
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>&times;</button>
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
                                <option value="Visit">Standard Visit</option>
                                <option value="Delivery">Medical Delivery</option>
                                <option value="Business">Business Representative</option>
                            </select>
                        </div>
                        <div className={styles.field}>
                            <label>Preferred Date</label>
                            <input 
                                type="date" 
                                required 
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

                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                        Confirm Booking Request
                    </button>
                </form>
            </div>
        </div>
    );
}
