'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import ScheduleMeetingModal from '@/components/ScheduleMeetingModal/ScheduleMeetingModal';

interface ScheduleMeetingModalContextType {
    open: () => void;
    close: () => void;
}

const ScheduleMeetingModalContext = createContext<ScheduleMeetingModalContextType | undefined>(undefined);

export function ScheduleMeetingModalProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    const open = () => setIsOpen(true);
    const close = () => setIsOpen(false);

    return (
        <ScheduleMeetingModalContext.Provider value={{ open, close }}>
            {children}
            {/* render modal at top-level */}
            {isOpen && <ScheduleMeetingModal />}
        </ScheduleMeetingModalContext.Provider>
    );
}

export function useScheduleMeetingModal() {
    const ctx = useContext(ScheduleMeetingModalContext);
    if (!ctx) {
        throw new Error('useScheduleMeetingModal must be used within a ScheduleMeetingModalProvider');
    }
    return ctx;
}
