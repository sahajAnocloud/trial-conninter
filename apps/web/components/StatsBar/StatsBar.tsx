'use client';

import React from 'react';
import styles from './StatsBar.module.css';
import { useCountUp } from '@/hooks/useScrollAnimation';

type StatItemProps = {
    dotColor: string;
    value?: React.ReactNode;
    label?: string;
    subLabel?: string;
    isLive?: boolean;
    useCountUpValue?: number;
    countUpSuffix?: string;
};

function StatItem({ dotColor, value, label, subLabel, isLive, useCountUpValue, countUpSuffix }: StatItemProps) {
    const numRef = useCountUpValue ? useCountUp(useCountUpValue, 1800) : null;

    if (isLive) {
        return (
            <div className={styles.liveIndicator}>
                <span className={styles.dot} style={{ backgroundColor: dotColor }} />
                <span>LIVE</span>
            </div>
        );
    }

    return (
        <div className={styles.statItem}>
            <div className={styles.dot} style={{ backgroundColor: dotColor, opacity: 0.8 }} />

            <div className={styles.valueWrap}>
                <div className={styles.value}>
                    {useCountUpValue !== undefined ? (
                        <>
                            <span ref={numRef}>0</span>{countUpSuffix}
                        </>
                    ) : (
                        value
                    )}
                </div>
            </div>

            <div className={styles.textStack}>
                <span className={styles.label}>{label}</span>
                <span className={styles.subLabel}>{subLabel}</span>
            </div>
        </div>
    );
}

export default function StatsBar() {
    // Content to be duplicated for marquee
    const ribbonContent = (
        <>
            <StatItem
                dotColor="#22C55E"
                isLive={true}
            />
            <div className={styles.divider} />
            <StatItem
                dotColor="#9CA3AF"
                useCountUpValue={247}
                countUpSuffix="+"
                label="PARTNER HOSPITALS"
                subLabel="+12 this month"
            />
            <div className={styles.divider} />
            <StatItem
                dotColor="#22C55E"
                useCountUpValue={49424}
                countUpSuffix=""
                label="APPOINTMENTS BOOKED"
                subLabel="↑ 18% vs last month"
            />
            <div className={styles.divider} />
            <StatItem
                dotColor="#A855F7"
                useCountUpValue={2847}
                countUpSuffix=""
                label="ACTIVE MEDICAL REPS"
                subLabel="across 40+ cities"
            />
            <div className={styles.divider} />
            <StatItem
                dotColor="#F97316"
                useCountUpValue={47}
                countUpSuffix=" sec"
                label="AVG. BOOKING TIME"
                subLabel="↓ from 3.2 min"
            />
            <div className={styles.divider} />
            <StatItem
                dotColor="#22C55E"
                value={<>99.4<span className={styles.valueSmall}>%</span></>}
                label="CONFIRMATION RATE"
                subLabel="real-time sync"
            />
            <div className={styles.divider} />
            <StatItem
                dotColor="#3B82F6"
                useCountUpValue={43}
                countUpSuffix=""
                label="CITIES COVERED"
                subLabel="+5 new this quarter"
            />
            <div className={styles.divider} />
        </>
    );

    return (
        <section className={styles.statsBar}>
            <div className={styles.marqueeContainer}>
                <div className={styles.marqueeContent}>
                    {ribbonContent}
                    {ribbonContent}
                    {ribbonContent}
                </div>
            </div>
        </section>
    );
}
