'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './HospitalRibbon.module.css';

const CITIES = ['All Cities', 'Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata'];

const partners = [
    {
        headline: 'Premier Maternity Hospital',
        cities: ['Lucknow'],
        badge: '🏥 Pre-Deployment',
        description: 'Customizing our neonatal and maternal care modules for their specialist staff.',
        imageText: 'COMING SOON',
        buttonText: 'GET UPDATES',
        image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=400&h=400&fit=crop'
    },
    {
        headline: 'Next-Gen Research Institute',
        cities: ['Mumbai'],
        badge: '🔬 Data Migration',
        description: 'Securely transferring decades of clinical trial data into the new ecosystem.',
        imageText: 'IN PROGRESS',
        buttonText: 'LEARN MORE ABOUT US',
        image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'
    },
    {
        headline: 'Advanced Pediatric Clinics',
        cities: ['Pune'],
        badge: '🧒 UX Testing',
        description: 'Running usability trials with pediatricians to refine the interface for maximum efficiency.',
        imageText: 'PARTNER ONBOARDING',
        buttonText: 'STAY TUNED',
        image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1170&auto=format&fit=crop'
    },
    {
        headline: 'National Cardiac Center',
        cities: ['Kolkata'],
        badge: '❤️ Go-Live Prep',
        description: 'Training specialized staff and finalizing real-time telemetry integrations. Launching soon.',
        imageText: 'REVEALED SHORTLY',
        buttonText: 'GET UPDATES',
        image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=400&h=400&fit=crop'
    },
    {
        headline: 'Metropolitan Surgical Wing',
        cities: ['Bengaluru', 'Hyderabad'],
        badge: '⏱️ Final Audit',
        description: 'Ensuring 100% compliance and zero-latency performance across operating theaters.',
        imageText: 'STAY TUNED',
        buttonText: 'LEARN MORE',
        image: 'https://images.pexels.com/photos/668298/pexels-photo-668298.jpeg'
    },
    {
        headline: 'Global Transplant Hospital',
        cities: ['Chennai'],
        badge: '🌍 Discovery Phase',
        description: 'Initial architectural planning to support complex international logistics and data.',
        imageText: 'COMING SOON',
        buttonText: 'STAY TUNED',
        image: 'https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=400&h=400&fit=crop'
    },
    {
        headline: 'Advanced Pediatric Clinics',
        cities: ['Pune'],
        badge: '🧒 UX Testing',
        description: 'Running usability trials with pediatricians to refine the interface for maximum efficiency.',
        imageText: 'PARTNER ONBOARDING',
        buttonText: 'STAY TUNED',
        image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1170&auto=format&fit=crop'
    },
    {
        headline: 'National Cardiac Center',
        cities: ['Kolkata'],
        badge: '❤️ Go-Live Prep',
        description: 'Training specialized staff and finalizing real-time telemetry integrations. Launching soon.',
        imageText: 'REVEALED SHORTLY',
        buttonText: 'GET UPDATES',
        image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=400&h=400&fit=crop'
    },
    {
        headline: 'Metropolitan Surgical Wing',
        cities: ['Bengaluru', 'Hyderabad'],
        badge: '⏱️ Final Audit',
        description: 'Ensuring 100% compliance and zero-latency performance across operating theaters.',
        imageText: 'STAY TUNED',
        buttonText: 'LEARN MORE',
        image: 'https://images.pexels.com/photos/668298/pexels-photo-668298.jpeg'
    },
    {
        headline: 'Global Transplant Hospital',
        cities: ['Chennai'],
        badge: '🌍 Discovery Phase',
        description: 'Initial architectural planning to support complex international logistics and data.',
        imageText: 'COMING SOON',
        buttonText: 'STAY TUNED',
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
            (h.headline.toLowerCase().includes(query.toLowerCase()) ||
                h.description.toLowerCase().includes(query.toLowerCase()) ||
                h.imageText.toLowerCase().includes(query.toLowerCase()))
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
                        filtered.map((h, i) => (
                            <Link key={i} href="/hospitals" className={styles.resultCard}>
                                <div className={styles.resultImageWrap}>
                                    <Image
                                        src={h.image}
                                        alt={h.headline}
                                        width={64}
                                        height={64}
                                        className={styles.resultImage}
                                    />
                                </div>
                                <div className={styles.resultBody}>
                                    <p className={styles.hosName}>{h.headline}</p>
                                    <p className={styles.hosCities}>{h.badge}</p>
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
                                <div className={styles.cardHeader}>
                                    <Image
                                        src={h.image}
                                        alt={h.headline}
                                        fill
                                        className={styles.cardImageBlurred}
                                        sizes="(max-width: 768px) 100vw, 320px"
                                    />
                                    <div className={styles.cardImageOverlay}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.overlayIcon}>
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
                                        </svg>
                                        <span>{h.imageText}</span>
                                    </div>
                                </div>
                                <div className={styles.cardContent}>
                                    <div className={styles.cardBadge}>{h.badge}</div>
                                    <h3 className={styles.cardHeadline}>{h.headline}</h3>
                                    <p className={styles.cardDescription}>{h.description}</p>
                                    <Link href="/signin" className={styles.cardButton}>
                                        {h.buttonText}
                                    </Link>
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
