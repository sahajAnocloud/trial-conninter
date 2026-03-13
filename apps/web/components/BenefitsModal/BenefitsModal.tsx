'use client';

import { useEffect } from 'react';
import styles from './BenefitsModal.module.css';

interface BenefitsModalProps {
    title: string;
    description: string;
    benefits: string[];
    color: string;
    onClose: () => void;
}

export default function BenefitsModal({ title, description, benefits, color, onClose }: BenefitsModalProps) {
    // Close on escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                    &times;
                </button>
                
                <div className={styles.header}>
                    <div className={styles.iconCircle} style={{ backgroundColor: color + '15', color: color }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    </div>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.subtitle}>{description}</p>
                </div>

                <div className={styles.content}>
                    <h3 className={styles.sectionTitle}>Key Benefits for You:</h3>
                    <ul className={styles.benefitsList}>
                        {benefits.map((benefit, index) => (
                            <li key={index} className={styles.benefitItem}>
                                <div className={styles.checkWrapper} style={{ backgroundColor: color + '10' }}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <span className={styles.benefitText}>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.footer}>
                    <button className="btn-primary" onClick={onClose} style={{ background: color, width: '100%', padding: '14px' }}>
                        Got it, Thanks!
                    </button>
                </div>
            </div>
        </div>
    );
}
