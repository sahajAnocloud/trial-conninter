import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

const advisors = [
    {
        name: 'Dr. Rajesh Kumar',
        role: 'Chief Medical Advisor',
        organization: 'Apollo Hospitals',
        image: null
    },
    {
        name: 'Priya Sharma',
        role: 'Healthcare Operations Lead',
        organization: 'Fortis Healthcare',
        image: null
    },
    {
        name: 'Arjun Patel',
        role: 'Supply Chain Expert',
        organization: 'Columbia Asia',
        image: null
    }
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.upper}>
                <div className={styles.inner}>
                    {/* Brand column */}
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <Image
                                src="/LOGO (2).svg"
                                alt="Conninter Logo"
                                width={160}
                                height={52}
                                style={{ objectFit: 'contain' }}
                            />
                        </Link>
                        <p className={styles.tagline}>
                            The unified healthcare coordination platform connecting hospitals, distributors, and medical representatives across India.
                        </p>
                        <div className={styles.certStrip}>
                            <span className={styles.certBadge}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                                HIPAA Aligned
                            </span>
                            <span className={styles.certBadge}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                ISO 27001
                            </span>
                        </div>
                        <div className={styles.social}>
                            <a href="https://www.linkedin.com/company/conninter/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect x="2" y="9" width="4" height="12" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className={styles.socialLink}>
                                <svg width="16" height="16" viewBox="0 0 1200 1227" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" fill="currentColor" />
                                </svg>
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialLink}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Platform column */}
                    <div className={styles.col}>
                        <h4>Platform</h4>
                        <Link href="/hospitals">Find Hospitals</Link>
                        <Link href="/auth">Book a Slot</Link>
                        <Link href="/#how-it-works">How It Works</Link>
                        <Link href="/dashboard">My Dashboard</Link>
                        <Link href="/#gateways">Distributor Portal</Link>
                    </div>

                    {/* For column */}
                    <div className={styles.col}>
                        <h4>Solutions For</h4>
                        <Link href="/#segments">Hospitals</Link>
                        <Link href="/#segments">Distributors</Link>
                        <Link href="/#segments">Medical Reps</Link>
                        <Link href="/#segments">Pharma Companies</Link>
                    </div>

                    {/* Company column */}
                    <div className={styles.col}>
                        <h4>Company</h4>
                        <Link href="/blog">Blog & Insights</Link>
                        <a href="#">About Us</a>
                        <a href="#">Careers</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>

                    {/* Advisors column */}
                    <div className={styles.col}>
                        <h4>Advisors</h4>
                        <div className={styles.advisorsList}>
                            {advisors.map((advisor, index) => (
                                <div key={index} className={styles.advisorItem}>
                                    <div className={styles.advisorName}>{advisor.name}</div>
                                    <div className={styles.advisorRole}>{advisor.role}</div>
                                    {advisor.organization && (
                                        <div className={styles.advisorOrg}>{advisor.organization}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={styles.bottomInner}>
                    <p>© {new Date().getFullYear()} Conninter Technologies Pvt. Ltd. All rights reserved.</p>
                    <p className={styles.tagRight}>Made with ❤️ for Indian Healthcare by AnoCloud</p>
                </div>
            </div>
        </footer>
    );
}
