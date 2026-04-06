'use client'

import React from 'react';
import Image from 'next/image';
import styles from './PhotoGallery.module.css';

const PhotoGallery = () => {
    const images = [
        { src: '/images/couple-4.jpg', alt: 'Wedding Couple 4' },
        { src: '/images/couple-12.jpg', alt: 'Wedding Couple 12' },
        { src: '/images/couple-9.jpg', alt: 'Wedding Couple 9' },
        { src: '/images/couple-8.jpg', alt: 'Wedding Couple 8' },
        { src: '/images/couple-10.jpg', alt: 'Wedding Couple 10' },
        { src: '/images/couple-13.jpg', alt: 'Wedding Couple 13' },
        { src: '/images/couple-14.jpg', alt: 'Wedding Couple 14' },
        { src: '/images/couple-15.jpg', alt: 'Wedding Couple 15' },
        { src: '/images/couple-16.jpg', alt: 'Wedding Couple 16' },
    ];

    return (
        <section className={styles.gallerySection}>
            <div className="container">
                <h2 className="text-center">Our Moments</h2>
                <div className={styles.galleryGrid}>
                    {images.map((image, index) => (
                        <div key={index} className={`${styles.imageWrapper} animate-fade-in delay-${(index + 1) * 100}`}>
                            <Image 
                                src={image.src} 
                                alt={image.alt} 
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className={styles.image}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PhotoGallery;
