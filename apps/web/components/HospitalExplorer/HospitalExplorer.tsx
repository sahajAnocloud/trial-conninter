'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HospitalExplorer.module.css';
import { Search, MapPin, Star, Calendar, Truck, ArrowRight, X, Bed, Award } from 'lucide-react';
import BookingForm from '../BookingForm/BookingForm';

const CITIES = ['All', 'Chennai', 'Bangalore', 'Pune', 'Delhi', 'Hyderabad', 'Gurgaon'];

const hospitals = [
    {
        id: 1,
        name: 'Apollo Hospitals',
        location: 'Chennai, Tamil Nadu',
        image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=800&auto=format&fit=crop',
        rating: 4.8,
        reviews: 210,
        beds: '710+',
        years: '38',
        specialties: ['Cardiology', 'Oncology', 'Neurology'],
        status: '5 Slots Today',
        city: 'Chennai',
        initial: 'A'
    },
    {
        id: 2,
        name: 'Sakra World Hospital',
        location: 'Bengaluru, Karnataka',
        image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop',
        rating: 4.8,
        reviews: 210,
        beds: '340+',
        years: '12',
        specialties: ['Orthopaedics', 'Sports Medicine', 'Spine Surgery'],
        status: '3 Slots Today',
        city: 'Bangalore',
        initial: 'S'
    },
    {
        id: 3,
        name: 'Manipal Hospital',
        location: 'Bengaluru, Karnataka',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
        rating: 4.7,
        reviews: 185,
        beds: '600+',
        years: '28',
        specialties: ['Oncology', 'Neurology', 'Paediatrics'],
        status: '7 Slots Today',
        city: 'Bangalore',
        initial: 'M'
    },
    {
        id: 4,
        name: 'Fortis Malar Hospital',
        location: 'Chennai, Tamil Nadu',
        image: 'https://images.unsplash.com/photo-1542884748-2b87b36c6b90?q=80&w=800&auto=format&fit=crop',
        rating: 4.5,
        reviews: 142,
        beds: '500+',
        years: '25',
        specialties: ['Cardiac Sciences', 'Neurosciences'],
        status: '2 Slots Today',
        city: 'Chennai',
        initial: 'F'
    }
];

export default function HospitalExplorer() {
    const [selectedCity, setSelectedCity] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [locationQuery, setLocationQuery] = useState('');
    const [bookingHospital, setBookingHospital] = useState<string | null>(null);

    const filteredHospitals = hospitals.filter(h => {
        const matchesCity = selectedCity === 'All' || h.city === selectedCity;
        const matchesSearch = h.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCity && matchesSearch;
    });

    return (
        <section className={styles.section} id="explore-hospitals">
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.header}>
                    <span className={styles.eyebrow}>TRUSTED NETWORK</span>
                    <h2 className={styles.title}>
                        Explore Our <span className={styles.gradientText}>Partner Hospitals</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Discover top-rated hospitals with real-time availability for your next visit.
                    </p>
                </div>

                {/* Search Bar */}
                <div className={styles.searchBar}>
                    <div className={styles.locationInput}>
                        <MapPin className={styles.icon} size={20} />
                        <input 
                            type="text" 
                            placeholder="Select Location" 
                            value={locationQuery}
                            onChange={(e) => setLocationQuery(e.target.value)}
                        />
                    </div>
                    <div className={styles.divider} />
                    <div className={styles.searchInput}>
                        <Search className={styles.icon} size={20} />
                        <input 
                            type="text" 
                            placeholder="Search by hospital or specialty" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className={styles.searchButton}>Search</button>
                </div>

                {/* City Filters */}
                <div className={styles.filterRow}>
                    {CITIES.map(city => (
                        <button 
                            key={city} 
                            className={`${styles.filterChip} ${selectedCity === city ? styles.activeChip : ''}`}
                            onClick={() => setSelectedCity(city)}
                        >
                            {city}
                        </button>
                    ))}
                </div>

                {/* Hospital Grid */}
                <div className={styles.grid}>
                    {filteredHospitals.map(hospital => (
                        <div key={hospital.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image 
                                    src={hospital.image} 
                                    alt={hospital.name} 
                                    fill 
                                    className={styles.image}
                                />
                                <div className={styles.overlayTop}>
                                    <div className={styles.statPill}><Bed size={14} /> {hospital.beds} Beds</div>
                                    <div className={styles.statPill}><Award size={14} /> {hospital.years} Years</div>
                                </div>
                                <div className={styles.letterCircle}>{hospital.initial}</div>
                            </div>
                            
                            <div className={styles.cardContent}>
                                <div className={styles.statusPill}>
                                    <span className={styles.statusDot} />
                                    {hospital.status}
                                    <ArrowRight size={14} className={styles.chevron} />
                                </div>

                                <div className={styles.badges}>
                                    <span className={styles.badgeSolid}>✓ EMPANELLED</span>
                                    <span className={styles.badgeOutline}>PREMIUM</span>
                                    <span className={styles.badgeSmall}>NABH ACCREDITED</span>
                                    <span className={styles.badgeSmall}>JCI GOLD</span>
                                </div>

                                <h3 className={styles.hospitalName}>{hospital.name}</h3>
                                <p className={styles.cityName}>{hospital.city.toUpperCase()}</p>
                                
                                <p className={styles.specialtiesText}>
                                    {hospital.specialties.join(' · ')}
                                </p>
                                
                                <div className={styles.ratingRow}>
                                    <div className={styles.stars}>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < Math.floor(hospital.rating) ? "#FFD700" : "none"} stroke="#FFD700" />
                                        ))}
                                    </div>
                                    <span className={styles.ratingValue}>{hospital.rating}</span>
                                </div>

                                <button 
                                    onClick={() => setBookingHospital(hospital.name)} 
                                    className={styles.bookButton}
                                >
                                    Book Now <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Booking Modal */}
                {bookingHospital && (
                    <BookingForm 
                        hospitalName={bookingHospital} 
                        onClose={() => setBookingHospital(null)} 
                    />
                )}

                {/* View All */}
                <div className={styles.viewAll}>
                    <Link href="/hospitals" className={styles.allLink}>
                        View All Hospitals
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
