'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './SplitHero.module.css';
import { useLeadModal } from '@/context/LeadModalContext';
import { useVideoModal } from '@/context/VideoModalContext';

export default function SplitHero() {
    const { open } = useLeadModal();
    const { open: openVideo } = useVideoModal();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return <div className={styles.heroSkeleton} />;
    }

    return (
        <section className={styles.hero}>
            {/* Background Video/Image */}
            <div className={styles.backgroundWrapper}>
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={styles.backgroundVideo}
                >
                    <source src="/videos/intro.mp4" type="video/mp4" />
                </video>
                <div className={styles.overlay} />
            </div>

            <div className={`container ${styles.contentContainer}`}>
                <div className={styles.grid}>
                    {/* Left Column: Messaging */}
                    <div className={styles.leftCol}>
                        <div className={`badge badge-blue ${styles.pillBadge}`}>
                            <span className={styles.dot} />
                            New: Smart Scheduling System
                        </div>

                        <h1 className={styles.headline}>
                            Schedule hospital visits <br />
                            <span>in minutes, not hours.</span>
                        </h1>

                        <p className={styles.subText}>
                            India&apos;s most advanced platform for coordinating medical reps and visitor management. 
                            Built to streamline hospital operations, visit tracking, and delivery logistics.
                        </p>

                        <div className={styles.searchContainer}>
                            <div className={styles.searchInputWrapper}>
                                <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <input 
                                    type="text" 
                                    placeholder="Find a hospital, pharmacy, doctor, or medical representative" 
                                    className={styles.searchInput}
                                />
                                <button className={styles.searchBtn}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className={styles.quickLinks}>
                            <a href="tel:+910000000000" className={styles.quickLink}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.27-2.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                Call Your Product
                            </a>
                            <a href="#" className={styles.quickLink}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="2" y1="12" x2="22" y2="12" />
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                </svg>
                                Open Web
                            </a>
                            <a href="#" className={styles.quickLink}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Insights Dash */}
                    <div className={styles.rightCol}>
                        <div className={styles.insightsWrapper}>
                            {/* Main Detail Card */}
                            <div className={`${styles.glassCard} ${styles.detailCard}`}>
                                <div className={styles.detailHeader}>
                                    <div className={styles.userInfo}>
                                        <div className={styles.avatar}>PK</div>
                                        <div>
                                            <h3 className={styles.userName}>Dr. Prateik K.</h3>
                                            <p className={styles.userRole}>Medical Rep</p>
                                        </div>
                                    </div>
                                    <div className={styles.statusBadge}>In Meeting</div>
                                </div>
                                <div className={styles.visitInfo}>
                                    <h4 className={styles.visitTitle}>Hospital Visit - Apollo Clinic</h4>
                                    <p className={styles.visitTime}>Today, 10:30 AM - 11:15 AM</p>
                                </div>
                            </div>

                            <div className={styles.sideBySide}>
                                {/* Active Visits Card */}
                                <div className={`${styles.glassCard} ${styles.mainCard}`}>
                                    <div className={styles.cardHeader}>
                                        <h3 className={styles.cardTitle}>Active Visits</h3>
                                        <div className={styles.activeDot} />
                                    </div>
                                    <div className={styles.statsValue}>
                                        4,850
                                        <span className={styles.trend}>+12%</span>
                                    </div>
                                    <div className={styles.miniChart}>
                                        <div className={styles.chartBar} style={{ height: '40%' }} />
                                        <div className={styles.chartBar} style={{ height: '60%' }} />
                                        <div className={styles.chartBar} style={{ height: '80%' }} />
                                        <div className={styles.chartBar} style={{ height: '50%' }} />
                                        <div className={styles.chartBar} style={{ height: '90%' }} />
                                    </div>
                                </div>

                                {/* Visitor Activity Card */}
                                <div className={`${styles.glassCard} ${styles.statusCard}`}>
                                    <div className={styles.statusLabel}>Live Visitors</div>
                                    <div className={styles.statusValue}>940</div>
                                    <div className={styles.statusFooter}>Real-time tracking</div>
                                </div>
                            </div>

                            {/* Live Traffic Card */}
                            <div className={`${styles.glassCard} ${styles.trafficCard}`}>
                                <div className={styles.trafficHeader}>
                                    <span className={styles.trafficTitle}>Live Traffic</span>
                                    <span className={styles.trafficPercent}>84%</span>
                                </div>
                                <div className={styles.trafficBar}>
                                    <div className={styles.trafficFill} style={{ width: '84%' }} />
                                </div>
                                <div className={styles.trafficFooter}>Optimal hospital flow</div>
                            </div>

                            {/* RELOCATED CTA */}
                            <div className={styles.relocatedCTA}>
                                <button onClick={open} className={styles.connectBtn}>
                                    Connect With Us
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </button>
                                <button onClick={openVideo} className={styles.playBtn}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                        <polygon points="5 3 19 12 5 21 5 3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
