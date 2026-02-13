import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <div className="flex-1 py-12 px-6">
                <div className="max-w-2xl mx-auto space-y-8">
                    <Link to="/" className="inline-flex items-center text-rose-500 font-bold hover:underline mb-8">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Creator
                    </Link>

                    <h1 className="text-4xl font-black text-gray-800">About Valentine Trap</h1>

                    <div className="prose prose-rose text-gray-600 space-y-4">
                        <p>
                            Valentine Trap belongs to a new generation of viral interactive experiences. Built for the modern web, it combines psychological humor with smooth software mechanics to create memorable moments between people.
                        </p>
                        <h2 className="text-2xl font-bold text-gray-800 pt-4">How it works</h2>
                        <p>
                            You personalize a message and a vibe. We generate a unique URL that encodes your choices. When your partner opens the link, the "No" button will actively escape their cursor/finger, making "Yes" the only viable choice (until they give up and laugh).
                        </p>
                        <h2 className="text-2xl font-bold text-gray-800 pt-4">Is it free?</h2>
                        <p>
                            Yes! We sustain the platform through our passion for creating fun experiences. No data is stored on our servers; everything is handled via URL parameters to ensure your privacy.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default About;
