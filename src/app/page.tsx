import React from 'react';
import Image from 'next/image';
import styles from './page.module.css';
import { getWishes } from './actions';
import RsvpForm from '@/components/RsvpForm';
import PhotoGallery from '@/components/PhotoGallery';
import WishesCarousel from '@/components/WishesCarousel';
import InvitationExperience from '@/components/InvitationExperience';
import Location from '@/components/Location';

export default async function Home() {
    const { wishes } = await getWishes();

    return (
        <main className={styles.main}>
            <InvitationExperience />
            
            {/* Hero Section */}
            <section className={styles.hero}>
                <Image 
                    src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=2000" 
                    alt="Wedding floral background"
                    fill
                    unoptimized
                    priority
                    className={styles.heroBackground}
                />
                <div className={styles.heroOverlay}></div>
                <div className={`${styles.heroContent} animate-fade-in`}>
                    <p className={styles.date}>Save the Date | Thursday, May 7, 2026</p>
                    <h1 className={styles.names}>Vihanga & Sanara</h1>
                    <p className={styles.invitationText}>Ramadia Grand | Morning | 9:00 AM - 4:20 PM</p>
                    <a href="#rsvp" className="btn btn-accent delay-500 animate-fade-in">RSVP Now</a>
                </div>
            </section>

            {/* Our Story Section */}
            <section className={styles.storySection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Our Story</h2>
                    <div className={styles.storyContent}>
                        <p>From a chance meeting to a lifetime of love, our journey has been an incredible adventure. We've laughed together, grown together, and now we are so excited to say "I do" surrounded by our closest friends and family. Your presence would mean the world to us.</p>
                    </div>
                </div>
            </section>

            {/* Photo Gallery Section */}
            <PhotoGallery />

            {/* RSVP Section */}
            <section id="rsvp" className={styles.rsvpSection}>
                <div className="container">
                    <RsvpForm />
                </div>
            </section>

            {/* Wishes Carousel Section */}
            {wishes.length > 0 && <WishesCarousel wishes={wishes} />}

            {/* Location Section */}
            <Location />
        </main>
    );
}
