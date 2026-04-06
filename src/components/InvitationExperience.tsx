'use client'

import React from 'react';
import EntryOverlay from './EntryOverlay';
import BackgroundMusic from './BackgroundMusic';

const InvitationExperience = () => {
    const handleEnter = () => {
        // Trigger the music start when the invitation is opened
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('start-wedding-music'));
        }
    };

    return (
        <>
            <EntryOverlay onEnter={handleEnter} />
            <BackgroundMusic />
        </>
    );
};

export default InvitationExperience;
