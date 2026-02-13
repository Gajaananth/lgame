import { useState, useCallback, useEffect, useRef } from 'react';

export const useEscapeButton = (difficulty = 'medium') => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [scale, setScale] = useState(1);
    const lastMoveTime = useRef(0);

    const getThreshold = useCallback(() => {
        const sensitivities = {
            easy: 150,
            medium: 120,
            extreme: 80,
        };
        return sensitivities[difficulty] || sensitivities.medium;
    }, [difficulty]);

    const moveButton = useCallback(() => {
        const now = Date.now();
        if (now - lastMoveTime.current < 150) return; // Slightly higher throttle for mobile stability
        lastMoveTime.current = now;

        const btnWidth = 120;
        const btnHeight = 60;
        const margin = 40; // Safety margin from viewport edges

        // Use visualViewport if available, otherwise fallback
        const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
        const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;

        const maxX = vw - btnWidth / 2 - margin;
        const maxY = vh - btnHeight / 2 - margin;
        const minX = btnWidth / 2 + margin;
        const minY = btnHeight / 2 + margin;

        const safeMaxX = Math.max(minX + 20, maxX);
        const safeMaxY = Math.max(minY + 20, maxY);

        const newX = Math.random() * (safeMaxX - minX) + minX;
        const newY = Math.random() * (safeMaxY - minY) + minY;

        setPosition({ x: newX, y: newY });
        setScale(prev => Math.max(0.65, prev - 0.05));

        if ('vibrate' in navigator) {
            try { navigator.vibrate(40); } catch (e) { }
        }
    }, []);

    // Proximity Behavior (Mouse + Touch)
    useEffect(() => {
        if (position.x === 0 && position.y === 0) return;

        const handleInteraction = (clientX, clientY) => {
            const threshold = getThreshold();
            const distance = Math.sqrt(
                Math.pow(clientX - position.x, 2) + Math.pow(clientY - position.y, 2)
            );

            if (distance < threshold) {
                moveButton();
            }
        };

        const onMouseMove = (e) => handleInteraction(e.clientX, e.clientY);
        const onTouchMove = (e) => {
            if (e.touches[0]) {
                handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('touchmove', onTouchMove, { passive: true });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('touchmove', onTouchMove);
        };
    }, [position, getThreshold, moveButton]);

    const handlePointer = useCallback((e) => {
        moveButton();
    }, [moveButton]);

    return { position, scale, handlePointer, moveButton, setPosition };
};
