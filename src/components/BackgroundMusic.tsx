'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react';
import styles from './BackgroundMusic.module.css';

const MAIN_SONG = "/audio/main.mp3";

const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePlay = useCallback(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play().then(() => {
                    setIsPlaying(true);
                }).catch(error => {
                    console.error("Audio playback failed:", error);
                });
            }
        }
    }, [isPlaying]);

    // Handle initial interaction for autoplay
    useEffect(() => {
        const handleStartMusic = () => {
            if (audioRef.current) {
                audioRef.current.play()
                    .then(() => {
                        setIsPlaying(true);
                    })
                    .catch(e => console.error("Event-based play failed:", e));
            }
        };

        const handleFirstInteraction = () => {
            if (!isPlaying && audioRef.current) {
                audioRef.current.play()
                    .then(() => {
                        setIsPlaying(true);
                        cleanup();
                    })
                    .catch(() => {});
            }
        };

        const cleanup = () => {
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('scroll', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
            document.removeEventListener('mousedown', handleFirstInteraction);
            window.removeEventListener('start-wedding-music', handleStartMusic);
        };

        document.addEventListener('click', handleFirstInteraction);
        document.addEventListener('scroll', handleFirstInteraction);
        document.addEventListener('touchstart', handleFirstInteraction);
        document.addEventListener('mousedown', handleFirstInteraction);
        window.addEventListener('start-wedding-music', handleStartMusic);
        
        return cleanup;
    }, [isPlaying]);

    return (
        <div className={styles.musicContainer}>
            <div className={`${styles.musicControls} ${isPlaying ? styles.playing : ''}`}>
                <div className={styles.songInfo}>
                    <span>Wedding Music</span>
                </div>
                
                <button 
                    onClick={togglePlay}
                    className={`${styles.btnMusic} ${isPlaying ? styles.playing : ''}`}
                    aria-label={isPlaying ? "Mute Music" : "Play Music"}
                >
                    {isPlaying ? '🔊' : '🔇'}
                    {isPlaying && (
                        <div className={styles.visualizer}>
                            <div className={styles.bar}></div>
                            <div className={styles.bar}></div>
                            <div className={styles.bar}></div>
                        </div>
                    )}
                </button>
            </div>

            <audio 
                ref={audioRef}
                src={MAIN_SONG}
                loop
                preload="auto"
            />
        </div>
    );
};

export default BackgroundMusic;
