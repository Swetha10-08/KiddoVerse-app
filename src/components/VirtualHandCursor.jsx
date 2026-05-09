import React from 'react';
import { Hand, Grab } from 'lucide-react';

export default function VirtualHandCursor({ x = 0, y = 0, isTracking = false, isGrabbed = false }) {
    if (!isTracking) {
        // Optionally return null or a distinct "searching for hand" UI if MediaPipe isn't tracking
        // For now we'll just center it as a placeholder
        x = window.innerWidth / 2;
        y = window.innerHeight / 2;
    }

    return (
        <div
            className="fixed pointer-events-none z-50 flex items-center justify-center"
            style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: 'translate(-50%, -50%)',
                willChange: 'left, top'
            }}
        >
            <div className="relative">
                {isGrabbed ? (
                    <Grab
                        size={64}
                        className="text-orange-500 drop-shadow-[0_5px_15px_rgba(249,115,22,0.8)] scale-90 transition-transform"
                        strokeWidth={3}
                        fill="rgba(249, 115, 22, 0.6)"
                    />
                ) : (
                    <Hand
                        size={64}
                        className="text-yellow-400 drop-shadow-[0_5px_15px_rgba(250,204,21,0.6)] transition-transform"
                        strokeWidth={2.5}
                        fill="rgba(250, 204, 21, 0.4)"
                    />
                )}
                {/* Glow effect */}
                <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-30 -z-10 animate-pulse"></div>
            </div>
        </div>
    );
}
