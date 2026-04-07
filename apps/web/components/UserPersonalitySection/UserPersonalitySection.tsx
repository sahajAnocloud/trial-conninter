'use client';

import React from 'react';
import Image from 'next/image';
import styles from './UserPersonalitySection.module.css';

const personas = [
    {
        id: 'hospital',
        title: 'HOSPITAL',
        color: '#3B82F6', // Blue
        bgColor: 'rgba(59, 130, 246, 0.1)',
        image: '/personas/hospital.png',
        desc: 'Streamline visitor management, optimize department logistics, and gain real-time operational insights.',
        features: [
            'Digital Visitor Logbooks',
            'Department Slot Management',
            'Administrative Workflow Controls',
            'Security Gate Coordination'
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18"></path><path d="M3 7v1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7H3z"></path><path d="M19 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8"></path><path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"></path>
            </svg>
        )
    },
    {
        id: 'sales-rep',
        title: 'SALES REP',
        color: '#10B981', // Green
        bgColor: 'rgba(16, 185, 129, 0.1)',
        image: '/personas/sales_rep.png',
        desc: 'Schedule verified hospital interactions, manage meeting logs, and eliminate waiting room downtime.',
        features: [
            'Verified Interaction Scheduling',
            'Professional Networking',
            'Audit-Ready Interaction Logs',
            'Mobile Visit Passport'
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
        )
    },
    {
        id: 'vendor',
        title: 'VENDOR',
        color: '#F97316', // Orange
        bgColor: 'rgba(249, 115, 22, 0.1)',
        image: '/personas/vendor.png',
        desc: 'Coordinate last-mile deliveries, manage supply chain logistics, and reduce gate congestion.',
        features: [
            'Last-Mile Delivery Scheduling',
            'Gate-Level Access Control',
            'Fleet Coordination Engine',
            'Real-Time Logistics Tracking'
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="1"></rect><path d="M16 8h5l2 4v4h-7V8z"></path><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
        )
    }
];

export default function UserPersonalitySection() {
    return (
        <section className={styles.section} id="user-personality">
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>Experience Access</span>
                    <h2 className={styles.heading}>Connecting Hospitals, <span className="gradient-text">Sales Reps</span> & Vendors</h2>
                    <p className={styles.sub}>Streamlining healthcare supply chain solutions through tailored interaction layers for every stakeholder.</p>
                </div>

                <div className={styles.grid}>
                    {personas.map((persona) => (
                        <div key={persona.id} className={styles.cardContainer}>
                            <div className={styles.cardInner}>
                                {/* FRONT SIDE */}
                                <div className={styles.cardFront}>
                                    <div className={styles.imageWrap}>
                                        <Image 
                                            src={persona.image} 
                                            alt={persona.title} 
                                            fill 
                                            className={styles.image}
                                            unoptimized
                                        />
                                    </div>
                                    <div className={styles.labelArea} style={{ borderTopColor: persona.color }}>
                                        <h3 className={styles.title} style={{ color: persona.color }}>{persona.title}</h3>
                                        <button className={styles.learnMoreBtn}>
                                            Learn More
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* BACK SIDE */}
                                <div 
                                    className={styles.cardBack} 
                                    style={{ '--persona-color': persona.color, '--persona-color-bg': persona.bgColor } as React.CSSProperties}
                                >
                                    <div className={styles.backHeader}>
                                        <div className={styles.backIcon}>{persona.icon}</div>
                                        <h3 className={styles.backTitle}>{persona.title}</h3>
                                    </div>
                                    <p className={styles.backDesc}>{persona.desc}</p>
                                    
                                    <ul className={styles.featureList}>
                                        {persona.features.map(f => (
                                            <li key={f}>
                                                <svg className={styles.checkIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
