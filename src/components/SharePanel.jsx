import React, { useState } from 'react';
import { Copy, MessageCircle, Send, Share2 } from 'lucide-react';

const SharePanel = ({ url }) => {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareText = "Try this valentine game 😏";

    const shares = [
        {
            name: 'WhatsApp',
            icon: <MessageCircle className="w-5 h-5" />,
            color: 'bg-[#25D366]',
            link: `https://wa.me/?text=${encodeURIComponent(`Try this valentine game 😏 ${url}`)}`
        },
        {
            name: 'Telegram',
            icon: <Send className="w-5 h-5" />,
            color: 'bg-[#0088cc]',
            link: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent('Try this valentine game 😏')}`
        }
    ];

    return (
        <div className="w-full max-w-sm mx-auto p-5 md:p-6 bg-white/60 backdrop-blur-lg rounded-[2rem] shadow-2xl border border-white/30 space-y-4 md:space-y-6">
            <h3 className="text-lg md:text-xl font-bold text-center text-gray-800 tracking-tight">Share the Love 💘</h3>

            <div className="flex items-center space-x-2 p-2.5 md:p-3 bg-white/50 rounded-2xl border border-white/30">
                <input
                    readOnly
                    value={url}
                    className="bg-transparent flex-1 text-xs text-gray-500 outline-none overflow-hidden text-ellipsis whitespace-nowrap font-medium"
                />
                <button
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-rose-100 rounded-xl transition text-rose-500 active:scale-90"
                >
                    {copied ? <span className="text-[10px] font-bold">COPIED!</span> : <Copy className="w-4 h-4" />}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {shares.map(share => (
                    <a
                        key={share.name}
                        href={share.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${share.color} flex items-center justify-center space-x-2 py-3 rounded-2xl text-white font-medium shadow-lg hover:opacity-90 transition transform hover:scale-[1.05]`}
                    >
                        {share.icon}
                        <span>{share.name}</span>
                    </a>
                ))}
            </div>

            <button
                onClick={() => {
                    if (navigator.share) {
                        navigator.share({
                            title: 'Valentine Escape Game',
                            text: shareText,
                            url: url,
                        });
                    }
                }}
                className="w-full py-3 bg-gray-800 text-white rounded-2xl flex items-center justify-center space-x-2 hover:bg-gray-900 transition"
            >
                <Share2 className="w-4 h-4" />
                <span>More Options</span>
            </button>
        </div>
    );
};

export default SharePanel;
