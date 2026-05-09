import React, { useState, useEffect, useRef } from 'react';


export default function FeedbackOverlay({ status }) {
    const [renderStatus, setRenderStatus] = useState(null);
    const audioPlayedRef = useRef(false);

    useEffect(() => {
        if (status) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setRenderStatus(status);
            if (!audioPlayedRef.current) {
                audioPlayedRef.current = true;

                // Use Speech Synthesis instead of random noise for better learning
                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const text = status === 'correct' ? 'Good Job!' : 'Try Again!';
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.pitch = 1.3;
                    utterance.rate = 0.9;
                    const voices = window.speechSynthesis.getVoices();
                    const preferredVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Zira'));
                    if (preferredVoice) utterance.voice = preferredVoice;
                    window.speechSynthesis.speak(utterance);
                }
            }
        } else {
            // Status cleared: fade out delay
            audioPlayedRef.current = false;
            const timer = setTimeout(() => setRenderStatus(null), 500); // wait for fade
            return () => clearTimeout(timer);
        }
    }, [status]);

    if (!renderStatus && !status) return null;

    const displayStatus = status || renderStatus;
    const isVisible = !!status;

    // --- CORRECT: full-screen celebration ---
    if (displayStatus === 'correct') {
        return (
            <div
                className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 pointer-events-none
                    ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                style={{ backgroundColor: 'rgba(34, 197, 94, 0.5)' }}
            >
                <div className={`bg-green-100 rounded-3xl px-20 py-16 border-8 border-green-500 shadow-2xl flex flex-col items-center justify-center transform transition-all duration-500
                    ${isVisible ? 'scale-100 translate-y-0' : 'scale-50 translate-y-20'}`}
                >
                    <div className="text-9xl mb-6 animate-bounce">😃</div>
                    <h2 className="text-7xl font-extrabold text-green-700 drop-shadow-sm">Good Job!</h2>
                </div>
            </div>
        );
    }

    // --- WRONG: small top banner ---
    if (displayStatus === 'wrong') {
        return (
            <div
                className={`fixed inset-x-0 z-50 flex justify-center items-center transition-all duration-500 pointer-events-none
                    ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                style={{ top: '30%' }}
            >
                <div
                    className={`flex flex-col items-center gap-6 px-16 py-10 rounded-3xl shadow-2xl transform transition-all duration-500
                        ${isVisible ? 'scale-100 translate-y-0' : 'scale-75 -translate-y-6'}`}
                    style={{
                        background: 'rgba(239, 68, 68, 0.95)', // Red theme
                        backdropFilter: 'blur(14px)',
                        border: '6px solid rgba(185, 28, 28, 1)'
                    }}
                >
                    <div className="text-8xl animate-pulse">😟</div>
                    <h2 className="text-6xl font-extrabold text-white drop-shadow-lg">Try Again!</h2>
                </div>
            </div>
        );
    }

    return null;
}
