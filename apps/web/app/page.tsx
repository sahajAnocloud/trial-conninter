import { Metadata } from 'next';
import Navbar from '@/components/Navbar/Navbar';
import SplitHero from '@/components/SplitHero/SplitHero';
import StatsBar from '@/components/StatsBar/StatsBar';
import Departments from '@/components/Departments/Departments';
import FeaturedServices from '@/components/FeaturedServices/FeaturedServices';
import DoctorsDirectory from '@/components/DoctorsDirectory/DoctorsDirectory';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import HospitalRibbon from '@/components/HospitalRibbon/HospitalRibbon';
import BottomHeroCTA from '@/components/BottomHeroCTA/BottomHeroCTA';
import PricingSection from '@/components/PricingSection/PricingSection';
import NewsletterStrip from '@/components/NewsletterStrip/NewsletterStrip';
import AppBanner from '@/components/AppBanner/AppBanner';
import Footer from '@/components/Footer/Footer';
import BlogInsightsSection from '@/components/BlogInsightsSection/BlogInsightsSection';
import BackToTop from '@/components/BackToTop/BackToTop';
import PartnersSection from '@/components/PartnersSection/PartnersSection';
import SchedulingFlow from '@/components/SchedulingFlow/SchedulingFlow';
import HospitalExplorer from '@/components/HospitalExplorer/HospitalExplorer';
import UserPersonalitySection from '@/components/UserPersonalitySection/UserPersonalitySection';

export const metadata: Metadata = {
    title: 'Conninter – Clinic & Hospital Management Platform',
    description: 'Conninter streamlines visitor management, delivery coordination, and healthcare scheduling for hospitals, distributors, and medical representatives across India.',
    keywords: 'hospital management, clinic software, visitor management system, delivery management, healthcare coordination, India',
    openGraph: {
        title: 'Conninter – Clinic & Hospital Management Platform',
        description: 'Schedule visits, coordinate deliveries, and manage healthcare logistics on one unified platform.',
        type: 'website',
    },
};

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main>
                {/* 1. Hero */}
                <SplitHero />

                {/* 2. Stats strip with count-up animation on scroll */}
                <StatsBar />

                {/* 3. Hospital Explorer – Find hospital slots (Meeting/Delivery) */}
                <HospitalExplorer />

                {/* 4. User Personalities – Hospital, Sales Rep, Vendor flipping cards */}
                <UserPersonalitySection />

                {/* 5. Pricing Section */}
                <PricingSection />

                {/* 5. Departments – VMS, DMS, Emergency, Directory, Pro Network, Analytics */}
                <Departments />

                {/* 5. Featured Services – 3 service cards + 6 mini chips */}
                <FeaturedServices />

                {/* 6. Contacts Directory – Find a hospital partner */}
                <DoctorsDirectory />

                {/* 7. Why Choose Us – Dark left panel + testimonial + 6-feature grid */}
                <WhyChooseUs />

                {/* 7.5 Hierarchical Flow / How it Works */}
                <SchedulingFlow />

                {/* 10. Bottom Hero CTA */}
                <BottomHeroCTA />
                
                {/* 9.5 Strategic Partners & Mentors */}
                <PartnersSection />

                {/* 10. Custom Blog Insights Section */}
                <BlogInsightsSection />

                {/* 12. Newsletter Strip – Email subscription */}
                <NewsletterStrip />

                {/* 12. App / WhatsApp Banner */}
                <AppBanner />
            </main>
            <Footer />
            <BackToTop />
        </>
    );
}
