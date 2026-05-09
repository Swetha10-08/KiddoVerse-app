import React, { useState, useEffect, useRef } from 'react';
import OptionCard from './OptionCard';
import VirtualHandCursor from './VirtualHandCursor';
import FeedbackOverlay from './FeedbackOverlay';
import useHandTracking from '../hooks/useHandTracking';

// Import fruit images from assets
import appleImg from '../assets/apple.png.png';
import bananaImg from '../assets/banana.png.png';
import grapesImg from '../assets/grapes.png.png';
import orangeImg from '../assets/orange.png.png';

// Import vehicle images from assets
import carImg from '../assets/car-removebg-preview.png';
import busImg from '../assets/bus-removebg-preview.png';
import trainImg from '../assets/train-removebg-preview.png';
import airplaneImg from '../assets/airplane-removebg-preview.png';

// Import animal images from assets
import tigerImg from '../assets/tiger-removebg-preview.png';
import deerImg from '../assets/deer-removebg-preview.png';
import lionImg from '../assets/lion-removebg-preview.png';
import elephantImg from '../assets/elephant-removebg-preview.png';

// Import heart images from assets
import redHeartImg from '../assets/red-removebg-preview.png';
import blueHeartImg from '../assets/blue-removebg-preview.png';
import greenHeartImg from '../assets/green-removebg-preview.png';
import yellowHeartImg from '../assets/yellow-removebg-preview.png';

// Centralised level data
const LEVELS_DATA = {
    1: {
        title: 'Fruits',
        items: [
            { id: 1, name: 'Apple', gradientStart: '#ef4444', gradientEnd: '#b91c1c', imagePath: appleImg, emoji: '🍎' },
            { id: 2, name: 'Banana', gradientStart: '#facc15', gradientEnd: '#eab308', imagePath: bananaImg, emoji: '🍌' },
            { id: 3, name: 'Grapes', gradientStart: '#a855f7', gradientEnd: '#7e22ce', imagePath: grapesImg, emoji: '🍇' },
            { id: 4, name: 'Orange', gradientStart: '#f97316', gradientEnd: '#c2410c', imagePath: orangeImg, emoji: '🍊' },
        ],
        sequence: ['Apple', 'Banana', 'Grapes', 'Orange']
    },
    2: {
        title: 'Animals',
        items: [
            { id: 1, name: 'Tiger', gradientStart: '#facc15', gradientEnd: '#ea580c', imagePath: tigerImg, emoji: '🐯' },
            { id: 2, name: 'Deer', gradientStart: '#a3a3a3', gradientEnd: '#525252', imagePath: deerImg, emoji: '🦌', scale: 1.3 },
            { id: 3, name: 'Lion', gradientStart: '#f59e0b', gradientEnd: '#b45309', imagePath: lionImg, emoji: '🦁' },
            { id: 4, name: 'Elephant', gradientStart: '#60a5fa', gradientEnd: '#2563eb', imagePath: elephantImg, emoji: '🐘' },
        ],
        sequence: ['Tiger', 'Deer', 'Lion', 'Elephant']
    },
    3: {
        title: 'Shapes',
        items: [
            { id: 1, name: 'Circle', gradientStart: '#ef4444', gradientEnd: '#b91c1c', emoji: '🔴' },
            { id: 2, name: 'Square', gradientStart: '#60a5fa', gradientEnd: '#2563eb', emoji: '🟦' },
            { id: 3, name: 'Triangle', gradientStart: '#facc15', gradientEnd: '#eab308', emoji: '🔺' },
            { id: 4, name: 'Star', gradientStart: '#f472b6', gradientEnd: '#db2777', emoji: '⭐' },
        ],
        sequence: ['Circle', 'Square', 'Triangle', 'Star']
    },
    4: {
        title: 'Vehicles',
        items: [
            { id: 1, name: 'Car', gradientStart: '#ef4444', gradientEnd: '#b91c1c', imagePath: carImg, emoji: '🚗' },
            { id: 2, name: 'Bus', gradientStart: '#facc15', gradientEnd: '#eab308', imagePath: busImg, emoji: '🚌' },
            { id: 3, name: 'Train', gradientStart: '#a855f7', gradientEnd: '#7e22ce', imagePath: trainImg, emoji: '🚂' },
            { id: 4, name: 'Airplane', gradientStart: '#38bdf8', gradientEnd: '#0284c7', imagePath: airplaneImg, emoji: '✈️', scale: 1.3 },
        ],
        sequence: ['Car', 'Bus', 'Train', 'Airplane']
    },
    5: {
        title: 'Hearts',
        items: [
            { id: 1, name: 'Red Heart', gradientStart: '#fca5a5', gradientEnd: '#b91c1c', imagePath: redHeartImg, emoji: '❤️' },
            { id: 2, name: 'Blue Heart', gradientStart: '#93c5fd', gradientEnd: '#1d4ed8', imagePath: blueHeartImg, emoji: '💙' },
            { id: 3, name: 'Green Heart', gradientStart: '#86efac', gradientEnd: '#15803d', imagePath: greenHeartImg, emoji: '💚' },
            { id: 4, name: 'Yellow Heart', gradientStart: '#fde047', gradientEnd: '#a16207', imagePath: yellowHeartImg, emoji: '💛' },
        ],
        sequence: ['Red Heart', 'Blue Heart', 'Green Heart', 'Yellow Heart']
    }
};

export default function MainGame({ levelId, onComplete, onBack }) {
    const currentData = LEVELS_DATA[levelId || 1];
    const allOptions = currentData.items;
    const TARGET_SEQUENCE = currentData.sequence;

    const [targetName, setTargetName] = useState(TARGET_SEQUENCE[0]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [feedbackStatus, setFeedbackStatus] = useState(null); // 'correct' | 'wrong' | null
    const [foundCount, setFoundCount] = useState(0); // Progress tracker
    const autoPlayRef = useRef(false); // tracks if auto-play after answer is pending

    const { isReady, handCoords, startTracking, videoRef } = useHandTracking();

    // Simple state for current 4 options
    const [options, setOptions] = useState(allOptions.slice(0, 4));

    const shuffleQuestion = () => {
        const nextCount = foundCount + 1;
        if (nextCount >= TARGET_SEQUENCE.length) {
            onComplete();
            return;
        }

        setFoundCount(nextCount);

        // Keep all 4 options but shuffle their visual positions
        const shuffled = [...allOptions].sort(() => 0.5 - Math.random());
        setOptions(shuffled);

        // Pick the next fruit in the fixed sequence
        const nextTarget = TARGET_SEQUENCE[nextCount];
        autoPlayRef.current = nextTarget; // store for auto-play effect
        setTargetName(nextTarget);
    };

    // Pre-calculate positions to avoid impure Math.random during render
    const [bgFruits] = useState(() =>
        ['🍎', '🍌', '🍊', '🍇', '🍓', '🍉'].map(() => ({
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 90 + 5}%`,
            animDuration: `${Math.random() * 4 + 4}s`,
            animDelay: `${Math.random() * 5}s`
        }))
    );
    const playPromptAudio = (name) => {
        // For prototype, using speech synthesis
        const target = name || targetName;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // cancel any ongoing speech
            const utterance = new SpeechSynthesisUtterance(`Find the ${target}!`);
            utterance.pitch = 1.3;
            utterance.rate = 0.9;
            // try to find a female/childish sounding voice if available
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Zira'));
            if (preferredVoice) utterance.voice = preferredVoice;

            window.speechSynthesis.speak(utterance);
        }
    };

    const handleSelect = (option) => {
        if (feedbackStatus) return; // Prevent multiple selections during feedback

        if (option.name === targetName) {
            setFeedbackStatus('correct');
        } else {
            setFeedbackStatus('wrong');
        }
    };

    // Reset game state when levelId changes
    useEffect(() => {
        setTargetName(TARGET_SEQUENCE[0]);
        setFoundCount(0);
        setFeedbackStatus(null);
        autoPlayRef.current = false;

        // Pick new random 4 options for this level
        const shuffled = [...currentData.items].sort(() => 0.5 - Math.random());
        setOptions(shuffled);

        if (isPlaying) {
            playPromptAudio(TARGET_SEQUENCE[0]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [levelId]);

    // Auto-start tracking and audio when model is ready
    useEffect(() => {
        if (isReady) {
            startTracking();
            setIsPlaying(true);
            const timer = setTimeout(() => {
                playPromptAudio(TARGET_SEQUENCE[0]); // Start with first sequence item
            }, 1000);
            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady]);

    // Auto-dismiss wrong answer after 3 seconds and resume tracking
    // This lives in MainGame so it is NOT affected by stale closures in child components
    useEffect(() => {
        if (feedbackStatus === 'wrong') {
            const timer = setTimeout(() => {
                setFeedbackStatus(null); // Clear feedback → tracking resumes instantly
            }, 3000);
            return () => clearTimeout(timer); // Cleanup on unmount
        }
        if (feedbackStatus === 'correct') {
            const timer = setTimeout(() => {
                shuffleQuestion();
                setFeedbackStatus(null);
            }, 2000);
            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [feedbackStatus]);

    // Auto-play audio whenever target changes during gameplay (after each correct answer)
    useEffect(() => {
        if (isPlaying && autoPlayRef.current) {
            const name = autoPlayRef.current;
            autoPlayRef.current = false;
            const timer = setTimeout(() => playPromptAudio(name), 600);
            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [targetName, isPlaying]);

    // Repeat audio prompt if user select wrong fruit (after feedback clears)
    const prevFeedbackRef = useRef(null);
    useEffect(() => {
        if (prevFeedbackRef.current === 'wrong' && feedbackStatus === null) {
            playPromptAudio(targetName);
        }
        prevFeedbackRef.current = feedbackStatus;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [feedbackStatus, targetName]);

    // Called by FeedbackOverlay (kept for correct answer animation cleanup)
    const handleFeedbackComplete = () => { }; // Timing now controlled by useEffect above

    return (
        <div className="w-screen h-screen flex flex-col items-center bg-slate-900 overflow-hidden relative font-sans">
            {/* Video Background (mirrored to match user movements) */}
            <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover z-0 scale-x-[-1]" playsInline autoPlay muted />

            {/* Dark overlay to make the video feed slightly darker for better UI contrast */}
            <div className="absolute inset-0 bg-black/40 w-full h-full pointer-events-none z-0"></div>

            {/* Playful Background Pattern over the video */}
            <div className="absolute inset-0 opacity-20 pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>

            {/* Subtle floating background emojis for children based on level */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
                {allOptions.map((opt, i) => {
                    // Use precalculated background fruit logic if limited elements (for simplicity using matching indexes)
                    const bgStyles = bgFruits[i % bgFruits.length];
                    return (
                        <div
                            key={i}
                            className="absolute text-5xl animate-float"
                            style={{
                                top: bgStyles.top,
                                left: bgStyles.left,
                                animation: `float ${bgStyles.animDuration} ease-in-out infinite`,
                                animationDelay: bgStyles.animDelay
                            }}
                        >
                            {opt.emoji}
                        </div>
                    );
                })}
            </div>

            <FeedbackOverlay status={feedbackStatus} onComplete={handleFeedbackComplete} />

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(10deg); }
                }
                @keyframes sparkle {
                    0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
                    50% { transform: scale(1.2) rotate(180deg); opacity: 1; }
                }
                @keyframes bounce-soft {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes wiggle {
                    0%, 100% { transform: rotate(-5deg); }
                    50% { transform: rotate(5deg); }
                }
                .animate-float {
                    animation: float 5s ease-in-out infinite;
                }
                .animate-sparkle {
                    animation: sparkle 3s ease-in-out infinite;
                }
                .animate-bounce-soft {
                    animation: bounce-soft 4s ease-in-out infinite;
                }
                .animate-wiggle {
                    animation: wiggle 2s ease-in-out infinite;
                }
            `}</style>

            <div className="h-[30%] md:h-[25%] w-full flex flex-col items-center justify-center z-10 relative px-4 pointer-events-none pt-4">
                {/* Compact Curved Ribbon Banner */}
                <div className="relative group flex flex-col items-center transform scale-90 md:scale-100">
                    <div className="relative bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 px-12 py-5 rounded-full shadow-[0_15px_35px_rgba(244,63,94,0.3)] border-b-4 border-rose-700/30 animate-bounce-soft flex items-center justify-center">
                        {/* Curved Ribbon "Wings" */}
                        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-rose-600 rounded-full -z-10 shadow-sm"></div>
                        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-rose-600 rounded-full -z-10 shadow-sm"></div>

                        {/* Back Button */}
                        <button
                            onClick={onBack}
                            className="absolute -left-20 md:-left-28 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur transition-all border border-white/30 text-white z-20 pointer-events-auto"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        </button>

                        <h1 className="text-3xl md:text-5xl font-black text-white tracking-wide drop-shadow-[0_3px_5px_rgba(0,0,0,0.2)] flex items-center gap-4">
                            <span className="text-4xl md:text-6xl animate-wiggle inline-block leading-none">
                                {allOptions.find(o => o.name === targetName)?.imagePath ? (
                                    <img src={allOptions.find(o => o.name === targetName).imagePath} alt="" className="w-12 h-12 md:w-16 md:h-16 object-contain" />
                                ) : (
                                    allOptions.find(o => o.name === targetName)?.emoji || '✨'
                                )}
                            </span>
                            <span className="leading-tight">Find the {targetName}!</span>
                        </h1>
                    </div>
                </div>

                {/* Small Rounded Progress Pill */}
                <div className="mt-6 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.1)] border-[2px] border-pink-100 flex items-center gap-3">
                    <span className="text-pink-600 font-extrabold text-xl md:text-2xl">
                        ⭐ Progress: {foundCount}/4
                    </span>
                    {/* Tiny Star Track */}
                    <div className="flex gap-1 ml-1">
                        {[0, 1, 2, 3].map(i => (
                            <span key={i} className={`text-xl transition-all duration-300 ${i < foundCount ? 'scale-125' : 'opacity-20 blur-[0.5px] grayscale'}`}>
                                ⭐
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="h-[65%] md:h-[70%] w-full max-w-7xl p-2 md:p-4 relative z-10 flex items-center justify-center">
                <div className="w-full h-full max-h-[1000px] grid grid-cols-2 grid-rows-2 gap-8 md:gap-16 place-items-center">
                    {options.map((opt) => (
                        <div key={opt.id} className="w-full h-full flex items-center justify-center">
                            <OptionCard
                                option={opt}
                                onSelect={() => handleSelect(opt)}
                                handCoords={handCoords}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <VirtualHandCursor x={handCoords.x} y={handCoords.y} isTracking={handCoords.isTracking} />
        </div>
    );
}
