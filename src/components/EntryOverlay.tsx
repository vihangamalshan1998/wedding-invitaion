'use client'

import React, { useState } from 'react';
import styles from './EntryOverlay.module.css';

interface EntryOverlayProps {
    onEnter: () => void;
}

const EntryOverlay: React.FC<EntryOverlayProps> = ({ onEnter }) => {
    const [isVisible, setIsVisible] = useState(true);

    const handleEnter = () => {
        setIsVisible(false);
        // Delay the callback slightly to allow fade-out animation to start
        setTimeout(onEnter, 100);
    };

    if (!isVisible) return null;

    return (
        <div className={`${styles.overlay} ${!isVisible ? styles.hidden : ''}`}>
            <div className={styles.backdrop}></div>
            <div className={styles.content}>
                <span className={styles.flowerIcon}>🌸</span>
                <h1 className={styles.title}>Vihanga & Sanara</h1>
                <p className={styles.subtitle}>Our Wedding Day</p>
                
                <button onClick={handleEnter} className={styles.btnOpen}>
                    Open Invitation
                </button>
            </div>
        </div>
    );
};

export default EntryOverlay;
