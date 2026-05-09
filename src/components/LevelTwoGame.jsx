import React, { useState, useEffect, useRef } from 'react';
import OptionCard from './OptionCard';
import VirtualHandCursor from './VirtualHandCursor';
import FeedbackOverlay from './FeedbackOverlay';
import useHandTracking from '../hooks/useHandTracking';

// Assets
import tigerImg from '../assets/tiger-removebg-preview.png';
import lionImg from '../assets/lion-removebg-preview.png';
import elephantImg from '../assets/elephant-removebg-preview.png';

import appleImg from '../assets/apple.png.png';
import bananaImg from '../assets/banana.png.png';
import grapesImg from '../assets/grapes.png.png';

import carImg from '../assets/car-removebg-preview.png';
import trainImg from '../assets/train-removebg-preview.png';
import busImg from '../assets/bus-removebg-preview.png';

import redHeartImg from '../assets/red-removebg-preview.png';
import blueHeartImg from '../assets/blue-removebg-preview.png';
import greenHeartImg from '../assets/green-removebg-preview.png';

const LEVEL_TWO_STAGES = {
    1: [
        {
            type: 'letter',
            title: 'Find the missing letter in Car',
            pattern: [{ image: carImg, alt: 'Car' }, { text: 'C' }, { text: '_' }, { text: 'R' }],
            options: [
                { id: 1, name: 'A', text: 'A', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 2, name: 'O', text: 'O', colorStart: '#93c5fd', colorEnd: '#3b82f6' },
                { id: 3, name: 'E', text: 'E', colorStart: '#86efac', colorEnd: '#22c55e' }
            ],
            answer: 'A',
            successMsg: 'Word Completed! Car'
        },
        {
            type: 'letter',
            title: 'Find the missing letter in Train',
            pattern: [{ image: trainImg, alt: 'Train' }, { text: 'T' }, { text: 'R' }, { text: '_' }, { text: 'I' }, { text: 'N' }],
            options: [
                { id: 1, name: 'A', text: 'A', colorStart: '#86efac', colorEnd: '#22c55e' },
                { id: 2, name: 'E', text: 'E', colorStart: '#fcd34d', colorEnd: '#f59e0b' },
                { id: 3, name: 'O', text: 'O', colorStart: '#93c5fd', colorEnd: '#3b82f6' }
            ],
            answer: 'A',
            successMsg: 'Word Completed! Train'
        },
        {
            type: 'letter',
            title: 'Find the missing letter in Bus',
            pattern: [{ image: busImg, alt: 'Bus' }, { text: 'B' }, { text: '_' }, { text: 'S' }],
            options: [
                { id: 1, name: 'U', text: 'U', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 2, name: 'A', text: 'A', colorStart: '#86efac', colorEnd: '#22c55e' },
                { id: 3, name: 'I', text: 'I', colorStart: '#93c5fd', colorEnd: '#3b82f6' }
            ],
            answer: 'U',
            successMsg: 'Word Completed! Bus'
        }
    ],
    2: [
        {
            type: 'animal',
            title: 'Find the missing animal',
            pattern: [{ image: tigerImg, alt: 'Tiger' }, { image: lionImg, alt: 'Lion' }, { image: tigerImg, alt: 'Tiger' }, { text: '_' }],
            options: [
                { id: 1, name: 'Lion', image: lionImg, alt: 'Lion', colorStart: '#fcd34d', colorEnd: '#f59e0b' },
                { id: 2, name: 'Tiger', image: tigerImg, alt: 'Tiger', colorStart: '#fdba74', colorEnd: '#f97316' },
                { id: 3, name: 'Elephant', image: elephantImg, alt: 'Elephant', colorStart: '#d1d5db', colorEnd: '#6b7280' }
            ],
            answer: 'Lion',
            successMsg: 'Pattern Complete!'
        },
        {
            type: 'animal',
            title: 'Find the missing animal',
            pattern: [{ image: elephantImg, alt: 'Elephant' }, { image: elephantImg, alt: 'Elephant' }, { image: tigerImg, alt: 'Tiger' }, { text: '_' }],
            options: [
                { id: 1, name: 'Lion', image: lionImg, alt: 'Lion', colorStart: '#fcd34d', colorEnd: '#f59e0b' },
                { id: 2, name: 'Tiger', image: tigerImg, alt: 'Tiger', colorStart: '#fdba74', colorEnd: '#f97316' },
                { id: 3, name: 'Elephant', image: elephantImg, alt: 'Elephant', colorStart: '#d1d5db', colorEnd: '#6b7280' }
            ],
            answer: 'Tiger',
            successMsg: 'Pattern Complete!'
        }
    ],
    3: [
        {
            type: 'fruit',
            title: 'Find the missing fruit',
            pattern: [{ image: appleImg, alt: 'Apple' }, { image: bananaImg, alt: 'Banana' }, { image: appleImg, alt: 'Apple' }, { text: '_' }],
            options: [
                { id: 1, name: 'Apple', image: appleImg, alt: 'Apple', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 2, name: 'Banana', image: bananaImg, alt: 'Banana', colorStart: '#fef08a', colorEnd: '#eab308' },
                { id: 3, name: 'Grapes', image: grapesImg, alt: 'Grapes', colorStart: '#d8b4fe', colorEnd: '#a855f7' }
            ],
            answer: 'Banana',
            successMsg: 'Pattern Complete!'
        },
        {
            type: 'fruit',
            title: 'Find the missing fruit',
            pattern: [{ image: grapesImg, alt: 'Grapes' }, { text: '_' }, { image: grapesImg, alt: 'Grapes' }, { image: bananaImg, alt: 'Banana' }],
            options: [
                { id: 1, name: 'Apple', image: appleImg, alt: 'Apple', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 2, name: 'Banana', image: bananaImg, alt: 'Banana', colorStart: '#fef08a', colorEnd: '#eab308' },
                { id: 3, name: 'Grapes', image: grapesImg, alt: 'Grapes', colorStart: '#d8b4fe', colorEnd: '#a855f7' }
            ],
            answer: 'Banana',
            successMsg: 'Pattern Complete!'
        }
    ],
    4: [
        {
            type: 'color',
            title: 'Find the missing color',
            pattern: [{ image: redHeartImg, alt: 'Red' }, { image: blueHeartImg, alt: 'Blue' }, { image: redHeartImg, alt: 'Red' }, { text: '_' }],
            options: [
                { id: 1, name: 'Red', image: redHeartImg, alt: 'Red', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 2, name: 'Blue', image: blueHeartImg, alt: 'Blue', colorStart: '#93c5fd', colorEnd: '#3b82f6' },
                { id: 3, name: 'Green', image: greenHeartImg, alt: 'Green', colorStart: '#86efac', colorEnd: '#22c55e' }
            ],
            answer: 'Blue',
            successMsg: 'Great job!'
        },
        {
            type: 'color',
            title: 'Find the missing color',
            pattern: [{ image: greenHeartImg, alt: 'Green' }, { image: greenHeartImg, alt: 'Green' }, { image: redHeartImg, alt: 'Red' }, { text: '_' }],
            options: [
                { id: 1, name: 'Green', image: greenHeartImg, alt: 'Green', colorStart: '#86efac', colorEnd: '#22c55e' },
                { id: 2, name: 'Red', image: redHeartImg, alt: 'Red', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 3, name: 'Blue', image: blueHeartImg, alt: 'Blue', colorStart: '#93c5fd', colorEnd: '#3b82f6' }
            ],
            answer: 'Green',
            successMsg: 'Amazing!'
        },
        {
            type: 'color',
            title: 'Find the missing color',
            pattern: [{ image: blueHeartImg, alt: 'Blue' }, { image: redHeartImg, alt: 'Red' }, { image: blueHeartImg, alt: 'Blue' }, { text: '_' }],
            options: [
                { id: 1, name: 'Red', image: redHeartImg, alt: 'Red', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 2, name: 'Blue', image: blueHeartImg, alt: 'Blue', colorStart: '#93c5fd', colorEnd: '#3b82f6' },
                { id: 3, name: 'Green', image: greenHeartImg, alt: 'Green', colorStart: '#86efac', colorEnd: '#22c55e' }
            ],
            answer: 'Red',
            successMsg: 'You got it!'
        }
    ],
    5: [
        {
            type: 'number',
            title: 'Find the missing number',
            pattern: [{ text: '1' }, { text: '2' }, { text: '_' }, { text: '4' }],
            options: [
                { id: 1, name: '3', emoji: '3️⃣', colorStart: '#93c5fd', colorEnd: '#3b82f6' },
                { id: 2, name: '5', emoji: '5️⃣', colorStart: '#86efac', colorEnd: '#22c55e' },
                { id: 3, name: '0', emoji: '0️⃣', colorStart: '#fca5a5', colorEnd: '#ef4444' }
            ],
            answer: '3',
            successMsg: '1 → 2 → 3 → 4  Counting Star! ⭐'
        },
        {
            type: 'number',
            title: 'Find the missing number',
            pattern: [{ text: '2' }, { text: '4' }, { text: '_' }, { text: '8' }],
            options: [
                { id: 1, name: '6', emoji: '6️⃣', colorStart: '#fcd34d', colorEnd: '#f59e0b' },
                { id: 2, name: '5', emoji: '5️⃣', colorStart: '#d8b4fe', colorEnd: '#a855f7' },
                { id: 3, name: '3', emoji: '3️⃣', colorStart: '#fca5a5', colorEnd: '#ef4444' }
            ],
            answer: '6',
            successMsg: '2 → 4 → 6 → 8  Even Numbers! 🌟'
        },
        {
            type: 'number',
            title: 'Find the missing number',
            pattern: [{ text: '5' }, { text: '_' }, { text: '15' }, { text: '20' }],
            options: [
                { id: 1, name: '10', emoji: '🔟', colorStart: '#93c5fd', colorEnd: '#3b82f6' },
                { id: 2, name: '7', emoji: '7️⃣', colorStart: '#fca5a5', colorEnd: '#ef4444' },
                { id: 3, name: '12', emoji: '✨', colorStart: '#86efac', colorEnd: '#22c55e' }
            ],
            answer: '10',
            successMsg: '5 → 10 → 15 → 20  Skip Count! 🎉'
        }
    ]
};

export default function LevelTwoGame({ levelId, onComplete, onBack }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [feedbackStatus, setFeedbackStatus] = useState(null); // 'correct' | 'wrong' | null
    const [showNext, setShowNext] = useState(false);

    const { isReady, handCoords, startTracking, videoRef } = useHandTracking();
    const [options, setOptions] = useState([]);
    const autoPlayRef = useRef(false);

    // Extract current question from the stage array
    const stageQuestions = LEVEL_TWO_STAGES[levelId];
    const currentLevel = stageQuestions ? stageQuestions[currentQuestionIndex] : null;

    useEffect(() => {
        if (!currentLevel) return;
        
        // Map options to what OptionCard expects
        const mappedOptions = currentLevel.options.map((opt) => ({
            id: opt.id,
            name: opt.name,
            emoji: opt.emoji || opt.text || null,
            imagePath: opt.image || null,
            gradientStart: opt.colorStart,
            gradientEnd: opt.colorEnd,
        }));
        
        // Shuffle options
        setOptions(mappedOptions.sort(() => 0.5 - Math.random()));
        
        setFeedbackStatus(null);
        setShowNext(false);
        autoPlayRef.current = true;
    }, [levelId, currentQuestionIndex, currentLevel]);

    const playAudio = (type) => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();

        let text = "";
        if (type === 'prompt') {
            text = currentLevel.title;
        } else if (type === 'correct') {
            text = `Good job! ${currentLevel.successMsg}`;
        } else if (type === 'wrong') {
            text = "Try again!";
        } else if (type === 'celebration') {
            text = "YAY! Level 2 Completed! You are a superstar!";
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.pitch = 1.3;
        utterance.rate = 0.9;
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Zira'));
        if (preferredVoice) utterance.voice = preferredVoice;

        window.speechSynthesis.speak(utterance);
    };

    useEffect(() => {
        if (isReady) {
            startTracking();
        }
    }, [isReady]);

    useEffect(() => {
        if (isReady && autoPlayRef.current && currentLevel) {
            const timer = setTimeout(() => {
                if (autoPlayRef.current) {
                    playAudio('prompt');
                    autoPlayRef.current = false;
                }
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [isReady, currentQuestionIndex, currentLevel]);

    const isProcessingRef = useRef(false);

    // Reset processing ref when feedback clears or question changes
    useEffect(() => {
        if (!feedbackStatus) {
            isProcessingRef.current = false;
        }
    }, [feedbackStatus, currentQuestionIndex]);

    const handleSelect = (option) => {
        if (feedbackStatus || showNext || isProcessingRef.current) return;
        isProcessingRef.current = true; // Lock out further clicks immediately

        if (option.name === currentLevel.answer) {
            setFeedbackStatus('correct');
            playAudio('correct');
            setTimeout(() => {
                setFeedbackStatus(null);
                setCurrentQuestionIndex(prev => {
                    if (stageQuestions && prev < stageQuestions.length - 1) {
                        return prev + 1;
                    } else {
                        setShowNext(true); // Show next/finish button after completing all questions in the stage
                        return prev;
                    }
                });
            }, 2000);
        } else {
            setFeedbackStatus('wrong');
            playAudio('wrong');
            setTimeout(() => {
                setFeedbackStatus(null);
            }, 3000);
        }
    };

    const handleNext = () => {
        if (stageQuestions && currentQuestionIndex < stageQuestions.length - 1) {
            // Go to next question
            setCurrentQuestionIndex(prev => prev + 1);
            setFeedbackStatus(null);
            setShowNext(false);
        } else {
            // We're done with all questions in this standalone level, go back to success page
            onComplete();
        }
    };

    // Prevent crashing if a bad levelId is passed
    if (!currentLevel) {
        return (
            <div style={{background:'red', color:'white', fontSize:'30px', height:'100vh', width:'100vw', padding: '50px'}}>
                <h1>ERROR: CURRENT LEVEL UNDEFINED</h1>
                <p>levelId: {levelId}</p>
                <p>currentQuestionIndex: {currentQuestionIndex}</p>
                <p>stageQuestions length: {stageQuestions ? stageQuestions.length : 'undefined'}</p>
            </div>
        );
    }

    return (
        <div className="w-screen h-screen flex flex-col items-center bg-slate-900 overflow-hidden relative font-sans">
            <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover z-0 scale-x-[-1]" playsInline autoPlay muted />
            <div className="absolute inset-0 bg-black/50 w-full h-full pointer-events-none z-0"></div>

            <FeedbackOverlay status={feedbackStatus} onComplete={() => {}} />

            {/* Header / Question Area */}
            <div className="h-[40%] text-center flex flex-col items-center justify-center z-10 relative pt-8 px-4 w-full">
                <button
                    onClick={onBack}
                    className="absolute top-6 left-6 p-4 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur transition-all border border-white/30 text-white z-20 pointer-events-auto shadow-lg flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                    <span className="font-bold hidden md:inline">Back</span>
                </button>

                <div className="mt-4 bg-white/20 backdrop-blur-md px-10 py-3 rounded-full border border-white/40 shadow-[0_10px_30px_rgba(0,0,0,0.3)] mb-6">
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                        {currentLevel.title}
                    </h2>
                </div>

                {/* Pattern Display Area */}
                <div className="flex flex-wrap bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 px-6 py-8 md:px-12 rounded-3xl shadow-[0_20px_50px_rgba(79,70,229,0.4)] border-4 border-indigo-300 items-center justify-center gap-4 md:gap-6 min-w-[320px] max-w-[95%]">
                    {currentLevel.pattern.map((item, index) => (
                        <div key={index} className="flex items-center justify-center">
                            {item.text && item.text === '_' ? (
                                <div className={`w-16 h-16 md:w-24 md:h-24 bg-black/30 border-4 border-dashed border-yellow-300 rounded-xl flex items-center justify-center shadow-inner ${!showNext && !feedbackStatus ? 'animate-pulse' : ''}`}>
                                    {showNext && (() => {
                                        const answerOption = currentLevel.options.find(o => o.name === currentLevel.answer);
                                        if (answerOption && answerOption.image) {
                                            return <img src={answerOption.image} alt={answerOption.alt || currentLevel.answer} className="w-12 h-12 md:w-20 md:h-20 object-contain" />;
                                        }
                                        if (answerOption && answerOption.emoji) {
                                            return <span className="text-4xl md:text-6xl">{answerOption.emoji}</span>;
                                        }
                                        return <span className="text-5xl md:text-7xl font-black text-yellow-300">{currentLevel.answer}</span>;
                                    })()}
                                </div>
                            ) : item.emoji ? (
                                <span className="text-5xl md:text-7xl drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]">{item.emoji}</span>
                            ) : item.text ? (
                                <span className="text-6xl md:text-8xl font-black text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
                                    {item.text}
                                </span>
                            ) : item.image ? (
                                <div>
                                    <img src={item.image} alt={item.alt} className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)] animate-float" />
                                </div>
                            ) : null}
                            
                            {/* Visual separator for numbers or missing patterns */}
                            {currentLevel.type !== 'letter' && index < currentLevel.pattern.length - 1 && (
                                <span className="mx-2 md:mx-4 text-white/50 text-2xl font-black mt-2">,</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Options Area (3 Options as requested) */}
            <div className="h-[60%] w-full max-w-6xl p-4 relative z-10 flex items-center justify-center gap-8 md:gap-16">
                <div className="flex flex-row flex-wrap items-center justify-center gap-8 md:gap-16 w-full px-4">
                    {options.map((opt) => (
                        <div key={opt.id} className={`w-40 h-40 md:w-64 md:h-64 flex-shrink-0 ${showNext ? 'opacity-50 pointer-events-none' : ''}`}>
                            <OptionCard
                                option={opt}
                                onSelect={() => handleSelect(opt)}
                                handCoords={handCoords}
                            />
                        </div>
                    ))}
                </div>

                {showNext && (
                    <button 
                        onClick={handleNext}
                        className="absolute bottom-8 right-8 md:bottom-12 md:right-12 px-8 py-4 md:px-12 md:py-6 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-300 hover:to-emerald-400 text-white rounded-3xl font-black text-2xl md:text-4xl shadow-[0_10px_25px_rgba(16,185,129,0.5)] transform transition hover:scale-110 active:scale-95 border-b-8 border-emerald-700 pointer-events-auto animate-bounce-in z-50 flex items-center gap-3"
                    >
                        {stageQuestions && currentQuestionIndex < stageQuestions.length - 1 ? 'NEXT ⏩' : 'FINISH 🏆'}
                    </button>
                )}
            </div>

            <VirtualHandCursor x={handCoords.x} y={handCoords.y} isTracking={handCoords.isTracking} />
            
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                @keyframes bounce-in {
                    0% { transform: scale(0.5); opacity: 0; }
                    60% { transform: scale(1.1); opacity: 1; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-bounce-in {
                    animation: bounce-in 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                }
            `}</style>
        </div>
    );
}
