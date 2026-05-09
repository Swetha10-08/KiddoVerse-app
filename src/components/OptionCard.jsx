import React, { useRef, useEffect, useState } from 'react';

export default function OptionCard({ option, onSelect, handCoords }) {
    const cardRef = useRef(null);
    const [hoverProgress, setHoverProgress] = useState(0); // 0 to 100
    const timerRef = useRef(null);
    const hoverStartTimeRef = useRef(null);

    // How long they need to grab-hold (in ms)
    const HOVER_DURATION = 1500;

    const resetHover = React.useCallback(() => {
        setHoverProgress(0);
        hoverStartTimeRef.current = null;
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const isActive = hoverProgress > 0;

    useEffect(() => {
        if (!cardRef.current || !handCoords.isTracking) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            resetHover();
            return;
        }

        const checkCollision = () => {
            const rect = cardRef.current.getBoundingClientRect();
            const { x, y } = handCoords;

            // Hitbox padding
            const buffer = 40;
            const isInside =
                x >= (rect.left - buffer) &&
                x <= (rect.right + buffer) &&
                y >= (rect.top - buffer) &&
                y <= (rect.bottom + buffer);

            if (isInside) {
                if (handCoords.isGrabbed) {
                    if (!hoverStartTimeRef.current) {
                        hoverStartTimeRef.current = performance.now() - (hoverProgress / 100 * HOVER_DURATION);
                    }
                    const elapsed = performance.now() - hoverStartTimeRef.current;
                    const progress = Math.min((elapsed / HOVER_DURATION) * 100, 100);
                    setHoverProgress(progress);

                    if (progress >= 100 && !timerRef.current) {
                        timerRef.current = setTimeout(() => {
                            onSelect();
                            resetHover();
                        }, 50);
                    }
                } else {
                    hoverStartTimeRef.current = null;
                }
            } else {
                resetHover();
            }
        };

        checkCollision();
    }, [handCoords, onSelect, resetHover, hoverProgress]);

    const hasImage = !!option.imagePath;

    if (hasImage) {
        return (
            <div
                ref={cardRef}
                onClick={onSelect}
                className={`relative w-full h-full flex flex-col items-center justify-center
                    transition-all duration-500 cursor-pointer select-none
                    ${isActive ? 'scale-[1.15]' : 'scale-100 hover:scale-[1.05]'}
                `}
            >
                {/* The fruit/animal/vehicle image — scaled up for better visibility */}
                <div className="relative flex items-center justify-center w-full h-[85%]">
                    <img
                        src={option.imagePath}
                        alt={option.name}
                        className={`transition-all duration-500 max-w-full max-h-full object-contain
                            ${isActive ? 'scale-110 -translate-y-6' : 'scale-100 translate-y-0'}
                        `}
                        style={{
                            transform: `scale(${option.scale || 1}) ${isActive ? 'translateY(-24px) scale(1.1)' : 'translateY(0) scale(1)'}`,
                            filter: `
                                drop-shadow(0px 25px 50px rgba(0,0,0,0.45))
                                drop-shadow(0px 10px 20px rgba(0,0,0,0.3))
                            `,
                        }}
                        draggable={false}
                    />

                    {/* Circular progress ring centered on image */}
                    {isActive && (
                        <div
                            className="absolute z-30 w-[140%] h-[140%] min-w-[200px] min-h-[200px] rounded-full pointer-events-none"
                            style={{
                                background: `conic-gradient(rgba(255,255,255,0.45) ${hoverProgress}%, transparent 0%)`,
                                mixBlendMode: 'overlay',
                                opacity: 0.8
                            }}
                        />
                    )}
                    
                    {/* Glowing ring */}
                    {isActive && (
                        <div className="absolute z-30 w-[140%] h-[140%] min-w-[200px] min-h-[200px] rounded-full pointer-events-none"
                            style={{
                                boxShadow: 'inset 0 0 0 6px rgba(255,255,255,0.6), 0 0 40px 10px rgba(255,255,255,0.3)',
                            }}
                        />
                    )}
                </div>

                {/* Fruit name label */}
                <div className={`z-40 mt-6 px-7 py-2 rounded-full transition-all duration-500
                    ${isActive ? 'scale-110 shadow-2xl' : 'scale-100 shadow-xl'}
                `}
                    style={{
                        background: 'linear-gradient(135deg, rgba(0,0,0,0.45), rgba(0,0,0,0.6))',
                        backdropFilter: 'blur(10px)',
                        border: '2px solid rgba(255,255,255,0.25)',
                    }}
                >
                    <span className="text-white font-black text-2xl md:text-3xl tracking-widest uppercase">
                        {option.name}
                    </span>
                </div>
            </div>
        );
    }

    // Emoji card layout
    return (
        <div
            ref={cardRef}
            onClick={onSelect}
            className={`relative w-[280px] h-[320px] rounded-[3rem] flex items-center justify-center overflow-hidden
                transition-all duration-500 cursor-pointer select-none
                ${isActive ? 'scale-[1.1]' : 'scale-100 hover:scale-[1.05]'}
            `}
            style={{
                background: isActive
                    ? `radial-gradient(ellipse at 30% 20%, ${option.gradientStart}EE, ${option.gradientEnd}FF)`
                    : `radial-gradient(ellipse at 30% 20%, ${option.gradientStart}CC, ${option.gradientEnd}EE)`,
                boxShadow: isActive
                    ? `0 40px 100px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.4), 0 0 0 4px rgba(255,255,255,0.7)`
                    : `0 20px 50px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.2)`,
            }}
        >
            <div className="absolute inset-0 pointer-events-none" style={{
                background: `radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.5) 0%, transparent 60%)`
            }} />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[60%] h-[14px] rounded-full pointer-events-none animate-pulse"
                style={{ background: 'rgba(0,0,0,0.3)', filter: 'blur(10px)' }}
            />

            <div
                className={`relative z-10 transition-all duration-500 select-none text-9xl md:text-[10rem]
                    ${isActive ? 'scale-110 -translate-y-4' : 'scale-100 translate-y-0'}
                `}
                style={{ filter: `drop-shadow(0px 20px 40px rgba(0,0,0,0.5))` }}
            >
                {option.emoji}
            </div>

            <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-6 py-2 rounded-full
                transition-all duration-500
                ${isActive ? 'scale-110' : 'scale-100'}
            `}
                style={{
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.3)'
                }}
            >
                <span className="text-white font-black text-2xl tracking-widest uppercase">
                    {option.name}
                </span>
            </div>

            {isActive && (
                <div
                    className="absolute inset-0 rounded-[3rem] pointer-events-none z-30"
                    style={{
                        background: `conic-gradient(rgba(255,255,255,0.5) ${hoverProgress}%, transparent 0%)`,
                        mixBlendMode: 'overlay'
                    }}
                />
            )}
        </div>
    );
}
