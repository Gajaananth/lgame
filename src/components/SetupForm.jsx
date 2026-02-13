import React, { useState, useEffect } from 'react';
import { VIBES, CELEBRATIONS } from '../utils/themes';
import { proposalSentences } from '../utils/proposalSentences';
import { personalizeSentence } from '../utils/messageProcessor';
import SharePanel from './SharePanel';

const SetupForm = () => {
    const [formData, setFormData] = useState({
        recipient: '',
        sender: '',
        vibe: 'cute',
        celebration: 'flowers',
        difficulty: 'medium',
    });

    const [selectedSentence, setSelectedSentence] = useState('');
    const [generatedLink, setGeneratedLink] = useState('');

    // Auto-select a random sentence when vibe changes
    useEffect(() => {
        const sentences = proposalSentences[formData.vibe] || proposalSentences.cute;
        setSelectedSentence(sentences[Math.floor(Math.random() * sentences.length)]);
    }, [formData.vibe]);

    const handleSurprise = () => {
        const vibeKeys = Object.keys(proposalSentences).filter(k => k !== 'special');
        const randomVibe = vibeKeys[Math.floor(Math.random() * vibeKeys.length)];
        const sentences = proposalSentences[randomVibe];
        const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];

        setFormData(prev => ({ ...prev, vibe: randomVibe }));
        setSelectedSentence(randomSentence);
    };

    const sanitize = (text) => {
        return (text || '').replace(/<[^>]*>?/gm, '').trim();
    };

    const handleGenerate = (e) => {
        e.preventDefault();

        const data = {
            n: sanitize(formData.recipient).substring(0, 20) || 'You',
            sn: sanitize(formData.sender).substring(0, 20) || 'Someone',
            v: formData.vibe,
            c: formData.celebration,
            m: selectedSentence, // Store the TEMPLATE, personalization happens in Game/Celebration
            d: formData.difficulty,
        };

        const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        const link = `${window.location.origin}/play?id=${encodeURIComponent(encoded)}`;
        setGeneratedLink(link);
    };

    if (generatedLink) {
        return (
            <div className="w-full max-w-md mx-auto animate-in zoom-in fade-in duration-500">
                <SharePanel url={generatedLink} />
                <button
                    onClick={() => setGeneratedLink('')}
                    className="w-full mt-4 py-2 text-sm text-gray-500 font-medium hover:text-rose-500 transition-colors"
                >
                    ← Create another one
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleGenerate} className="space-y-6 w-full max-w-md mx-auto p-5 md:p-6 bg-white/40 backdrop-blur-md rounded-3xl shadow-xl border border-white/20">
            {/* Names Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Recipient Name</label>
                    <input
                        type="text"
                        required
                        value={formData.recipient}
                        onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                        placeholder="e.g. Sarah"
                        maxLength={20}
                        className="w-full px-4 py-3 rounded-2xl bg-white/50 border border-white/30 focus:ring-2 focus:ring-rose-400 outline-none transition text-sm font-medium"
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Your Name (Sender)</label>
                    <input
                        type="text"
                        value={formData.sender}
                        onChange={(e) => setFormData({ ...formData, sender: e.target.value })}
                        placeholder="Leave empty for 'Someone'"
                        maxLength={20}
                        className="w-full px-4 py-3 rounded-2xl bg-white/50 border border-white/30 focus:ring-2 focus:ring-rose-400 outline-none transition text-sm font-medium"
                    />
                </div>
            </div>

            {/* Vibe Section */}
            <div>
                <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-2 ml-1">Select Vibe</label>
                <div className="grid grid-cols-2 gap-2">
                    {Object.entries(VIBES).map(([key, vibe]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setFormData({ ...formData, vibe: key })}
                            className={`px-4 py-3 rounded-2xl text-xs font-black transition-all border-2 ${formData.vibe === key
                                ? `${vibe.button.replace('hover:', '')} border-transparent text-white shadow-lg scale-[1.02]`
                                : 'bg-white/50 text-gray-600 border-white/40 hover:bg-white/80'
                                }`}
                        >
                            {vibe.name.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sentence Selection Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest ml-1">Proposal Message</label>
                    <button
                        type="button"
                        onClick={handleSurprise}
                        className="text-[10px] font-black text-rose-500 hover:text-rose-600 transition-colors flex items-center gap-1 uppercase tracking-wider"
                    >
                        🎲 Surprise Me
                    </button>
                </div>

                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 no-scrollbar animate-in fade-in duration-500">
                    {(proposalSentences[formData.vibe] || proposalSentences.cute).map((s, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => setSelectedSentence(s)}
                            className={`w-full text-left p-4 rounded-2xl text-xs font-bold leading-relaxed transition-all border-2 ${selectedSentence === s
                                ? 'bg-rose-500 text-white border-rose-500 shadow-xl scale-[1.01]'
                                : 'bg-white/50 text-gray-700 border-white/40 hover:bg-white/80'
                                }`}
                        >
                            {personalizeSentence(s, formData.recipient, formData.sender)}
                        </button>
                    ))}
                </div>
                <p className="text-[10px] text-gray-400 font-medium text-center uppercase tracking-widest italic">
                    Every sentence includes "Do you love me?"
                </p>
            </div>

            {/* Settings Section */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Difficulty</label>
                    <select
                        value={formData.difficulty}
                        onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                        className="w-full px-3 py-3 rounded-2xl bg-white/50 border border-white/30 outline-none font-medium text-gray-700 text-sm cursor-pointer appearance-none"
                    >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="extreme">Extreme</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Celebration</label>
                    <div className="flex gap-1 overflow-x-auto no-scrollbar bg-white/30 p-1 rounded-2xl border border-white/20">
                        {Object.entries(CELEBRATIONS).map(([key, item]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setFormData({ ...formData, celebration: key })}
                                className={`p-2 rounded-xl text-xl transition-all ${formData.celebration === key
                                    ? 'bg-white shadow-sm scale-110'
                                    : 'opacity-50 grayscale hover:grayscale-0'
                                    }`}
                                title={item.name}
                            >
                                {item.emoji}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <button
                type="submit"
                className="w-full py-5 bg-rose-500 hover:bg-rose-600 text-white font-black text-lg rounded-2xl shadow-xl shadow-rose-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] mt-2"
            >
                GENERATE YOUR TRAP ❤️
            </button>
        </form>
    );
};


export default SetupForm;
