import React from 'react';

const FloatingNoButton = ({ position, scale, onInteraction }) => {
    // If no position is set yet, render it nearby the YES button but fixed
    const isFixed = position.x === 0 && position.y === 0;

    const style = isFixed
        ? {}
        : {
            position: 'fixed',
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: `translate(-50%, -50%) scale(${scale})`,
            transition: 'all 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        };

    return (
        <button
            onContextMenu={(e) => e.preventDefault()}
            style={style}
            className={`px-6 py-3.5 md:px-10 md:py-5 bg-gray-200 text-gray-500 text-lg md:text-2xl font-bold rounded-2xl border-2 border-gray-300 shadow-lg whitespace-nowrap select-none touch-none pointer-events-auto ${isFixed ? 'relative' : 'z-50'}`}
        >
            NO ❌
        </button>
    );
};

export default FloatingNoButton;
