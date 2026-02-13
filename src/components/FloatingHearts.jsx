import React, { useMemo } from 'react';

const FloatingHearts = ({ count = 15 }) => {
    const hearts = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 5}s`,
            duration: `${10 + Math.random() * 15}s`,
            size: `${0.8 + Math.random() * 1.5}rem`,
            opacity: 0.1 + Math.random() * 0.3,
            rotate: `${Math.random() * 360}deg`,
        }));
    }, [count]);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            <style>{`
        @keyframes shootUp {
          0% { transform: translateY(110vh) rotate(0deg); opacity: 0; }
          20% { opacity: var(--max-opacity); }
          80% { opacity: var(--max-opacity); }
          100% { transform: translateY(-10vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
            {hearts.map((h) => (
                <div
                    key={h.id}
                    className="absolute text-rose-400 select-none pointer-events-none"
                    style={{
                        left: h.left,
                        bottom: '-5vh',
                        fontSize: h.size,
                        '--max-opacity': h.opacity,
                        animation: `shootUp ${h.duration} linear infinite`,
                        animationDelay: h.delay,
                        transform: `rotate(${h.rotate})`,
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
};

export default FloatingHearts;
