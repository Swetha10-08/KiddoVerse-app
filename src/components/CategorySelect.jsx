import React from 'react';

// You can use placeholder emojis for the categories
export default function CategorySelect({ onSelectCategory, onBack }) {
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
            className="w-screen h-screen flex flex-col items-center justify-center relative overflow-hidden font-sans"
            style={{ background: 'linear-gradient(180deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)' }}
        >
            {/* Sparkle stars */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {sparkles.map((s, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-white animate-pulse"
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

            {/* Header */}
            <div className="absolute top-8 left-0 right-0 z-10 w-full flex justify-between items-center px-6 md:px-12">
                <button
                    onClick={onBack}
                    className="p-3 md:p-4 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-all border border-white/30 shadow-lg text-white"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
            </div>

            <div className="z-10 text-center mb-12">
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-widest drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)] mb-4">
                    CHOOSE GAME
                </h1>
                <p className="text-2xl text-blue-100 font-bold drop-shadow-md">What would you like to play?</p>
            </div>

            {/* Main Category Cards */}
            <div className="z-10 w-full max-w-5xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-6">
                
                {/* Level 1 Card */}
                <div
                    onClick={() => onSelectCategory(1)}
                    className="group relative w-full md:w-1/2 max-w-sm rounded-[3rem] cursor-pointer transform hover:scale-[1.05] hover:-translate-y-2 transition-all duration-300"
                    style={{
                        background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                        boxShadow: '0 20px 40px rgba(234,88,12,0.4), inset 0 2px 4px rgba(255,255,255,0.4)',
                        border: '4px solid rgba(255,255,255,0.2)'
                    }}
                >
                    <div className="absolute top-0 inset-x-0 h-1/2 bg-white/20 rounded-t-[3rem] pointer-events-none" />
                    
                    <div className="py-12 px-8 flex flex-col items-center text-center gap-6">
                        <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/50 shadow-inner group-hover:rotate-12 transition-transform duration-500">
                            <span className="text-7xl">🍎</span>
                        </div>
                        <div>
                            <span className="px-4 py-1 bg-white/30 rounded-full text-white font-bold text-sm tracking-widest uppercase mb-3 inline-block">Level 1</span>
                            <h2 className="text-4xl font-black text-white drop-shadow-md mb-2 leading-tight">Find Objects</h2>
                            <p className="text-orange-100 font-medium text-lg">Fruits, Animals, Shapes & more!</p>
                        </div>
                    </div>
                </div>

                {/* Level 2 Card */}
                <div
                    onClick={() => onSelectCategory(2)}
                    className="group relative w-full md:w-1/2 max-w-sm rounded-[3rem] cursor-pointer transform hover:scale-[1.05] hover:-translate-y-2 transition-all duration-300"
                    style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                        boxShadow: '0 20px 40px rgba(4,120,87,0.4), inset 0 2px 4px rgba(255,255,255,0.4)',
                        border: '4px solid rgba(255,255,255,0.2)'
                    }}
                >
                    <div className="absolute top-0 inset-x-0 h-1/2 bg-white/20 rounded-t-[3rem] pointer-events-none" />
                    
                    <div className="py-12 px-8 flex flex-col items-center text-center gap-6">
                        <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/50 shadow-inner group-hover:-rotate-12 transition-transform duration-500">
                            <span className="text-7xl">🧩</span>
                        </div>
                        <div>
                            <span className="px-4 py-1 bg-white/30 rounded-full text-white font-bold text-sm tracking-widest uppercase mb-3 inline-block">Level 2</span>
                            <h2 className="text-4xl font-black text-white drop-shadow-md mb-2 leading-tight">Missing Patterns</h2>
                            <p className="text-emerald-100 font-medium text-lg">Letters, Sequences & logic!</p>
                        </div>
                    </div>
                </div>

            </div>
            
            <style>{`
                @keyframes twinkle {
                    0%, 100% { transform: scale(0.8); opacity: 0.3; }
                    50% { transform: scale(1.2); opacity: 1; }
                }
            `}</style>
        </div>
    );
}
