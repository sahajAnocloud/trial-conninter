'use client';

import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import PartnersSection from '@/components/PartnersSection/PartnersSection';
import styles from './page.module.css';

export default function PartnersPage() {
    return (
        <>
            <Navbar />
            <main className={styles.main}>
                <div className={styles.hero}>
                    <div className="container">
                        <div className="badge badge-purple" style={{ marginBottom: '16px' }}>Our Ecosystem</div>
                        <h1 className={styles.title}>Strategic <span className="gradient-text">Partners</span> & Network</h1>
                        <p className={styles.subtitle}>
                            We collaborate with healthcare leaders, technology pioneers, and strategic advisors to build the future of hospital management.
                        </p>
                    </div>
                </div>
                
                <PartnersSection />

                <section className={styles.ctaSection}>
                    <div className="container">
                        <div className={styles.ctaCard}>
                            <h2>Want to partner with us?</h2>
                            <p>Join our growing network of healthcare providers and technology partners.</p>
                            <button className="btn-primary">Become a Partner</button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
