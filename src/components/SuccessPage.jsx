import React, { useEffect } from 'react';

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

const LEVEL_SUCCESS = {
    1: {
        title: "Fruit Master!",
        label: "fruits",
        subtitle: "You found all the delicious fruits!",
        images: [appleImg, bananaImg, grapesImg, orangeImg],
        color: "from-orange-400 to-red-500"
    },
    2: {
        title: "Animal Expert!",
        label: "animals",
        subtitle: "You met all the cute animals!",
        images: [tigerImg, deerImg, lionImg, elephantImg],
        color: "from-yellow-400 to-orange-500"
    },
    3: {
        title: "Shape Whiz!",
        label: "shapes",
        subtitle: "You discovered all the shapes!",
        emojis: ["🔴", "🟦", "🔺", "⭐"],
        color: "from-blue-400 to-indigo-500"
    },
    4: {
        title: "Vehicle Captain!",
        label: "vehicles",
        subtitle: "You spotted all the vehicles!",
        images: [carImg, busImg, trainImg, airplaneImg],
        color: "from-sky-400 to-blue-600"
    },
    5: {
        title: "Heart Hero!",
        label: "hearts",
        subtitle: "You collected all the lovely hearts!",
        images: [redHeartImg, blueHeartImg, greenHeartImg, yellowHeartImg],
        color: "from-pink-400 to-rose-600"
    }
};

const LEVEL_2_SUCCESS = {
    1: {
        title: "Letter Whiz!",
        label: "letters",
        subtitle: "Awesome! You found all the letters!",
        emojis: ["A", "B", "C", "D"],
        color: "from-blue-400 to-indigo-500"
    },
    2: {
        title: "Animal Expert!",
        label: "animals",
        subtitle: "Awesome! You found all the animals!",
        images: [tigerImg, deerImg, lionImg, elephantImg],
        color: "from-yellow-400 to-orange-500"
    },
    3: {
        title: "Fruit Master!",
        label: "fruits",
        subtitle: "Awesome! You found all the fruits!",
        images: [appleImg, bananaImg, grapesImg, orangeImg],
        color: "from-orange-400 to-red-500"
    },
    4: {
        title: "Color Champion!",
        label: "colors",
        subtitle: "Awesome! You found all the colors!",
        images: [redHeartImg, blueHeartImg, greenHeartImg, yellowHeartImg],
        color: "from-purple-400 to-pink-500"
    },
    5: {
        title: "Number Genius!",
        label: "numbers",
        subtitle: "Awesome! You found all the numbers!",
        emojis: ["1", "2", "3", "4"],
        color: "from-cyan-400 to-blue-500"
    }
};

export default function SuccessPage({ categoryId = 1, levelId, onReset, onHome, hasNextLevel, onNextLevel }) {
    const dataSource = categoryId === 2 ? LEVEL_2_SUCCESS : LEVEL_SUCCESS;
    const data = dataSource[levelId] || dataSource[1];

    useEffect(() => {
        // Voice over on mount
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            
            // For Level 2 we want to say the subtitle exactly
            const speechText = categoryId === 2 
                ? data.subtitle 
                : `Awesome! You found all the ${data.label}`;
            
            const utterance = new SpeechSynthesisUtterance(speechText);
            utterance.pitch = 1.4;
            utterance.rate = 0.9;
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Zira'));
            if (preferredVoice) utterance.voice = preferredVoice;
            window.speechSynthesis.speak(utterance);
        }
    }, [data.subtitle, data.label, categoryId]);

    const [confetti] = React.useState(() =>
        Array.from({ length: 40 }).map(() => ({
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 20 + 20}px`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 2 + 2}s`
        }))
    );

    const [blooms] = React.useState(() =>
        Array.from({ length: 15 }).map(() => ({
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 90 + 5}%`,
            emoji: ['🌸', '🌼', '🌻', '🌺', '🌷'][Math.floor(Math.random() * 5)],
            animationDelay: `${Math.random() * 2}s`
        }))
    );

    return (
        <div className="w-screen h-screen flex flex-col items-center justify-center relative overflow-hidden font-sans" style={{ background: '#0f172a' }}>
            {/* Animated stars in background */}
            <div className="absolute inset-0 pointer-events-none">
                {confetti.map((style, i) => (
                    <div
                        key={i}
                        className="absolute animate-sparkle"
                        style={{
                            top: style.top,
                            left: style.left,
                            fontSize: style.size,
                            animationDelay: style.animationDelay,
                            animationDuration: style.animationDuration,
                            opacity: 0.8
                        }}
                    >
                        ⭐
                    </div>
                ))}
            </div>

            {/* Blooming elements */}
            <div className="absolute inset-0 pointer-events-none">
                {blooms.map((bloom, i) => (
                    <div
                        key={i}
                        className="absolute text-5xl md:text-6xl animate-bloom"
                        style={{
                            top: bloom.top,
                            left: bloom.left,
                            animationDelay: bloom.animationDelay
                        }}
                    >
                        {bloom.emoji}
                    </div>
                ))}
            </div>

            <div className="z-10 bg-white/10 backdrop-blur-xl p-8 md:p-12 rounded-[3.5rem] border-8 border-yellow-400 shadow-[0_0_100px_rgba(250,204,21,0.4)] text-center flex flex-col items-center gap-6 md:gap-8 max-w-[90vw]">
                <div className="text-8xl md:text-9xl animate-tada">🏆</div>

                <h2 className="text-4xl md:text-7xl font-black text-white tracking-tight drop-shadow-2xl">
                    Awesome! <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-300 bg-[length:200%_auto] animate-shimmer">
                        You found all the {data.label}!
                    </span>
                </h2>

                <p className="text-xl md:text-3xl font-bold text-white/90 drop-shadow-md -mt-2">
                    {data.subtitle}
                </p>

                <div className="flex gap-4 items-center bg-white/5 p-6 rounded-3xl border border-white/10">
                    {data.images ? data.images.map((src, i) => (
                        <img key={i} src={src} alt="" className="w-16 h-16 md:w-24 md:h-24 object-contain animate-float" style={{ animationDelay: `${i * 0.2}s`, filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.5))' }} draggable={false} />
                    )) : data.emojis ? data.emojis.map((e, i) => (
                        <span key={i} className="animate-float text-6xl md:text-7xl" style={{ animationDelay: `${i * 0.2}s` }}>
                            {e}
                        </span>
                    )) : null}
                </div>

                <div className="flex flex-col sm:flex-row gap-6 mt-8 w-full max-w-2xl z-10 px-4">
                    {hasNextLevel && (
                        <button
                            onClick={onNextLevel}
                            className="flex-1 py-5 px-6 bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-300 hover:to-green-400 text-white font-black text-xl md:text-2xl rounded-2xl shadow-2xl transform transition hover:scale-105 active:scale-95 flex items-center justify-center gap-3 border-b-8 border-green-700 animate-bounce-soft"
                        >
                            <span>⏩</span> Next Stage
                        </button>
                    )}
                    <button
                        onClick={onReset}
                        className="flex-1 py-5 px-6 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-white font-black text-xl md:text-2xl rounded-2xl shadow-2xl transform transition hover:scale-105 active:scale-95 flex items-center justify-center gap-3 border-b-8 border-orange-700"
                    >
                        <span>🔄</span> Levels
                    </button>
                    <button
                        onClick={onHome}
                        className="flex-1 py-5 px-6 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-black text-xl md:text-2xl rounded-2xl shadow-2xl transform transition hover:scale-105 active:scale-95 border-2 border-white/30 flex items-center justify-center gap-3"
                    >
                        <span>🏠</span> Home
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes sparkle {
                    0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
                    50% { transform: scale(1) rotate(180deg); opacity: 0.8; }
                }
                @keyframes bloom {
                    0% { transform: scale(0) rotate(-45deg); opacity: 0; }
                    60% { transform: scale(1.2) rotate(10deg); opacity: 1; }
                    100% { transform: scale(1) rotate(0deg); opacity: 0.8; }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                }
                @keyframes tada {
                    0% { transform: scale(1); }
                    10%, 20% { transform: scale(0.9) rotate(-3deg); }
                    30%, 50%, 70%, 90% { transform: scale(1.1) rotate(3deg); }
                    40%, 60%, 80% { transform: scale(1.1) rotate(-3deg); }
                    100% { transform: scale(1) rotate(0); }
                }
                @keyframes shimmer {
                    0% { bg-position: 0% 50%; }
                    100% { bg-position: 100% 50%; }
                }
                .animate-sparkle { animation: sparkle 4s ease-in-out infinite; }
                .animate-bloom { animation: bloom 2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
                .animate-float { animation: float 3s ease-in-out infinite; }
                .animate-tada { animation: tada 1.5s ease-in-out infinite; }
                .animate-shimmer { background-size: 200% auto; animation: shimmer 3s linear infinite; }
                @keyframes bounce-soft {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-bounce-soft { animation: bounce-soft 2s ease-in-out infinite; }
            `}</style>
        </div>
    );
}
