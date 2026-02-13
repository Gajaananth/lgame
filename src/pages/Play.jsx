import React, { useMemo } from 'react';
import { useSearchParams, Navigate } from 'react-router-dom';
import Game from '../components/Game';
import Footer from '../components/Footer';

const Play = () => {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');

    const config = useMemo(() => {
        if (!id) return null;
        try {
            // Replace spaces with + (to handle cases where + might have been decoded to space)
            const normalizedId = id.replace(/ /g, '+');
            const decoded = JSON.parse(decodeURIComponent(escape(atob(normalizedId))));

            // Basic validation and sanitization
            return {
                name: (decoded.n || '').substring(0, 20),
                senderName: (decoded.sn || 'Someone').substring(0, 20),
                vibe: decoded.v || 'cute',
                celebration: decoded.c || 'flowers',
                message: decoded.m || 'Do you love me?',
                difficulty: decoded.d || 'medium',
            };
        } catch (e) {
            console.error("Failed to decode game config", e);
            return {
                name: '',
                vibe: 'cute',
                celebration: 'flowers',
                message: 'Will you be my Valentine?',
                difficulty: 'medium',
            };
        }
    }, [id]);

    if (!id) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <div className="flex-1 flex flex-col items-center justify-center p-4">
                <Game config={config} />
            </div>
            <Footer />
        </div>
    );
};

export default Play;

