'use client'

import React, { useState } from 'react';
import { submitRsvp } from '@/app/actions';
import styles from '@/app/page.module.css';

const RsvpForm = () => {
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAttending, setIsAttending] = useState(true);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);
        
        const formData = new FormData(e.currentTarget);
        const result = await submitRsvp(formData);
        
        if (result.error) {
            setStatus({ type: 'error', message: result.error });
        } else if (result.success) {
            setStatus({ type: 'success', message: 'Thank you for your RSVP! We look forward to celebrating with you.' });
            (e.target as HTMLFormElement).reset();
            setIsAttending(true); // Reset to default
        }
        
        setIsSubmitting(false);
    };

    return (
        <div className={`glass-panel ${styles.rsvpContainer}`}>
            <h2 className={`${styles.sectionTitle} text-center`}>RSVP</h2>
            
            {status && (
                <div className={`${styles.statusMessage} ${status.type === 'success' ? styles.statusSuccess : styles.statusError}`}>
                    {status.message}
                </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Full Name *</label>
                    <input type="text" id="name" name="name" className={styles.input} required placeholder="Jane Doe" />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email Address</label>
                    <input type="email" id="email" name="email" className={styles.input} required placeholder="jane@example.com" />
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Will you be attending? *</label>
                    <div className={styles.radioGroup}>
                        <label className={styles.radioLabel}>
                            <input 
                                type="radio" 
                                name="isAttending" 
                                value="yes" 
                                className={styles.radioInput} 
                                checked={isAttending}
                                onChange={() => setIsAttending(true)}
                                required 
                            />
                            Joyfully Accepts
                        </label>
                        <label className={styles.radioLabel}>
                            <input 
                                type="radio" 
                                name="isAttending" 
                                value="no" 
                                className={styles.radioInput} 
                                checked={!isAttending}
                                onChange={() => setIsAttending(false)}
                                required 
                            />
                            Regretfully Declines
                        </label>
                    </div>
                </div>

                {isAttending && (
                    <div className={styles.formGroup}>
                        <label htmlFor="guestCount" className={styles.label}>Total number of guests (including you) *</label>
                        <select id="guestCount" name="guestCount" className={styles.select} required>
                            <option value="1">1 person</option>
                            <option value="2">2 people</option>
                            <option value="3">3 people</option>
                            <option value="4">4 people</option>
                            <option value="5">5 people</option>
                        </select>
                    </div>
                )}

                <div className={styles.formGroup}>
                    <label htmlFor="wishes" className={styles.label}>Wishes</label>
                    <textarea 
                        id="wishes" 
                        name="wishes" 
                        className={styles.textarea} 
                        placeholder="Any message for the couple?"
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Send RSVP'}
                </button>
            </form>
        </div>
    );
};

export default RsvpForm;
