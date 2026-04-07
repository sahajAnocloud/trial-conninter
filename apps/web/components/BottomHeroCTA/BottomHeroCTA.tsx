'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './BottomHeroCTA.module.css';
import { useScheduleMeetingModal } from '@/context/ScheduleMeetingModalContext';

export default function BottomHeroCTA() {
    const { open: openMeetingModal } = useScheduleMeetingModal();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const whatsappNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
    const whatsappText = encodeURIComponent('Hi Conninter Healthcare! I would like to book a hospital visit.');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/hospitals?q=${encodeURIComponent(searchQuery.trim())}&location=Bengaluru`);
        } else {
            router.push('/hospitals');
        }
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                
                {/* Left Column */}
                <div className={styles.textCol}>
                    <h2 className={styles.heading}>
                        Schedule hospital visits<br/>in minutes, not hours.
                    </h2>
                    <p className={styles.description}>
                        India&apos;s most advanced platform for coordinating medical reps and
                        hospital visitor management. Find hospitals, check real-time slot
                        availability, and book your visit — all in one place.
                    </p>

                    <form className={styles.searchBar} onSubmit={handleSearch}>
                        <div className={styles.locationWrap}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path><circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>Bengaluru</span>
                        </div>
                        <div className={styles.searchInputWrap}>
                            <input 
                                type="text" 
                                placeholder="Search hospitals, specialties, or departments" 
                                className={styles.searchInput}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button type="submit" className={styles.searchBtn} aria-label="Search">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>
                    </form>

                    <div className={styles.actionTags}>
                        <a href={`tel:+${whatsappNum}`} className={styles.tagBtn}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                            Book via Phone Call
                        </a>
                        <button onClick={openMeetingModal} className={styles.tagBtn}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Quick Book
                        </button>
                        <a href={`https://wa.me/${whatsappNum}?text=${whatsappText}`} target="_blank" rel="noopener noreferrer" className={styles.tagBtn}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                            </svg>
                            Book via WhatsApp
                        </a>
                    </div>
                </div>

                {/* Right Column / Graphics */}
                <div className={styles.graphicsCol}>
                    <div className={styles.gridBg}></div>

                    {/* Card 1: Visit Score */}
                    <div className={`${styles.card} ${styles.scoreCard}`}>
                        <div className={styles.cardHeader}>
                            <span className={styles.cardLabel}>VISIT SCORE - ARJUN M.</span>
                        </div>
                        <div className={styles.scoreBars}>
                            <div className={styles.scoreRow}>
                                <span>Punctuality</span>
                                <div className={styles.track}><div className={styles.fill} style={{width: '97%'}}></div></div>
                                <strong>97</strong>
                            </div>
                            <div className={styles.scoreRow}>
                                <span>Compliance</span>
                                <div className={styles.track}><div className={styles.fill} style={{width: '92%'}}></div></div>
                                <strong>92</strong>
                            </div>
                            <div className={styles.scoreRow}>
                                <span>Frequency</span>
                                <div className={styles.track}><div className={styles.fill} style={{width: '88%'}}></div></div>
                                <strong>88</strong>
                            </div>
                        </div>
                        <div className={styles.overallScore}>
                            <span>Overall</span>
                            <strong>94</strong>
                        </div>
                    </div>

                    {/* Card 2: Scheduling Workflow */}
                    <div className={`${styles.card} ${styles.workflowCard}`}>
                        <div className={styles.workflowHeader}>
                            <div className={styles.greenDot}></div>
                            <span>SCHEDULING WORKFLOW - RUN #12</span>
                        </div>
                        <h4 className={styles.workflowTitle}>Hospital Visit — Apollo Chennai</h4>
                        <div className={styles.workflowSteps}>
                            <div className={`${styles.stepBox} ${styles.stepDone}`}>
                                <span>SEARCH</span>
                                <strong>42</strong>
                                <span>hospitals</span>
                                <div className={styles.statusDone}>✓ done</div>
                            </div>
                            <div className={styles.workflowArrow}>→</div>
                            <div className={`${styles.stepBox} ${styles.stepDone}`}>
                                <span>MATCH</span>
                                <strong>8</strong>
                                <span>available</span>
                                <div className={styles.statusDone}>✓ done</div>
                            </div>
                            <div className={styles.workflowArrow}>→</div>
                            <div className={`${styles.stepBox} ${styles.stepActive}`}>
                                <span>BOOK</span>
                                <strong>1 slot</strong>
                                <div className={styles.statusActive}>● active</div>
                            </div>
                            <div className={styles.workflowArrow}>→</div>
                            <div className={`${styles.stepBox} ${styles.stepPending}`}>
                                <span>CONFIRM</span>
                                <strong>—</strong>
                                <div className={styles.statusPending}>pending</div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Slot Availability */}
                    <div className={`${styles.card} ${styles.slotCard}`}>
                        <div className={styles.cardHeader}>
                            <span className={styles.cardLabel}>SLOT AVAILABILITY - LIVE</span>
                        </div>
                        <div className={styles.doctorItem}>
                            <div className={`${styles.avatar} ${styles.bgBlue}`}>RK</div>
                            <div className={styles.docInfo}>
                                <strong>Dr. Rajesh K.</strong>
                                <span>Cardiology</span>
                            </div>
                        </div>
                        <div className={styles.doctorItem}>
                            <div className={`${styles.avatar} ${styles.bgGreen}`}>PS</div>
                            <div className={styles.docInfo}>
                                <strong>Dr. Priya S.</strong>
                                <span>Oncology</span>
                            </div>
                        </div>
                        <div className={styles.slotFooter}>
                            <div className={styles.availText}>
                                <strong>5</strong>
                                <span>available</span>
                            </div>
                            <div className={styles.barChart}>
                                <span></span><span></span><span></span><span></span>
                            </div>
                        </div>
                    </div>

                    {/* Card 4: Booking Confirmed */}
                    <div className={`${styles.card} ${styles.confirmedCard}`}>
                        <div className={styles.confHeader}>
                            <div className={styles.confIcon}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                                </svg>
                            </div>
                            <span className={styles.confTitle}>BOOKING CONFIRMED - LIVE</span>
                        </div>
                        <p className={styles.confText}>&quot;Appointment with Dr. Rajesh K. — 2:30 PM, Apollo Chennai&quot;</p>
                    </div>

                    {/* Card 5: Booked Count */}
                    <div className={`${styles.card} ${styles.bookedCard}`}>
                        <span className={styles.cardLabel}>BOOKED</span>
                        <strong className={styles.bookedCount}>49,225</strong>
                        <span className={styles.bookedSub}>appointments</span>
                    </div>

                </div>
            </div>
        </section>
    );
}
