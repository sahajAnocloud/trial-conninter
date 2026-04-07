'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './PricingSection.module.css';
import { useLeadModal } from '@/context/LeadModalContext';

const plans = [
    {
        id: 'starter',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
        ),
        iconColor: '#3B82F6',
        iconBg: 'rgba(59,130,246,0.1)',
        name: 'Starter',
        subtitle: 'For small clinics',
        price: '₹4,999',
        priceSuffix: '/mo',
        cta: 'Start Free Trial',
        ctaLink: '/auth',
        popular: false,
        stats: 'Used by 120+ small clinics',
    },
    {
        id: 'professional',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path>
            </svg>
        ),
        iconColor: '#10B981',
        iconBg: 'rgba(16,185,129,0.1)',
        name: 'Professional',
        subtitle: 'For growing hospitals',
        price: '₹12,999',
        priceSuffix: '/mo',
        cta: 'Start Free Trial →',
        ctaLink: '/auth',
        popular: true,
        stats: 'Chosen by 340+ hospitals',
    },
    {
        id: 'enterprise',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
        ),
        iconColor: '#8B5CF6',
        iconBg: 'rgba(139,92,246,0.1)',
        name: 'Enterprise',
        subtitle: 'For large hospitals',
        price: '₹29,999',
        priceSuffix: '/mo',
        cta: 'Start Free Trial',
        ctaLink: '/auth',
        popular: false,
        stats: 'Trusted by 45+ hospital chains',
    },
    {
        id: 'custom',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
        ),
        iconColor: '#F97316',
        iconBg: 'rgba(249,115,22,0.1)',
        name: 'Custom',
        subtitle: 'For hospital chains',
        price: "Let's Talk",
        priceSuffix: '',
        cta: 'Talk to Sales →',
        ctaLink: '/contact',
        popular: false,
        stats: "Powering India's top 10 pharma networks",
        isCustom: true,
    },
];

const featureRows = [
    { category: 'SCHEDULING & ENGAGEMENT', features: [
        { name: 'Structured engagement window', values: ['50/mo', '200/mo', 'Unlimited', 'Custom'] },
        { name: 'Institutional coordination layer', values: ['1', '5', 'Unlimited', 'Unlimited'] },
        { name: 'Hospital-approved interaction schedule', values: [false, true, true, true] },
        { name: 'Available windows', values: ['Standard', 'Priority', 'Priority', 'Priority'] },
    ]},
    { category: 'ANALYTICS & GOVERNANCE', features: [
        { name: 'Administrative workflow management', values: [true, true, true, true] },
        { name: 'Fair allocation engine', values: [false, true, true, true] },
        { name: 'Audit-ready interaction logs', values: [false, true, true, true] },
    ]},
    { category: 'COMPLIANCE & SECURITY', features: [
        { name: 'Compliance audit trail', values: [true, true, true, true] },
        { name: 'Policy-based access control', values: [false, false, true, true] },
        { name: 'Admin approval pending', values: ['Manual', 'Fast-track', 'Priority', 'Priority'] },
    ]},
];

const CheckIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const CrossIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E5E7EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export default function PricingSection() {
    const [showComparison, setShowComparison] = useState(false);
    const { open } = useLeadModal();

    return (
        <section className={styles.section} id="pricing">
            {/* Dark Blue Header Background Area */}
            <div className={styles.heroBg} />

            <div className={styles.container}>
                {/* Header */}
                <div className={styles.heroHeader}>
                    <span className={styles.eyebrow}>PRICING</span>
                    <h2 className={styles.heading}>Invest in smarter scheduling</h2>
                    <p className={styles.subheading}>
                        Start free for 14 days. No credit card required. Upgrade, downgrade, or cancel anytime.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className={styles.cards}>
                    {plans.map((plan) => (
                        <div key={plan.id} className={`${styles.card} ${plan.popular ? styles.popularCard : ''} ${plan.isCustom ? styles.customCard : ''}`}>
                            {plan.popular && <div className={styles.popularBadge}>MOST POPULAR</div>}
                            
                            <div className={styles.cardIcon} style={{ background: plan.iconBg, color: plan.iconColor }}>
                                {plan.icon}
                            </div>

                            <h3 className={styles.planName}>{plan.name}</h3>
                            <p className={styles.planSubtitle}>{plan.subtitle}</p>

                            <div className={styles.priceBlock}>
                                <div className={styles.priceRow}>
                                    <span className={styles.price}>{plan.price}</span>
                                    <span className={styles.priceSuffix}>{plan.priceSuffix}</span>
                                </div>
                            </div>

                            <button 
                                onClick={open} 
                                className={`${styles.ctaBtn} ${plan.popular ? styles.ctaBtnPopular : ''}`}
                            >
                                {plan.cta}
                            </button>

                            <div className={styles.cardDivider} />

                            <div className={styles.planFeatures}>
                                {plan.stats && <p className={styles.planStats}>{plan.stats}</p>}
                                <ul className={styles.featureList}>
                                    {plan.id === 'starter' && (
                                        <>
                                            <li><CheckIcon /> 50 Structured engagement windows/mo</li>
                                            <li><CheckIcon /> Administrative workflow management</li>
                                            <li><CheckIcon /> Hospital-approved interaction schedule</li>
                                            <li><CheckIcon /> 1 Institutional coordination layer</li>
                                            <li><CheckIcon /> Compliance audit trail</li>
                                            <li className={styles.disabled}><CrossIcon /> Fair allocation engine</li>
                                            <li className={styles.disabled}><CrossIcon /> Policy-based access control</li>
                                        </>
                                    )}
                                    {plan.id === 'professional' && (
                                        <>
                                            <p className={styles.plusLabel}>Includes everything in Starter, plus:</p>
                                            <li><CheckIcon /> 200 Structured engagement windows/mo</li>
                                            <li><CheckIcon /> Fair allocation engine <span className={styles.newBadge}>NEW</span></li>
                                            <li><CheckIcon /> Priority interaction requests</li>
                                            <li><CheckIcon /> 5 Institutional coordination layers</li>
                                            <li><CheckIcon /> <strong>Audit-ready interaction logs</strong> <span className={styles.newBadge}>NEW</span></li>
                                            <li><CheckIcon /> Calendar integration</li>
                                            <li><CheckIcon /> Visitor pre-screening</li>
                                        </>
                                    )}
                                    {plan.id === 'enterprise' && (
                                        <>
                                            <p className={styles.plusLabel}>Includes everything in Professional, plus:</p>
                                            <li><CheckIcon /> Unlimited engagement windows</li>
                                            <li><CheckIcon /> <strong>Policy-based access control</strong> <span className={styles.newBadge}>NEW</span></li>
                                            <li><CheckIcon /> <strong>Advanced governance API</strong> <span className={styles.newBadge}>NEW</span></li>
                                            <li><CheckIcon /> Unlimited coordination layers</li>
                                            <li><CheckIcon /> Custom branding</li>
                                            <li><CheckIcon /> SLA guarantee</li>
                                            <li><CheckIcon /> SSO integration</li>
                                        </>
                                    )}
                                    {plan.id === 'custom' && (
                                        <>
                                            <p className={styles.plusLabel}>Includes everything in Enterprise, plus:</p>
                                            <li><CheckIcon /> <strong>Multi-institutional management</strong> <span className={styles.newBadge}>NEW</span></li>
                                            <li><CheckIcon /> Bulk rep onboarding</li>
                                            <li><CheckIcon /> Custom integrations</li>
                                            <li><CheckIcon /> White-label options</li>
                                            <li><CheckIcon /> Dedicated infrastructure</li>
                                            <li><CheckIcon /> 24/7 premium support</li>
                                            <li><CheckIcon /> Custom SLA</li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Show/Hide Comparison Toggle */}
                <div className={styles.comparisonToggleWrap}>
                    <button
                        className={styles.comparisonToggle}
                        onClick={() => setShowComparison(!showComparison)}
                    >
                        {showComparison ? 'Hide comparison' : 'Compare all features'}
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ transform: showComparison ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
                        >
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                </div>

                {/* Feature Comparison Table — Collapsible */}
                <div className={`${styles.tableWrap} ${showComparison ? styles.tableWrapOpen : ''}`}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th className={styles.featureCol}>Features</th>
                                {plans.map(p => (
                                    <th key={p.id} className={`${styles.planCol} ${p.id === 'professional' ? styles.planColPopular : ''}`}>
                                        {p.name}
                                        {p.id === 'professional' && <span className={styles.tablePopularDot}>●</span>}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {featureRows.map((group) => (
                                <React.Fragment key={group.category}>
                                    <tr className={styles.categoryRow}>
                                        <td colSpan={5} className={styles.categoryLabel}>{group.category}</td>
                                    </tr>
                                    {group.features.map((feature) => (
                                        <tr key={feature.name} className={styles.featureRow}>
                                            <td className={styles.featureName}>{feature.name}</td>
                                            {feature.values.map((val, i) => (
                                                <td key={i} className={`${styles.featureVal} ${plans[i].id === 'professional' ? styles.featureValPopular : ''}`}>
                                                    {typeof val === 'boolean' ? (val ? <CheckIcon /> : <CrossIcon />) : <span>{val}</span>}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                    <div className={styles.tableFooter}>
                        <button onClick={() => setShowComparison(false)} className={styles.hideBtn}>Hide comparison</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
