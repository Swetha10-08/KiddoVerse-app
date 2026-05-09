import React, { useState } from 'react';

import appleImg from '../assets/apple.png.png';
import bananaImg from '../assets/banana.png.png';
import grapesImg from '../assets/grapes.png.png';
import orangeImg from '../assets/orange.png.png';

// Import vehicle images 
import carImg from '../assets/car-removebg-preview.png';
import busImg from '../assets/bus-removebg-preview.png';
import airplaneImg from '../assets/airplane-removebg-preview.png';

// Import animal images
import tigerImg from '../assets/tiger-removebg-preview.png';
import lionImg from '../assets/lion-removebg-preview.png';

const MIXED_IMAGES = [appleImg, carImg, tigerImg, bananaImg, busImg, lionImg, orangeImg, airplaneImg];
const EMOJI_ITEMS = ['🔴', '💚', '⭐', '✨', '🐘', '🚢', '🚆', '🍉'];

function FloatingItem({ item, style }) {
    const isImage = typeof item === 'object' && item.src;
    return (
        <div
            className="absolute pointer-events-none select-none"
            style={{
                ...style,
                animation: `floatUp ${style.duration} ease-in-out infinite`,
                animationDelay: style.delay,
            }}
        >
            {isImage ? (
                <img src={item.src} alt="" style={{ width: style.fontSize, height: style.fontSize, objectFit: 'contain', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }} draggable={false} />
            ) : (
                <span style={{ fontSize: style.fontSize }}>{item}</span>
            )}
        </div>
    );
}

export default function LandingPage({ onPlay }) {
    const [pressed, setPressed] = useState(false);
    const [floatingItems] = useState(() => {
        const allItems = [
            ...MIXED_IMAGES.map(src => ({ src })),
            ...EMOJI_ITEMS
        ];
        return Array.from({ length: 15 }, (_, i) => ({
            item: allItems[i % allItems.length],
            style: {
                left: `${5 + Math.random() * 90}%`,
                top: `${10 + Math.random() * 80}%`,
                duration: `${4 + Math.random() * 5}s`,
                delay: `${Math.random() * 4}s`,
                opacity: 0.15 + Math.random() * 0.15,
                fontSize: `${40 + Math.random() * 52}px`,
            },
        }));
    });

    const handlePlay = () => {
        setPressed(true);
        setTimeout(() => onPlay(), 420);
    };

    return (
        <div
            className="w-screen h-screen flex flex-col items-center justify-center relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #1a0533 0%, #0f172a 40%, #0c1f4a 70%, #0f172a 100%)',
            }}
        >
            {/* Animated glowing orbs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div style={{
                    position: 'absolute', width: 600, height: 600,
                    borderRadius: '50%', top: '-100px', left: '-150px',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)',
                    animation: 'pulse 6s ease-in-out infinite',
                }} />
                <div style={{
                    position: 'absolute', width: 500, height: 500,
                    borderRadius: '50%', bottom: '-80px', right: '-100px',
                    background: 'radial-gradient(circle, rgba(56,189,248,0.16) 0%, transparent 70%)',
                    animation: 'pulse 8s ease-in-out infinite 2s',
                }} />
                <div style={{
                    position: 'absolute', width: 400, height: 400,
                    borderRadius: '50%', top: '40%', right: '10%',
                    background: 'radial-gradient(circle, rgba(251,146,60,0.12) 0%, transparent 70%)',
                    animation: 'pulse 7s ease-in-out infinite 1s',
                }} />
            </div>

            {/* Floating items decorations */}
            {floatingItems.map((f, i) => (
                <FloatingItem key={i} item={f.item} style={f.style} />
            ))}

            {/* Dot grid pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-10"
                style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px' }}
            />

            {/* Main content */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-6 text-center h-full pt-10">

                {/* App icon — Trophy as a central world icon */}
                <div className="relative mb-4">
                    <div style={{
                        width: 'clamp(120px, 20vw, 180px)',
                        height: 'clamp(120px, 20vw, 180px)',
                        fontSize: 'clamp(80px, 15vw, 120px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        filter: 'drop-shadow(0 0 40px rgba(245,158,11,0.5)) drop-shadow(0 16px 32px rgba(0,0,0,0.4))',
                        animation: 'bounce 2.2s ease-in-out infinite',
                    }}>
                        🌍
                    </div>
                </div>

                {/* App name */}
                <div className="mb-4">
                    <h1 style={{
                        fontSize: 'clamp(3.5rem, 12vw, 7.5rem)',
                        fontWeight: 900,
                        letterSpacing: '-2px',
                        lineHeight: 0.9,
                        background: 'linear-gradient(135deg, #fde68a 0%, #fb923c 35%, #f472b6 65%, #a78bfa 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        filter: 'drop-shadow(0 4px 24px rgba(251,146,60,0.4))',
                        fontFamily: "'Fredoka One', 'Nunito', sans-serif",
                    }}>
                        KiddoVerse
                    </h1>
                    <p style={{
                        color: 'rgba(255,255,255,0.75)',
                        fontSize: 'clamp(1.4rem, 4.5vw, 2.2rem)',
                        fontWeight: 800,
                        letterSpacing: '0.05em',
                        marginTop: '16px',
                    }}>
                        ✨ A fun learning world for Kids ✨
                    </p>
                </div>

                {/* Diverse images row */}
                <div style={{
                    display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    padding: '12px 28px',
                    borderRadius: '2rem',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                }}>
                    {MIXED_IMAGES.slice(0, 5).map((src, i) => (
                        <img
                            key={i}
                            src={src}
                            alt=""
                            style={{
                                width: 'clamp(45px, 9vw, 80px)',
                                height: 'clamp(45px, 9vw, 80px)',
                                objectFit: 'contain',
                                animation: `bounce 2.2s ease-in-out infinite`,
                                animationDelay: `${i * 0.25}s`,
                                filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.35))',
                            }}
                            draggable={false}
                        />
                    ))}
                </div>

                {/* PLAY NOW button */}
                <div className="mt-4">
                    <button
                        onClick={handlePlay}
                        style={{
                            padding: '18px 64px',
                            borderRadius: '9999px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: 'clamp(1.5rem, 4vw, 2.22rem)',
                            fontWeight: 900,
                            letterSpacing: '1px',
                            color: '#fff',
                            background: pressed
                                ? 'linear-gradient(135deg, #16a34a, #15803d)'
                                : 'linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #15803d 100%)',
                            boxShadow: pressed
                                ? '0 4px 0 #14532d, 0 8px 30px rgba(34,197,94,0.3)'
                                : '0 10px 0 #14532d, 0 20px 50px rgba(34,197,94,0.45), inset 0 1px 0 rgba(255,255,255,0.25)',
                            transform: pressed ? 'translateY(4px) scale(0.97)' : 'translateY(0) scale(1)',
                            transition: 'all 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                            outline: 'none',
                            WebkitTapHighlightColor: 'transparent',
                            animation: pressed ? 'none' : 'playPulse 2.5s ease-in-out infinite',
                        }}
                    >
                        🌟 PLAY NOW 🌟
                    </button>
                    
                    {/* Tagline below button */}
                    <p style={{
                        color: 'rgba(255,255,255,0.45)',
                        fontSize: '1.2rem',
                        fontWeight: 600,
                        marginTop: '20px',
                    }}>
                        For little ones aged 2 – 4 years 👶
                    </p>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@700;900&display=swap');

                @keyframes floatUp {
                    0%   { transform: translateY(0px) rotate(-5deg); }
                    50%  { transform: translateY(-22px) rotate(5deg); }
                    100% { transform: translateY(0px) rotate(-5deg); }
                }
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50%       { transform: translateY(-10px); }
                }
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50%       { transform: scale(1.12); opacity: 0.7; }
                }
                @keyframes playPulse {
                    0%, 100% { box-shadow: 0 8px 0 #14532d, 0 16px 40px rgba(34,197,94,0.45), inset 0 1px 0 rgba(255,255,255,0.25); transform: scale(1); }
                    50%       { box-shadow: 0 8px 0 #14532d, 0 20px 60px rgba(34,197,94,0.65), inset 0 1px 0 rgba(255,255,255,0.25); transform: scale(1.04); }
                }
            `}</style>
        </div>
    );
}
