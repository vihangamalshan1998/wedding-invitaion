'use client'

import React from 'react';
import Image from 'next/image';
import styles from './Location.module.css';

const Location = () => {
    return (
        <section className={styles.locationSection}>
            <div className={styles.container}>
                <h2 className={styles.title}>Scan for Location</h2>
                
                <div className={styles.qrCard}>
                    <div className={styles.qrWrapper}>
                        <Image 
                            src="/images/qr-code.png" 
                            alt="Scan for Location QR Code" 
                            width={220}
                            height={220}
                            className={styles.qrImage}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.summaryFooter}>
                <h3 className={styles.names}>Vihanga & Sanara</h3>
                <p className={styles.date}>07.05.2026 | Morning | 9:00 AM - 4:20 PM</p>
            </div>
        </section>
    );
};

export default Location;
