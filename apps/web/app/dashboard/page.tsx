'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { 
    Calendar, 
    Truck, 
    CheckCircle2, 
    Bell, 
    Hospital, 
    User, 
    ClipboardList, 
    Search, 
    ArrowRight,
    Sparkles
} from 'lucide-react';
import Navbar from '@/components/Navbar/Navbar';
import styles from './page.module.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const EVENTS: Record<number, { title: string; time: string; type: 'vms' | 'dms'; hospital: string }[]> = {
    1:  [{ title: 'Cardiology Dept Visit', time: '10:00 AM', type: 'vms', hospital: 'Apollo Hospitals' }],
    5:  [{ title: 'Medicine Delivery', time: '2:30 PM', type: 'dms', hospital: 'Fortis Healthcare' }],
    8:  [{ title: 'Ortho Dept Meeting', time: '11:00 AM', type: 'vms', hospital: 'Manipal Hospital' }],
    12: [{ title: 'Surgical Supplies', time: '9:00 AM', type: 'dms', hospital: 'Sakra World' }],
    15: [
        { title: 'Oncology Visit', time: '3:00 PM', type: 'vms', hospital: 'Apollo Hospitals' },
        { title: 'Device Delivery', time: '5:00 PM', type: 'dms', hospital: 'Apollo Hospitals' },
    ],
    20: [{ title: 'Pharma Presentation', time: '10:30 AM', type: 'vms', hospital: 'Narayana Health' }],
    25: [{ title: 'Lab Equipment', time: '1:00 PM', type: 'dms', hospital: 'Columbia Asia' }],
};

const QUICK_ACTIONS = [
    { icon: <Hospital size={24} />, label: 'Book Hospital Visit', desc: 'Schedule a visit to any partner hospital', href: '/hospitals', accent: 'blue' },
    { icon: <Truck size={24} />, label: 'Track Delivery', desc: 'Check status of your medical deliveries', href: '/dashboard', accent: 'green' },
    { icon: <Search size={24} />, label: 'Find HCP', desc: 'Browse available healthcare professionals', href: '/dashboard/hcp-availability', accent: 'blue' },
    { icon: <ClipboardList size={24} />, label: 'My Reports', desc: 'View your visit history and reports', href: '/dashboard', accent: 'green' },
];

export default function DashboardPage() {
    const { user } = useAuth();
    const today = new Date();
    const [view, setView] = useState<{ year: number; month: number }>({ year: today.getFullYear(), month: today.getMonth() });
    const [selectedDay, setSelectedDay] = useState<number | null>(today.getDate());

    const firstDay = new Date(view.year, view.month, 1).getDay();
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();

    const prevMonth = () => setView(v => v.month === 0 ? { year: v.year - 1, month: 11 } : { ...v, month: v.month - 1 });
    const nextMonth = () => setView(v => v.month === 11 ? { year: v.year + 1, month: 0 } : { ...v, month: v.month + 1 });

    const selectedEvents = selectedDay ? EVENTS[selectedDay] ?? [] : [];

    const greeting = () => {
        const h = today.getHours();
        if (h < 12) return 'Good Morning';
        if (h < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <>
            <Navbar alwaysSolid={true} />
            <div className={styles.page}>

            {/* ── Hero Banner ── */}
            <div className={styles.heroBanner}>
                <div className={styles.heroContent}>
                    <div className={styles.heroTag}>
                        <Sparkles size={14} className={styles.sparkleIcon} />
                        <span>DASHBOARD OVERVIEW</span>
                    </div>
                    <h1 className={styles.heroTitle}>
                        {greeting()}, <span className="gradient-text-cyan">{user?.name ?? 'there'}</span>
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Here's your healthcare coordination overview for today.
                    </p>
                </div>
                <div className={styles.heroActions}>
                    <Link href="/hospitals" className="btn-primary">
                        <Hospital size={18} />
                        Book Hospital Visit
                    </Link>
                    <Link href="/dashboard/hcp-availability" className={styles.heroSecondaryBtn}>
                        <User size={18} />
                        Available HCPs
                    </Link>
                </div>
                <div className={styles.heroBg} aria-hidden="true" />
            </div>

            {/* ── Stats Row ── */}
            <div className={styles.statsRow}>
                {[
                    { label: 'Upcoming Visits', value: '3', icon: <Calendar size={24} />, accent: 'blue', trend: '+2 this week' },
                    { label: 'Deliveries This Month', value: '7', icon: <Truck size={24} />, accent: 'green', trend: '3 in transit' },
                    { label: 'Completed', value: '28', icon: <CheckCircle2 size={24} />, accent: 'navy', trend: 'All time' },
                    { label: 'Notifications', value: '3', icon: <Bell size={24} />, accent: 'gold', trend: '2 unread' },
                ].map((s) => (
                    <div key={s.label} className={`${styles.statCard} ${styles[`stat_${s.accent}`]}`}>
                        <div className={styles.statIconBox}>{s.icon}</div>
                        <div className={styles.statBody}>
                            <p className={styles.statValue}>{s.value}</p>
                            <p className={styles.statLabel}>{s.label}</p>
                            <p className={styles.statTrend}>{s.trend}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Calendar + Events ── */}
            <div className={styles.calendarSection}>
                {/* Calendar */}
                <div className={styles.calendar}>
                    <div className={styles.calHeader}>
                        <button className={styles.calNav} onClick={prevMonth}>←</button>
                        <h3>{MONTHS[view.month]} {view.year}</h3>
                        <button className={styles.calNav} onClick={nextMonth}>→</button>
                    </div>
                    <div className={styles.dayNames}>
                        {DAYS.map(d => <span key={d}>{d}</span>)}
                    </div>
                    <div className={styles.days}>
                        {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const hasEvent = !!EVENTS[day];
                            const isToday = day === today.getDate() && view.month === today.getMonth() && view.year === today.getFullYear();
                            const isSelected = day === selectedDay;
                            return (
                                <button
                                    key={day}
                                    className={`${styles.dayCell} ${isToday ? styles.today : ''} ${isSelected ? styles.selectedDay : ''}`}
                                    onClick={() => setSelectedDay(day)}
                                >
                                    {day}
                                    {hasEvent && <div className={styles.eventDot} />}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Events Panel */}
                <div className={styles.events}>
                    <div className={styles.eventsHeader}>
                        <h3 className={styles.eventsTitle}>
                            {selectedDay
                                ? `Schedule — ${MONTHS[view.month]} ${selectedDay}`
                                : 'Select a date'}
                        </h3>
                        <span className={styles.eventCount}>{selectedEvents.length} events</span>
                    </div>

                    {selectedEvents.length === 0 ? (
                        <div className={styles.noEvents}>
                            <div className={styles.noEventsIcon}>
                                <ClipboardList size={48} strokeWidth={1} />
                            </div>
                            <p className={styles.noEventsText}>No appointments scheduled for this day.</p>
                            <Link href="/hospitals" className="btn-primary" style={{ fontSize: 14, padding: '10px 22px' }}>
                                Book a Hospital Visit
                            </Link>
                        </div>
                    ) : (
                        <div className={styles.eventList}>
                            {selectedEvents.map((ev, i) => (
                                <div key={i} className={`${styles.eventCard} ${styles[`event_${ev.type}`]}`}>
                                    <span className={`badge badge-${ev.type === 'vms' ? 'blue' : 'green'}`}>
                                        {ev.type === 'vms' ? 'Hospital Visit' : 'Delivery'}
                                    </span>
                                    <h4 className={styles.eventTitle}>{ev.title}</h4>
                                    <div className={styles.eventMeta}>
                                        <span>🏥 {ev.hospital}</span>
                                        <span>🕐 {ev.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Quick Actions ── */}
            <div className={styles.quickActionsSection}>
                <div className={styles.sectionHeader}>
                    <span className="section-eyebrow">Quick Actions</span>
                    <h2 className={styles.sectionTitle}>What would you like to do?</h2>
                </div>
                <div className={styles.quickActionsGrid}>
                    {QUICK_ACTIONS.map((a) => (
                        <Link key={a.label} href={a.href} className={`${styles.quickCard} ${styles[`quick_${a.accent}`]}`}>
                            <div className={styles.quickIcon}>{a.icon}</div>
                            <div>
                                <h4 className={styles.quickLabel}>{a.label}</h4>
                                <p className={styles.quickDesc}>{a.desc}</p>
                            </div>
                            <ArrowRight className={styles.quickArrow} size={20} />
                        </Link>
                    ))}
                </div>
            </div>

        </div>
        </>
    );
}
