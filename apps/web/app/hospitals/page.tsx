'use client';

import { useState, useEffect, useRef } from 'react';
import BookingForm from '@/components/BookingForm/BookingForm';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

const CITIES = ['All', 'Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune'];

const hospitals = [
    {
        id: '1',
        name: 'Apollo Hospitals',
        city: 'Chennai',
        type: 'Multi-Specialty',
        domain: 'Cardiology, Oncology, Neurology',
        tagline: 'World-class care with 38 years of trusted excellence across India.',
        specialities: ['Cardiology', 'Oncology'],
        experience: '38 years',
        rating: 4.8,
        beds: 710,
        nextSlot: 'Today, 2:30 PM',
        tier: 'Premium',
        image: '/hospitals/apollo.jpg',
    },
    {
        id: '2',
        name: 'Sakra World Hospital',
        city: 'Bengaluru',
        type: 'Orthopaedic Centre',
        domain: 'Sports Medicine & Spine',
        tagline: 'Advanced joint replacement and sports injury rehabilitation.',
        specialities: ['Orthopaedics', 'Sports Medicine'],
        experience: '12 years',
        rating: 4.7,
        beds: 340,
        nextSlot: 'Today, 4:00 PM',
        tier: 'Premium',
        image: '/hospitals/sakra.jpg',
    },
    {
        id: '3',
        name: 'Fortis Healthcare',
        city: 'Delhi',
        type: 'Super-Specialty',
        domain: 'Cardiac & Surgical Sciences',
        tagline: 'Trusted cardiac surgeries and general surgical precision since 2001.',
        specialities: ['Cardiology', 'General Surgery'],
        experience: '22 years',
        rating: 4.6,
        beds: 500,
        nextSlot: 'Tomorrow, 10:00 AM',
        tier: 'Premium',
        image: '/hospitals/fortis.jpg',
    },
    {
        id: '4',
        name: 'Manipal Hospital',
        city: 'Bengaluru',
        type: 'Cancer & Neuro Centre',
        domain: 'Oncology, Neurology, Paediatrics',
        tagline: 'Comprehensive oncology care backed by global research standards.',
        specialities: ['Oncology', 'Neurology'],
        experience: '28 years',
        rating: 4.5,
        beds: 600,
        nextSlot: 'Tomorrow, 11:30 AM',
        tier: 'Partner',
        image: '/hospitals/manipal.jpg',
    },
    {
        id: '5',
        name: 'Narayana Health',
        city: 'Bengaluru',
        type: 'Cardiac & Transplant',
        domain: 'Heart Surgery & Transplants',
        tagline: 'Life-saving surgeries at affordable costs — over 1M lives touched.',
        specialities: ['Cardiac Surgery', 'Transplants'],
        experience: '24 years',
        rating: 4.6,
        beds: 1400,
        nextSlot: 'Mar 18, 9:00 AM',
        tier: 'Partner',
        image: '/hospitals/narayana.jpg',
    },
    {
        id: '6',
        name: 'Aster Hospitals',
        city: 'Hyderabad',
        type: 'General & Ortho',
        domain: 'General Medicine & Orthopaedics',
        tagline: 'Patient-first approach with warm healing environment since 2005.',
        specialities: ['General Medicine', 'Orthopaedics'],
        experience: '18 years',
        rating: 4.4,
        beds: 450,
        nextSlot: 'Mar 19, 3:00 PM',
        tier: 'Partner',
        image: '/hospitals/aster.jpg',
    },
];

function StarRating({ rating }: { rating: number }) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    return (
        <span className={styles.stars}>
            {[1, 2, 3, 4, 5].map((s) => {
                const filled = s <= full;
                const isHalf = !filled && s === full + 1 && half;
                return (
                    <svg key={s} width="13" height="13" viewBox="0 0 24 24"
                        fill={filled ? '#FBBF24' : isHalf ? 'url(#h)' : 'none'}
                        stroke="#FBBF24" strokeWidth="1.5">
                        <defs>
                            <linearGradient id="h">
                                <stop offset="50%" stopColor="#FBBF24" />
                                <stop offset="50%" stopColor="transparent" />
                            </linearGradient>
                        </defs>
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                );
            })}
            <span className={styles.ratingNum}>{rating}</span>
        </span>
    );
}

function HospitalCard({ h, onBook }: { h: typeof hospitals[0]; onBook: () => void }) {
    return (
        <div className={styles.card}>
            {/* ── Left: text content ── */}
            <div className={styles.cardContent}>
                <div>
                    <h2 className={styles.hosName}>{h.name}</h2>
                    <p className={styles.hosType}>{h.type}</p>
                    <p className={styles.hosDomain}>{h.domain}</p>
                </div>

                <p className={styles.tagline}>{h.tagline}</p>

                <div className={styles.pills}>
                    {h.specialities.map((s) => (
                        <span key={s} className={styles.pill}>{s}</span>
                    ))}
                </div>

                <div className={styles.statsRow}>
                    <span className={styles.stat}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                        {h.experience}
                    </span>
                    <StarRating rating={h.rating} />
                </div>

                <button className={styles.bookBtn} onClick={onBook}>
                    Book Now →
                </button>
            </div>

            {/* ── Right: blurred hospital photo ── */}
            <div className={styles.cardPhoto}>
                <img
                    src={h.image}
                    alt={h.name}
                    className={styles.photo}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&q=60';
                    }}
                />
                {/* fade from text area into image */}
                <div className={styles.photoFade} />
            </div>
        </div>
    );
}

export default function HospitalsPage() {
    const [city, setCity] = useState('All');
    const [query, setQuery] = useState('');
    const [bookingHospital, setBookingHospital] = useState<string | null>(null);

    const filtered = hospitals.filter(
        (h) =>
            (city === 'All' || h.city === city) &&
            h.name.toLowerCase().includes(query.toLowerCase()),
    );

    // duplicate for seamless marquee
    const shouldScroll = filtered.length >= 2;
    const marqueeItems = shouldScroll ? [...filtered, ...filtered] : filtered;

    return (
        <>
            <Navbar alwaysSolid />
            <main className={styles.main}>
                <div className="container">
                    {/* Header */}
                    <div className={styles.header}>
                        <div className="badge badge-blue" style={{ marginBottom: 12 }}>
                            Hospital Directory
                        </div>
                        <h1 className={styles.title}>
                            Find <span className="gradient-text">Partner Hospitals</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Search and book slots at 120+ verified partner hospitals across India.
                        </p>
                    </div>

                    {/* Search bar */}
                    <div className={styles.search}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            placeholder="Search by hospital name…"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>

                    {/* City filter */}
                    <div className={styles.cityRow}>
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

                    <p className={styles.count}>{filtered.length} hospitals found</p>
                </div>

                {/* ── Marquee / Static strip ── */}
                <div className={shouldScroll ? styles.marqueeOuter : styles.staticOuter}>
                    <div
                        className={shouldScroll ? styles.marqueeTrack : styles.staticTrack}
                        style={shouldScroll ? ({ '--card-count': filtered.length } as React.CSSProperties) : undefined}
                    >
                        {marqueeItems.map((h, i) => (
                            <HospitalCard
                                key={`${h.id}-${i}`}
                                h={h}
                                onBook={() => setBookingHospital(h.name)}
                            />
                        ))}
                    </div>
                </div>
            </main>

            {bookingHospital && (
                <BookingForm hospitalName={bookingHospital} onClose={() => setBookingHospital(null)} />
            )}
            <Footer />
        </>
    );
}
