'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './HospitalRibbon.module.css';

const CITIES = ['All Cities', 'Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata'];

const partners = [
    {
        name: 'Sakra World', initials: 'S', color: '#0a84ff', cities: ['Bengaluru'], tier: 'Premium', status: 'Empaneled', group: 'Sakra', specialties: ['Cardiology', 'Orthopedics', 'General'], hasSlots: true,
        image: 'https://images.pexels.com/photos/4108480/pexels-photo-4108480.jpeg'
    },
    {
        name: 'Apollo Hospitals', initials: 'A', color: '#e84040', cities: ['Chennai', 'Hyderabad', 'Bengaluru', 'Delhi'], tier: 'Premium', status: 'Empaneled', group: 'Apollo', specialties: ['Oncology', 'Neurology', 'Cardiology'], hasSlots: true,
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=400&fit=crop'
    },
    {
        name: 'Fortis Healthcare', initials: 'F', color: '#003399', cities: ['Delhi', 'Mumbai', 'Bengaluru', 'Chennai'], tier: 'Premium', status: 'Empaneled', group: 'Fortis', specialties: ['Cardiac Sciences', 'Kidney Transplant'], hasSlots: false,
        image: 'https://images.pexels.com/photos/7335565/pexels-photo-7335565.jpeg'
    },
    {
        name: 'Max Super Specialty', initials: 'M', color: '#0a84ff', cities: ['Delhi', 'Gurugram'], tier: 'Premium', status: 'Upcoming', group: 'Max', specialties: ['Minimal Access', 'Robotic Surgery'], hasSlots: true,
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=400&fit=crop'
    },
    {
        name: 'Medanta', initials: 'M', color: '#10b981', cities: ['Gurugram', 'Lucknow'], tier: 'Premium', status: 'Upcoming', group: 'Medanta', specialties: ['Heart Institute', 'Liver Transplant'], hasSlots: true,
        image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=400&h=400&fit=crop'
    },
    {
        name: 'Manipal Hospital', initials: 'M', color: '#A4D65E', cities: ['Bengaluru', 'Mumbai', 'Delhi'], tier: 'Partner', status: 'Empaneled', group: 'Manipal', specialties: ['Emergency Medicine', 'Pediatrics'], hasSlots: false,
        image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'
    },
    {
        name: 'Columbia Asia', initials: 'C', color: '#f4a100', cities: ['Bengaluru', 'Pune'], tier: 'Partner', status: 'Empaneled', group: 'India Health', specialties: ['Gastroenterology', 'Bariatric'], hasSlots: true,
        image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        name: 'Narayana Health', initials: 'N', color: '#0a84ff', cities: ['Bengaluru', 'Kolkata', 'Delhi'], tier: 'Partner', status: 'Empaneled', group: 'Narayana', specialties: ['Cardiac Surgery', 'Bone Marrow'], hasSlots: false,
        image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=400&h=400&fit=crop'
    },
    {
        name: 'Aster Hospitals', initials: 'A', color: '#e84040', cities: ['Bengaluru', 'Hyderabad'], tier: 'Partner', status: 'Empaneled', group: 'Aster DM', specialties: ['Endocrinology', 'Urology'], hasSlots: true,
        image: 'https://images.pexels.com/photos/668298/pexels-photo-668298.jpeg'
    },
    {
        name: 'Global Hospitals', initials: 'G', color: '#003399', cities: ['Mumbai', 'Chennai', 'Hyderabad'], tier: 'Partner', status: 'Empaneled', group: 'IHH', specialties: ['Lungs Transplant', 'Hepatology'], hasSlots: true,
        image: 'https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=400&h=400&fit=crop'
    },
];

// Triplicate for fully seamless looping
const marqueeItems = [...partners, ...partners, ...partners];

export default function HospitalRibbon() {
    const [city, setCity] = useState('All Cities');
    const [query, setQuery] = useState('');

    const filtered = partners.filter(
        (h) =>
            (city === 'All Cities' || h.cities.includes(city)) &&
            (h.name.toLowerCase().includes(query.toLowerCase()) ||
                h.group.toLowerCase().includes(query.toLowerCase()) ||
                h.specialties.some(s => s.toLowerCase().includes(query.toLowerCase())))
    );

    const isFiltered = query || city !== 'All Cities';

    return (
        <section className={styles.section} id="partners">
            {/* Header */}
            <div className={styles.header}>
                <span className="section-eyebrow">Trusted Network</span>
                <h2 className={styles.title}>
                    Partner <span className="gradient-text">Hospitals</span>
                </h2>
                <p className={styles.subtitle}>Trusted by India&apos;s leading hospitals. Search by city to find slots near you.</p>
            </div>

            {/* Search + City Filter */}
            <div className={styles.searchWrap}>
                <div className={styles.searchInput}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search by name, group, or specialty (e.g., Cardiology)…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <div className={styles.cityChips}>
                    {CITIES.map((c) => (
                        <button
                            key={c}
                            className={`${styles.chip} ${city === c ? styles.chipActive : ''}`}
                            onClick={() => setCity(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Marquee OR filtered grid */}
            {isFiltered ? (
                <div className={styles.resultGrid}>
                    {filtered.length === 0 ? (
                        <p className={styles.empty}>No hospitals found. Try a different city or search.</p>
                    ) : (
                        filtered.map((h) => (
                            <Link key={h.name} href="/hospitals" className={styles.resultCard}>
                                <div className={styles.cardLeft}>
                                    <div className={styles.resultAvatar} style={{ background: h.color }}>{h.initials}</div>
                                    <div className={styles.badgeWrap}>
                                        <span className={styles.cardTier} data-tier={h.tier}>{h.tier}</span>
                                        <span className={styles.statusLabel} data-status={h.status}>{h.status}</span>
                                    </div>
                                </div>
                                <div className={styles.resultBody}>
                                    <p className={styles.hosName}>{h.name}</p>
                                    <p className={styles.hosCities}>{h.cities.join(', ')}</p>
                                </div>
                                <div className={styles.resultImageWrap}>
                                    <Image
                                        src={h.image}
                                        alt={h.name}
                                        width={64}
                                        height={64}
                                        className={styles.resultImage}
                                    />
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            ) : (
                /* ── Marquee Ribbon ── */
                <div className={styles.ribbonOuter}>
                    <div className={styles.fadeLeft} />
                    <div className={styles.fadeRight} />
                    <div className={styles.ribbon}>
                        {marqueeItems.map((h, i) => (
                            <div key={i} className={styles.card}>
                                <div className={styles.cardLeft}>
                                    <div className={styles.cardAvatar} style={{ background: h.color }}>
                                        {h.initials}
                                        {h.hasSlots && <div className={styles.slotPulse} title="Live Slots Available" />}
                                    </div>
                                    <div className={styles.cardBadgeRow}>
                                        <span className={styles.cardTier} data-tier={h.tier}>{h.tier}</span>
                                        <span className={styles.hospitalStatus} data-status={h.status}>{h.status}</span>
                                    </div>
                                </div>
                                <div className={styles.cardBody}>
                                    <p className={styles.cardName}>{h.name}</p>
                                    <p className={styles.cardCity}>{h.cities[0]}</p>
                                </div>
                                <div className={styles.cardMeta}>
                                    <div className={styles.gatedOverlay}>
                                        <Link href="/signin" className={styles.signupLock}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                            </svg>
                                            Signup to View
                                        </Link>
                                    </div>
                                </div>
                                <div className={styles.cardImagePlaceholder}>
                                    {h.image ? (
                                        <Image
                                            src={h.image}
                                            alt={h.name}
                                            width={100}
                                            height={100}
                                            className={styles.cardImage}
                                        />
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z" />
                                            <path d="M3 9h18M9 21V9" />
                                            <circle cx="16" cy="15" r="2" />
                                        </svg>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className={styles.tagline}>
                <span className={styles.taglineText}>
                    Building the Future of Healthcare Collaboration
                </span>
            </div>

            <div style={{ textAlign: 'center', marginTop: 40 }}>
                <Link href="/hospitals" className="btn-secondary">
                    View All Hospitals
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
