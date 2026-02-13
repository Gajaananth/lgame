import { useState, useCallback } from 'react';
import { VIBES, CELEBRATIONS } from '../utils/themes';
import { vibeQuotes } from '../utils/quotes';
import { proposalSentences } from '../utils/proposalSentences';
import FloatingNoButton from './FloatingNoButton';
import Celebration from './Celebration';
import FloatingHearts from './FloatingHearts';
import { useEscapeButton } from '../hooks/useEscapeButton';
import { personalizeSentence } from '../utils/messageProcessor';

const Game = ({ config }) => {
    const { name, senderName, vibe: vibeKey, celebration: celebrationKey, message, difficulty } = config;
    const vibe = VIBES[vibeKey] || VIBES.cute;

    const [hasStarted, setHasStarted] = useState(false);
    const [isAccepted, setIsAccepted] = useState(false);
    const [successStage, setSuccessStage] = useState(0); // 0: initial, 1: pulse, 2: particles, 3: result
    const [selectedSentence, setSelectedSentence] = useState(message || '');
    const [dailyHearts] = useState(() => Math.floor(Math.random() * (5000 - 2000 + 1)) + 2000);

    const { position, scale, handlePointer, moveButton, setPosition } = useEscapeButton(difficulty);

    const pickSentence = useCallback(() => {
        // 1% Golden Sentence chance
        if (Math.random() < 0.01) {
            return proposalSentences.special[0];
        }
        const sentences = proposalSentences[vibeKey] || proposalSentences.cute;
        return sentences[Math.floor(Math.random() * sentences.length)];
    }, [vibeKey]);

    const handleStart = () => {
        setHasStarted(true);
        const timer = setTimeout(() => {
            const x = window.innerWidth / 2 + 100;
            const y = window.innerHeight / 2;
            setPosition({ x, y });
        }, 100);
        return () => clearTimeout(timer);
    };

    const handleYes = () => {
        if (!selectedSentence) setSelectedSentence(pickSentence());
        setIsAccepted(true);
        setSuccessStage(1);
        setTimeout(() => setSuccessStage(2), 800);
        setTimeout(() => setSuccessStage(3), 2000);
    };

    const handleNextSentence = () => {
        setSelectedSentence(pickSentence());
    };

    if (isAccepted) {
        return (
            <div className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-1000 ${successStage >= 1 ? vibe.bg : ''}`}>
                <FloatingHearts count={25} />
                <Celebration
                    recipientName={name}
                    senderName={senderName}
                    vibe={vibe}
                    vibeKey={vibeKey}
                    celebration={celebrationKey}
                    stage={successStage}
                    sentence={selectedSentence}
                    onNext={handleNextSentence}
                />
            </div>
        );
    }


    return (
        <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 transition-colors duration-1000 ${vibe.bg}`}>
            <FloatingHearts count={10} />

            <div className="absolute top-6 left-0 right-0 flex justify-center px-4 z-20">
                <div className="bg-white/60 backdrop-blur-md px-6 py-2 rounded-full border border-white/40 shadow-sm flex items-center space-x-2">
                    <span className="text-rose-500 animate-pulse">❤️</span>
                    <span className="text-[10px] md:text-xs font-bold text-gray-600 uppercase tracking-widest">
                        {dailyHearts.toLocaleString()} couples trapped today
                    </span>
                </div>
            </div>

            <div className="relative z-10 text-center space-y-8 md:space-y-12 max-w-lg w-full px-4 pt-16">
                {!hasStarted ? (
                    <div className="space-y-8 animate-in fade-in zoom-in duration-700">
                        <div className="text-5xl md:text-7xl animate-bounce">💌</div>
                        <h1 className="text-2xl md:text-4xl font-black text-gray-800 leading-tight">
                            {name ? `Hey ${name}, someone has a message for you...` : "You've received a special message!"}
                        </h1>
                        <button
                            onClick={handleStart}
                            className={`w-full md:w-auto px-10 py-5 ${vibe.button} text-white text-xl font-bold rounded-2xl shadow-2xl transition transform hover:scale-105 active:scale-95`}
                        >
                            Open Message
                        </button>
                    </div>
                ) : (
                    <div className="space-y-10 md:space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-700 flex flex-col items-center">
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 drop-shadow-sm px-2 leading-[1.2]">
                            {personalizeSentence(message, name, senderName)}
                        </h2>

                        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 min-h-[300px] md:min-h-[400px] w-full relative pt-10">
                            <button
                                onClick={handleYes}
                                disabled={isAccepted} // Disable button on success
                                className={`z-20 px-8 py-4 md:px-10 md:py-5 bg-green-500 hover:bg-green-600 text-white text-xl md:text-2xl font-black rounded-2xl shadow-[0_10px_20px_rgba(34,197,94,0.3)] transition transform ${!isAccepted ? 'hover:scale-110 active:scale-90' : 'opacity-70 cursor-not-allowed'}`}
                            >
                                YES ❤️
                            </button>

                            <FloatingNoButton
                                position={position}
                                scale={scale}
                                onInteraction={handlePointer}
                                isFixed={isAccepted} // Fix button position on success
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Background decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="absolute top-1/4 left-1/4 text-6xl animate-pulse-slow">❤️</div>
                <div className="absolute bottom-1/4 right-1/4 text-6xl animate-pulse-slow delay-700">💖</div>
                <div className="absolute top-1/3 right-1/4 text-4xl animate-bounce delay-300">✨</div>
            </div>
        </div>
    );
};

export default Game;
