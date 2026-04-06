'use client'

import React from 'react';
import styles from './WishesCarousel.module.css';

interface Wish {
    name: string;
    wishes: string | null;
}

const WishesCarousel = ({ wishes }: { wishes: Wish[] }) => {
    if (!wishes || wishes.length === 0) return null;

    // Duplicate wishes to create an infinite scroll effect
    const extendedWishes = [...wishes, ...wishes, ...wishes];

    return (
        <section className={styles.wishesSection}>
            <div className="container">
                <h2 className="text-center">Wishes from Our Loved Ones</h2>
                <div className={styles.carouselWrapper}>
                    <div className={styles.track}>
                        {extendedWishes.map((wish, index) => (
                            <div key={index} className={styles.wishCard}>
                                <p className={styles.wishText}>"{wish.wishes}"</p>
                                <p className={styles.wishAuthor}>- {wish.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WishesCarousel;
