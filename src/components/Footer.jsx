import React from 'react';
import { Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full py-6 mt-12 border-t border-gray-100 flex flex-col items-center justify-center">
            <p className="text-gray-400 text-sm font-medium tracking-tight flex items-center gap-1.5">
                designed and developed by{' '}
                <a
                    href="https://www.facebook.com/gajaan8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 font-bold hover:text-rose-500 transition-all flex items-center gap-1.5 group"
                >
                    <span>Gajaananth - Tradiq Zium Tech!</span>
                    <Facebook className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" />
                </a>
            </p>
        </footer>
    );
};

export default Footer;
