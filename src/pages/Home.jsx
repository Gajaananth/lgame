import React from 'react';
import SetupForm from '../components/SetupForm';
import Footer from '../components/Footer';
import { Heart } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 flex flex-col items-center py-8 md:py-12 px-4">
            <div className="max-w-2xl w-full text-center mb-10 md:mb-12 space-y-4">
                <div className="inline-flex p-3 md:p-4 bg-white rounded-3xl shadow-xl mb-2 md:mb-4 animate-bounce">
                    <Heart className="w-10 h-10 md:w-12 md:h-12 text-rose-500 fill-rose-500" />
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-gray-800 tracking-tight px-2">
                    Valentine <span className="text-rose-500 underline decoration-rose-200 decoration-4 md:decoration-8">Trap</span> Maker
                </h1>
                <p className="text-gray-600 text-base md:text-lg font-medium px-4">
                    Create a viral proposal link that they <span className="italic font-bold text-rose-400 underline decoration-rose-100">literally</span> can't say no to.
                </p>
            </div>

            <SetupForm />

            <Footer />
        </div>
    );
};

export default Home;
