import React from 'react';
import { CELEBRATIONS } from '../utils/themes';
import { personalizeSentence } from '../utils/messageProcessor';

const Celebration = ({ recipientName, senderName, vibe, vibeKey, celebration: celebrationKey, stage, sentence, onNext }) => {
    const celebration = CELEBRATIONS[celebrationKey] || CELEBRATIONS.flowers;

    // Vibe-specific card styles
    const cardStyles = {
        cute: "bg-rose-50/90 border-rose-200 text-rose-800 shadow-[0_20px_50px_rgba(251,113,133,0.3)]",
        funny: "bg-yellow-50/90 border-yellow-200 text-yellow-800 shadow-[0_20px_50px_rgba(250,204,21,0.3)]",
        dramatic: "bg-gradient-to-br from-gray-900/90 via-rose-950/90 to-black/90 border-rose-900/50 text-rose-100 shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
        savage: "bg-gradient-to-br from-zinc-900/90 to-red-950/90 border-red-900/50 text-red-100 shadow-[0_20px_50px_rgba(220,38,38,0.2)]"
    };

    const isGolden = sentence.includes('✨');
    const currentCardStyle = isGolden
        ? "bg-gradient-to-br from-amber-400/90 via-yellow-200/90 to-amber-500/90 border-amber-300 text-amber-900 shadow-[0_0_50px_rgba(251,191,36,0.6)] animate-pulse"
        : (cardStyles[vibeKey] || cardStyles.cute);

    const personalized = personalizeSentence(sentence, recipientName, senderName);

    return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden min-h-[500px]">
            {/* Background glow pulse effect */}
            <div className={`absolute inset-0 transition-opacity duration-1000 ${stage >= 1 ? 'opacity-30' : 'opacity-0'} ${vibe.bg}`}
                style={{ filter: 'blur(100px)' }} />

            {/* Stage 2 & 3: Floating Particles with random delays */}
            {stage >= 2 && (
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute animate-in fade-in duration-500"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `-10%`,
                                fontSize: `${1.5 + Math.random() * 2}rem`,
                                animation: `fall ${3 + Math.random() * 4}s linear infinite`,
                                animationDelay: `${Math.random() * 5 + (i * 0.1)}s`,
                                opacity: 0.3 + Math.random() * 0.7,
                                transform: `rotate(${Math.random() * 360}deg)`
                            }}
                        >
                            {celebration.emoji}
                        </div>
                    ))}

                </div>
            )}

            <style>{`
        @keyframes fall {
          0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>

            {/* Stage 3: The Result Card */}
            <div className={`relative z-20 text-center space-y-4 md:space-y-8 px-4 py-8 transition-all duration-1000 transform ${stage >= 3 ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-10'}`}>
                <div className={`${currentCardStyle} backdrop-blur-xl p-6 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border shadow-2xl max-w-lg w-full transition-colors duration-500 overflow-hidden flex flex-col items-center`}>
                    <div className="text-5xl md:text-8xl mb-4 md:mb-6 drop-shadow-2xl animate-bounce">
                        {vibe.particles}
                    </div>

                    <div className="space-y-4 md:space-y-6 w-full">
                        <h1 className="text-2xl md:text-4xl font-black leading-tight drop-shadow-sm px-2">
                            {senderName} successfully trapped your heart ❤️
                        </h1>

                        <div className="relative py-2 md:py-4 px-2">
                            <p key={personalized} className="text-lg md:text-2xl font-bold animate-in fade-in zoom-in slide-in-from-top-4 duration-700 leading-relaxed italic opacity-90">
                                {personalized}
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-4 pt-2">
                            <button
                                onClick={onNext}
                                className="text-xs md:text-sm font-bold opacity-70 hover:opacity-100 transition-opacity flex items-center gap-2 uppercase tracking-widest"
                            >
                                <span>Try Another Sentence</span>
                                <span className="text-lg">🎲</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Celebration;
