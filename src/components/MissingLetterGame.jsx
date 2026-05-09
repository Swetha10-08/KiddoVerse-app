import React, { useState, useEffect, useRef } from 'react';
import OptionCard from './OptionCard';
import VirtualHandCursor from './VirtualHandCursor';
import FeedbackOverlay from './FeedbackOverlay';
import useHandTracking from '../hooks/useHandTracking';

// Import placeholder images if needed, or we can just use text for the letters.
// For now, let's use text for the options and the word.

const LEVEL_2_WORDS = [
    { word: "A _ P L E", answer: "P", options: ["P", "B", "C", "D"], fullWord: "APPLE" },
    { word: "T I G _ R", answer: "E", options: ["A", "E", "I", "O"], fullWord: "TIGER" },
    { word: "C _ R", answer: "A", options: ["U", "O", "E", "A"], fullWord: "CAR" },
    { word: "S T A _", answer: "R", options: ["R", "L", "T", "M"], fullWord: "STAR" }
];

export default function MissingLetterGame({ onComplete, onBack }) {
    const TARGET_SEQUENCE = LEVEL_2_WORDS;
    const [wordIndex, setWordIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [feedbackStatus, setFeedbackStatus] = useState(null); // 'correct' | 'wrong' | null
    const [foundCount, setFoundCount] = useState(0); // Progress tracker
    const autoPlayRef = useRef(false);

    const { isReady, handCoords, startTracking, videoRef } = useHandTracking();

    const currentWordData = TARGET_SEQUENCE[wordIndex];

    // Format options for OptionCard
    const [options, setOptions] = useState([]);

    const generateOptions = (wordData) => {
        const generatedOptions = wordData.options.map((letter, index) => ({
            id: index + 1,
            name: letter,
            emoji: letter,
            gradientStart: index % 2 === 0 ? '#38bdf8' : '#f472b6',
            gradientEnd: index % 2 === 0 ? '#0284c7' : '#db2777',
        }));
        // Shuffle options
        return generatedOptions.sort(() => 0.5 - Math.random());
    };

    const shuffleQuestion = () => {
        const nextIndex = wordIndex + 1;
        if (nextIndex >= TARGET_SEQUENCE.length) {
            onComplete();
            return;
        }

        setWordIndex(nextIndex);
        setFoundCount(nextIndex);

        const nextWordData = TARGET_SEQUENCE[nextIndex];
        setOptions(generateOptions(nextWordData));

        autoPlayRef.current = nextWordData.fullWord;
    };

    useEffect(() => {
        setOptions(generateOptions(currentWordData));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const playPromptAudio = (word) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(`Find the missing letter for ${word}!`);
            utterance.pitch = 1.3;
            utterance.rate = 0.9;
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Zira'));
            if (preferredVoice) utterance.voice = preferredVoice;

            window.speechSynthesis.speak(utterance);
        }
    };

    const handleSelect = (option) => {
        if (feedbackStatus) return;

        if (option.name === currentWordData.answer) {
            setFeedbackStatus('correct');
        } else {
            setFeedbackStatus('wrong');
        }
    };

    useEffect(() => {
        if (isReady) {
            startTracking();
            setIsPlaying(true);
            const timer = setTimeout(() => {
                playPromptAudio(TARGET_SEQUENCE[0].fullWord);
            }, 1000);
            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady]);

    useEffect(() => {
        if (feedbackStatus === 'wrong') {
            const timer = setTimeout(() => setFeedbackStatus(null), 3000);
            return () => clearTimeout(timer);
        }
        if (feedbackStatus === 'correct') {
            const timer = setTimeout(() => {
                setFeedbackStatus(null);
                shuffleQuestion();
            }, 2000);
            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [feedbackStatus]);

    useEffect(() => {
        if (isPlaying && autoPlayRef.current) {
            const word = autoPlayRef.current;
            autoPlayRef.current = false;
            const timer = setTimeout(() => playPromptAudio(word), 600);
            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [wordIndex, isPlaying]);

    const prevFeedbackRef = useRef(null);
    useEffect(() => {
        if (prevFeedbackRef.current === 'wrong' && feedbackStatus === null) {
            playPromptAudio(currentWordData.fullWord);
        }
        prevFeedbackRef.current = feedbackStatus;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [feedbackStatus, currentWordData.fullWord]);

    const handleFeedbackComplete = () => {};

    return (
        <div className="w-screen h-screen flex flex-col items-center bg-slate-900 overflow-hidden relative font-sans">
            <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover z-0 scale-x-[-1]" playsInline autoPlay muted />
            <div className="absolute inset-0 bg-black/40 w-full h-full pointer-events-none z-0"></div>
            <div className="absolute inset-0 opacity-20 pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>

            <FeedbackOverlay status={feedbackStatus} onComplete={handleFeedbackComplete} />

            <div className="h-[30%] md:h-[25%] w-full flex flex-col items-center justify-center z-10 relative px-4 pointer-events-none pt-4">
                <div className="relative group flex flex-col items-center transform scale-90 md:scale-100">
                    <div className="relative bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 px-12 py-5 rounded-full shadow-[0_15px_35px_rgba(6,182,212,0.3)] border-b-4 border-blue-700/30 flex items-center justify-center">
                        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 rounded-full -z-10 shadow-sm"></div>
                        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 rounded-full -z-10 shadow-sm"></div>

                        <button
                            onClick={onBack}
                            className="absolute -left-20 md:-left-28 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur transition-all border border-white/30 text-white z-20 pointer-events-auto"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        </button>

                        <h1 className="text-4xl md:text-6xl font-black text-white tracking-widest drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] flex items-center gap-4">
                            {/* Word with Missing Letter */}
                            <span className="leading-tight bg-black/20 px-6 py-2 rounded-xl">
                                {currentWordData.word.split('').map((char, i) => (
                                    <span key={i} className={char === '_' ? 'text-yellow-300 mx-2 animate-pulse' : 'text-white mx-1'}>
                                        {char}
                                    </span>
                                ))}
                            </span>
                        </h1>
                    </div>
                </div>

                <div className="mt-6 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.1)] border-[2px] border-blue-100 flex items-center gap-3">
                    <span className="text-blue-600 font-extrabold text-xl md:text-2xl">
                        ⭐ Progress: {foundCount}/4
                    </span>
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
