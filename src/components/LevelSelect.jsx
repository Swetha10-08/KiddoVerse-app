import React from 'react';

import appleImg from '../assets/apple.png.png';
import bananaImg from '../assets/banana.png.png';
import grapesImg from '../assets/grapes.png.png';

// Import vehicle images from assets
import carImg from '../assets/car-removebg-preview.png';
import busImg from '../assets/bus-removebg-preview.png';
import trainImg from '../assets/train-removebg-preview.png';

// Import animal images from assets
import tigerImg from '../assets/tiger-removebg-preview.png';
import deerImg from '../assets/deer-removebg-preview.png';
import lionImg from '../assets/lion-removebg-preview.png';

// Import heart images from assets
import redHeartImg from '../assets/red-removebg-preview.png';
import blueHeartImg from '../assets/blue-removebg-preview.png';
import greenHeartImg from '../assets/green-removebg-preview.png';
import yellowHeartImg from '../assets/yellow-removebg-preview.png';

const LEVEL_DATA = [
    {
        id: 1, title: 'Find the Fruits', emoji: '🍎🍌🍇',
        images: [appleImg, bananaImg, grapesImg],
        bg: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
        glow: 'rgba(255,107,107,0.5)',
        drip: '#e74c3c',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 2, title: 'Find the Animals', images: [tigerImg, deerImg, lionImg],
        bg: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
        glow: 'rgba(243,156,18,0.5)',
        drip: '#e67e22',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 3, title: 'Find the Shapes', emoji: '🔴🟦⭐',
        bg: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
        glow: 'rgba(52,152,219,0.5)',
        drip: '#2471a3',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 4, title: 'Find the Vehicles', images: [carImg, busImg, trainImg],
        bg: 'linear-gradient(135deg, #8e44ad 0%, #6c3483 100%)',
        glow: 'rgba(142,68,173,0.5)',
        drip: '#7d3c98',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 5, title: 'Find the Hearts', 
        images: [redHeartImg, blueHeartImg, greenHeartImg, yellowHeartImg],
        bg: 'linear-gradient(135deg, #27ae60 0%, #1e8449 100%)',
        glow: 'rgba(39,174,96,0.5)',
        drip: '#229954',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 6, title: 'Missing Patterns (Level 2)', emoji: '🍎_🍇',
        bg: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
        glow: 'rgba(16,185,129,0.5)',
        drip: '#059669',
        btnBg: 'linear-gradient(135deg, #34d399, #10b981)',
    }
];

export default function LevelSelect({ levelsData, categoryTitle, onSelectLevel, onBack }) {
    // Pre-calculate sparkle positions
    const [sparkles] = React.useState(() =>
        Array.from({ length: 25 }).map(() => ({
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 6 + 2}px`,
            delay: `${Math.random() * 4}s`,
            duration: `${Math.random() * 3 + 2}s`,
        }))
    );

    return (
        <div
            className="w-screen h-screen flex flex-col items-center relative overflow-hidden font-sans"
            style={{ background: 'linear-gradient(180deg, #1a0533 0%, #2d1b69 30%, #6b21a8 60%, #c084fc 85%, #f9a8d4 100%)' }}
        >
            {/* Sparkle stars */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {sparkles.map((s, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-white"
                        style={{
                            top: s.top,
                            left: s.left,
                            width: s.size,
                            height: s.size,
                            animation: `twinkle ${s.duration} ease-in-out infinite`,
                            animationDelay: s.delay,
                            opacity: 0.7,
                        }}
                    />
                ))}
            </div>

            {/* Dreamy cloud shapes */}
            <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-0 opacity-30"
                style={{
                    background: 'radial-gradient(ellipse at 20% 100%, rgba(255,255,255,0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(255,192,203,0.4) 0%, transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.3) 0%, transparent 50%)'
                }}
            />

            {/* Header */}
            <div className="relative z-10 w-full max-w-lg flex justify-between items-center pt-8 pb-4 px-6 md:px-2">
                <button
                    onClick={onBack}
                    className="p-3 bg-white/15 hover:bg-white/30 rounded-full backdrop-blur-md transition-all border border-white/25 shadow-lg text-white"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <div className="flex flex-col items-center flex-1 mx-4">
                    <span className="text-4xl mb-1">⭐</span>
                    <h1
                        className="text-3xl md:text-5xl font-black text-white tracking-widest text-center uppercase"
                        style={{
                            textShadow: '0 4px 15px rgba(0,0,0,0.3), 0 0 30px rgba(168,85,247,0.4)',
                        }}
                    >
                        {categoryTitle}
                    </h1>
                </div>
                <div className="w-14" />
            </div>

            {/* Scrollable level cards */}
            <div className="relative z-10 w-full max-w-lg flex-1 overflow-y-auto px-6 pb-8 no-scrollbar">
                <div className="flex flex-col items-center gap-3">
                    {levelsData.map((level, index) => (
                        <React.Fragment key={level.id}>
                            {/* Level Card */}
                            <div
                                className="w-full rounded-[2rem] p-1 relative group cursor-pointer transform hover:scale-[1.03] transition-all duration-300"
                                style={{
                                    boxShadow: `0 8px 32px ${level.glow}, 0 4px 12px rgba(0,0,0,0.2)`,
                                }}
                                onClick={() => onSelectLevel(level.id)}
                            >
                                {/* Card body */}
                                <div
                                    className="relative rounded-[1.8rem] overflow-hidden"
                                    style={{ background: level.bg }}
                                >
                                    {/* Glossy shine top */}
                                    <div
                                        className="absolute top-0 left-0 right-0 h-[45%] pointer-events-none rounded-t-[1.8rem]"
                                        style={{
                                            background: 'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 100%)',
                                        }}
                                    />

                                    {/* Drip effect SVG */}
                                    <div className="absolute -bottom-1 left-0 right-0 pointer-events-none">
                                        <svg viewBox="0 0 400 25" preserveAspectRatio="none" className="w-full h-6">
                                            <path
                                                d="M0,0 L0,5 Q30,5 40,15 Q45,25 50,15 Q55,5 80,5 Q100,5 120,5 Q130,5 140,18 Q145,25 150,18 Q155,5 200,5 Q240,5 260,5 Q270,5 280,16 Q285,25 290,16 Q295,5 340,5 Q360,5 370,14 Q375,22 380,14 Q385,5 400,5 L400,0 Z"
                                                fill={level.drip}
                                                opacity="0.6"
                                            />
                                        </svg>
                                    </div>

                                    <div className="relative z-10 flex items-center justify-between px-6 py-5">
                                        {/* Left section */}
                                        <div className="flex flex-col gap-1">
                                            {/* Level badge */}
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center border-2 border-white/50 shadow-md"
                                                >
                                                    <span className="text-white font-black text-sm">✓</span>
                                                </div>
                                                <span
                                                    className="text-white font-black text-xl tracking-wide"
                                                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.25)' }}
                                                >
                                                    Stage {level.id}
                                                </span>
                                            </div>

                                            {/* Title with emojis or images */}
                                            <div className="flex items-center gap-3 mt-1.5 min-h-[40px]">
                                                {level.images ? (
                                                    <div className="flex items-center gap-2">
                                                        {level.images.map((src, i) => (
                                                            <img key={i} src={src} alt="" className="w-9 h-9 object-contain drop-shadow-md" />
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-3xl leading-none">{level.emoji}</span>
                                                )}
                                                <span
                                                    className="text-white font-bold text-xl md:text-2xl"
                                                    style={{ textShadow: '0 2px 6px rgba(0,0,0,0.2)' }}
                                                >
                                                    {level.title}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Play button */}
                                        <button
                                            className="relative px-6 py-2.5 rounded-full font-black text-base text-amber-900 shadow-lg transform group-hover:scale-105 transition-all duration-300 border-2 border-yellow-300/60"
                                            style={{
                                                background: level.btnBg,
                                                boxShadow: '0 4px 15px rgba(249,202,36,0.4), inset 0 2px 4px rgba(255,255,255,0.3)',
                                            }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onSelectLevel(level.id);
                                            }}
                                        >
                                            {/* Button shine */}
                                            <div
                                                className="absolute top-0 left-0 right-0 h-1/2 rounded-t-full pointer-events-none"
                                                style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 100%)' }}
                                            />
                                            Play
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Arrow connector between levels */}
                            {index < levelsData.length - 1 && (
                                <div className="flex items-center justify-center py-1">
                                    <div className="relative">
                                        <svg width="30" height="28" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 5v14M5 14l7 7 7-7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                                        </svg>
                                        <div className="absolute inset-0 blur-md bg-white/20 rounded-full" />
                                    </div>
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes twinkle {
                    0%, 100% { opacity: 0.3; transform: scale(0.8); }
                    50% { opacity: 1; transform: scale(1.3); }
                }
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
}
