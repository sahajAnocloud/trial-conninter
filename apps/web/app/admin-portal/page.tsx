'use client';

import { useState, useEffect, useCallback } from 'react';
import { 
    Users, 
    Calendar, 
    Hospital, 
    Mail, 
    RefreshCw, 
    Search, 
    LayoutDashboard
} from 'lucide-react';
import Navbar from '@/components/Navbar/Navbar';
import styles from './page.module.css';

type TabType = 'Leads' | 'Meetings' | 'Bookings' | 'Subscribers';

interface Lead {
    _id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
    createdAt: string;
}

interface Meeting {
    _id: string;
    user_name: string;
    user_email: string;
    user_phone: string;
    meeting_with: string;
    requested_date: string;
    requested_time: string;
    contact_method: string;
    createdAt: string;
}

interface Booking {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    visitType: string;
    department: string;
    date: string;
    createdAt: string;
}

interface Subscriber {
    _id: string;
    email: string;
    status: string;
    createdAt: string;
}

export default function AdminPortal() {
    const [activeTab, setActiveTab] = useState<TabType>('Leads');
    const [data, setData] = useState<{
        Leads: Lead[];
        Meetings: Meeting[];
        Bookings: Booking[];
        Subscribers: Subscriber[];
    }>({
        Leads: [],
        Meetings: [],
        Bookings: [],
        Subscribers: [],
    });
    const [loading, setLoading] = useState(true);

    const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [leadsRes, meetingsRes, bookingsRes, newsRes] = await Promise.all([
                fetch(`${BACKEND_URL}/api/leads`),
                fetch(`${BACKEND_URL}/api/meeting-requests`),
                fetch(`${BACKEND_URL}/api/booking`),
                fetch(`${BACKEND_URL}/api/newsletter`),
            ]);

            const [leads, meetings, bookings, subscribers] = await Promise.all([
                leadsRes.json(),
                meetingsRes.json(),
                bookingsRes.json(),
                newsRes.json(),
            ]);

            setData({
                Leads: Array.isArray(leads) ? leads : [],
                Meetings: Array.isArray(meetings) ? meetings : [],
                Bookings: Array.isArray(bookings) ? bookings : [],
                Subscribers: Array.isArray(subscribers) ? subscribers : [],
            });
        } catch (error) {
            console.error('Failed to fetch admin data:', error);
        } finally {
            setLoading(false);
        }
    }, [BACKEND_URL]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const tabs: { type: TabType; icon: any }[] = [
        { type: 'Leads', icon: <Users size={18} /> },
        { type: 'Meetings', icon: <Calendar size={18} /> },
        { type: 'Bookings', icon: <Hospital size={18} /> },
        { type: 'Subscribers', icon: <Mail size={18} /> },
    ];

    return (
        <>
            <Navbar alwaysSolid={true} />
            <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.titleArea}>
                    <div className={styles.iconCircle}>
                        <LayoutDashboard size={24} className={styles.headerIcon} />
                    </div>
                    <div>
                        <h1 className={styles.title}>Admin Central</h1>
                        <p className={styles.subtitle}>Unified oversight for all platform submissions.</p>
                    </div>
                </div>
                <button onClick={fetchData} className={styles.btnRefresh}>
                    <RefreshCw size={18} className={loading ? styles.spinning : ''} />
                    Refresh Data
                </button>
            </header>

            <div className={styles.tabs}>
                {tabs.map((tab) => (
                    <button
                        key={tab.type}
                        className={`${styles.tab} ${activeTab === tab.type ? styles.tabActive : ''}`}
                        onClick={() => setActiveTab(tab.type)}
                    >
                        {tab.icon}
                        {tab.type}
                        <span className={styles.count}>{data[tab.type].length}</span>
                    </button>
                ))}
            </div>

            <div className={styles.content}>
                {loading ? (
                    <div className={styles.loading}>Loading data...</div>
                ) : (
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                {activeTab === 'Leads' && (
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Company</th>
                                        <th>Date</th>
                                    </tr>
                                )}
                                {activeTab === 'Meetings' && (
                                    <tr>
                                        <th>Requestor</th>
                                        <th>Meeting With</th>
                                        <th>Preferred Date</th>
                                        <th>Preferred Time</th>
                                        <th>Method</th>
                                    </tr>
                                )}
                                {activeTab === 'Bookings' && (
                                    <tr>
                                        <th>Patient</th>
                                        <th>Hospital/Dept</th>
                                        <th>Appt Date</th>
                                        <th>Visit Type</th>
                                        <th>Contact</th>
                                    </tr>
                                )}
                                {activeTab === 'Subscribers' && (
                                    <tr>
                                        <th>Email Address</th>
                                        <th>Status</th>
                                        <th>Joined At</th>
                                    </tr>
                                )}
                            </thead>
                            <tbody>
                                {activeTab === 'Leads' && data.Leads.map((item) => (
                                    <tr key={item._id}>
                                        <td><strong>{item.name}</strong></td>
                                        <td>{item.email}</td>
                                        <td>{item.phone}</td>
                                        <td>{item.company}</td>
                                        <td className={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                                {activeTab === 'Meetings' && data.Meetings.map((item) => (
                                    <tr key={item._id}>
                                        <td><strong>{item.user_name}</strong></td>
                                        <td>{item.meeting_with}</td>
                                        <td>{new Date(item.requested_date).toLocaleDateString()}</td>
                                        <td>{item.requested_time}</td>
                                        <td><span className={styles.badge}>{item.contact_method}</span></td>
                                    </tr>
                                ))}
                                {activeTab === 'Bookings' && data.Bookings.map((item) => (
                                    <tr key={item._id}>
                                        <td><strong>{item.fullName}</strong></td>
                                        <td>{item.department}</td>
                                        <td>{new Date(item.date).toLocaleDateString()}</td>
                                        <td><span className={styles.badge}>{item.visitType}</span></td>
                                        <td>{item.phone}</td>
                                    </tr>
                                ))}
                                {activeTab === 'Subscribers' && data.Subscribers.map((item) => (
                                    <tr key={item._id}>
                                        <td>{item.email}</td>
                                        <td><span className={styles.statusActive}>{item.status}</span></td>
                                        <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {data[activeTab].length === 0 && (
                            <div className={styles.empty}>
                                <div className={styles.emptyIcon}>
                                    <Search size={40} strokeWidth={1.5} />
                                </div>
                                <p>No {activeTab.toLowerCase()} records found at this time.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
        </>
    );
}
