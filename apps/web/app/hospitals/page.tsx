'use client';

import { useState } from 'react';
import BookingForm from '@/components/BookingForm/BookingForm';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

interface Hospital {
    id: string;
    name: string;
    city: string;
    type: string;
    domain: string;
    tagline: string;
    specialities: string[];
    experience: string;
    rating: number;
    beds: number;
    nextSlot: string;
    meetingSlots: number;
    deliverySlots: number;
    distance: string;
    tier: 'Premium' | 'Partner' | 'Upcoming';
    status: 'Active' | 'Coming Soon' | 'Onboarding' | 'Revealed Shortly';
    image: string;
}

const CITIES = ['All Cities', 'Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata'];

const UN_IMG = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80';
const hospitalsData: Hospital[] = [
    {
        id: '1',
        name: 'Apollo Hospitals',
        city: 'Chennai',
        type: 'Multi-Specialty',
        domain: 'Cardiology, Oncology, Neurology',
        tagline: 'World-class care with 38 years of trusted excellence across India.',
        specialities: ['Cardiology', 'Oncology', 'Neurology'],
        experience: '38 years',
        rating: 4.8,
        beds: 710,
        nextSlot: 'Today, 2:30 PM',
        meetingSlots: 5,
        deliverySlots: 2,
        distance: '80.4 KM',
        tier: 'Premium',
        status: 'Active',
        image: UN_IMG,
    },
    {
        id: '2',
        name: 'Sakra World Hospital',
        city: 'Bengaluru',
        type: 'Orthopaedic Centre',
        domain: 'Sports Medicine & Spine',
        tagline: 'Advanced joint replacement and sports injury rehabilitation with international standards.',
        specialities: ['Orthopaedics', 'Sports Medicine', 'Spine Surgery'],
        experience: '12 years',
        rating: 4.7,
        beds: 340,
        nextSlot: 'Today, 4:00 PM',
        meetingSlots: 3,
        deliverySlots: 1,
        distance: '12.5 KM',
        tier: 'Premium',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
    },
    {
        id: '3',
        name: 'Manipal Hospital',
        city: 'Bengaluru',
        type: 'Cancer & Neuro Centre',
        domain: 'Oncology, Neurology, Paediatrics',
        tagline: 'Comprehensive oncology care backed by global research standards and expert surgeons.',
        specialities: ['Oncology', 'Neurology', 'Paediatrics'],
        experience: '28 years',
        rating: 4.5,
        beds: 600,
        nextSlot: 'Tomorrow, 11:30 AM',
        meetingSlots: 8,
        deliverySlots: 4,
        distance: '15.2 KM',
        tier: 'Partner',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033442?w=600&q=80',
    },
    {
        id: '4',
        name: 'Fortis Healthcare',
        city: 'Delhi',
        type: 'Super-Specialty',
        domain: 'Cardiac & Surgical Sciences',
        tagline: 'Trusted cardiac surgeries and general surgical excellence since 2001.',
        specialities: ['Cardiology', 'General Surgery', 'Trauma'],
        experience: '22 years',
        rating: 4.6,
        beds: 500,
        nextSlot: 'Tomorrow, 10:00 AM',
        meetingSlots: 6,
        deliverySlots: 0,
        distance: '24.1 KM',
        tier: 'Premium',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=600&q=80',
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
        meetingSlots: 12,
        deliverySlots: 5,
        distance: '18.7 KM',
        tier: 'Partner',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80',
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
        meetingSlots: 4,
        deliverySlots: 2,
        distance: '31.2 KM',
        tier: 'Partner',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80',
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
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24"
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

function StatusBadge({ status }: { status: string }) {
    const statusConfig = {
        'Active': { label: 'EMPANELED', color: 'success', icon: '✓' },
        'Coming Soon': { label: 'COMING SOON', color: 'warning', icon: '📅' },
        'Onboarding': { label: 'PARTNER ONBOARDING', color: 'info', icon: '👥' },
        'Revealed Shortly': { label: 'REVEALED SHORTLY', color: 'muted', icon: '🔒' },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['Active'];

    return (
        <div className={`${styles.statusBadge} ${styles['status-' + config.color]}`}>
            <span className={styles.statusIcon}>{config.icon}</span>
            <span className={styles.statusLabel}>{config.label}</span>
        </div>
    );
}

function UnifiedHospitalCard({ h, onBook }: { h: Hospital; onBook: () => void }) {
    return (
        <div className={styles.unifiedCard} onClick={onBook}>
            {/* Image Section */}
            <div className={styles.cardImageWrapper}>
                <img
                    src={h.image}
                    alt={h.name}
                    className={styles.cardImage}
                />
                
                {/* Overlays */}
                <div className={styles.imageOverlay} />
                
                {/* Top Initial Badge */}
                <div className={styles.floatingInitial}>
                    {h.name.charAt(0)}
                </div>

                {/* Slots Info Overlay */}
                <div className={styles.slotsOverlay}>
                    {h.meetingSlots > 0 && (
                        <div className={styles.slotBadge}>
                            <span className={styles.slotDot} />
                            {h.meetingSlots} Slots Today
                        </div>
                    )}
                    {h.deliverySlots > 0 && (
                        <div className={`${styles.slotBadge} ${styles.deliverySlot}`}>
                            <span className={styles.deliveryDot} />
                            {h.deliverySlots} Deliveries Today
                        </div>
                    )}
                </div>

                {/* Distance Badge */}
                <div className={styles.distanceBadge}>
                    {h.distance}
                </div>
            </div>

            {/* Content Section */}
            <div className={styles.cardContent}>
                <div className={styles.cardHeaderRow}>
                    <div>
                        <h3 className={styles.hospitalName}>{h.name}</h3>
                        <p className={styles.hospitalCity}>{h.city.toUpperCase()}</p>
                    </div>
                </div>

                <p className={styles.specialtiesText}>
                    {h.specialities.slice(0, 3).join(' • ')}
                </p>

                <div className={styles.cardFooter}>
                    <div className={styles.footerLeft}>
                        <StarRating rating={h.rating} />
                        <span className={styles.bedsCount}>{h.beds}+ Beds</span>
                    </div>
                    <button className={styles.bookNowBtn} onClick={(e) => {
                        e.stopPropagation();
                        onBook();
                    }}>
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function HospitalsPage() {
    const [city, setCity] = useState('All Cities');
    const [query, setQuery] = useState('');
    const [bookingHospital, setBookingHospital] = useState<string | null>(null);

    const filtered = hospitalsData.filter(
        (h) =>
            (city === 'All Cities' || h.city === city) &&
            (h.name.toLowerCase().includes(query.toLowerCase()) || 
             h.city.toLowerCase().includes(query.toLowerCase()) ||
             h.domain.toLowerCase().includes(query.toLowerCase()))
    );

    return (
        <>
            <Navbar alwaysSolid />
            <main className={styles.main}>
                <div className="container">
                    {/* Header Section */}
                    <header className={styles.pageHeader}>
                        <div className={styles.headerBadge}>TRUSTED NETWORK</div>
                        <h1 className={styles.pageTitle}>
                            Partner <span>Hospitals</span>
                        </h1>
                        <p className={styles.pageSubtitle}>
                            Trusted by India&apos;s leading hospitals. Search by city to find slots near you.
                        </p>

                        {/* Search Bar */}
                        <div className={styles.searchWrapper}>
                            <div className={styles.searchBar}>
                                <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search by name, group, or specialty (e.g. Cardiology)..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className={styles.searchInput}
                                />
                            </div>
                        </div>

                        {/* City Filter Row */}
                        <div className={styles.cityFilterRow}>
                            {CITIES.map((c) => (
                                <button
                                    key={c}
                                    className={`${styles.cityChip} ${city === c ? styles.cityChipActive : ''}`}
                                    onClick={() => setCity(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </header>

                    {/* Hospital Grid */}
                    <section className={styles.hospitalsSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Explore Our Partner Hospitals</h2>
                            <p className={styles.sectionSubtitle}>
                                Discover top-rated hospitals with real-time availability for your next visit.
                            </p>
                        </div>

                        <div className={styles.hospitalsGrid}>
                            {filtered.length > 0 ? (
                                filtered.map((h) => (
                                    <UnifiedHospitalCard
                                        key={h.id}
                                        h={h}
                                        onBook={() => setBookingHospital(h.name)}
                                    />
                                ))
                            ) : (
                                <div className={styles.noResults}>
                                    <h3>No hospitals found</h3>
                                    <p>Try adjusting your search or filters.</p>
                                    <button onClick={() => { setCity('All Cities'); setQuery(''); }} className={styles.resetBtn}>
                                        Reset Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </main>

            {bookingHospital && (
                <BookingForm hospitalName={bookingHospital} onClose={() => setBookingHospital(null)} />
            )}
            <Footer />
        </>
    );
}
