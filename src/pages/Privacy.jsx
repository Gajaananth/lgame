import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const Privacy = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <div className="flex-1 py-12 px-6">
                <div className="max-w-2xl mx-auto space-y-8">
                    <Link to="/" className="inline-flex items-center text-rose-500 font-bold hover:underline mb-8">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Creator
                    </Link>

                    <h1 className="text-4xl font-black text-gray-800">Privacy Policy</h1>

                    <div className="prose prose-rose text-gray-600 space-y-4 text-sm">
                        <p>Last Updated: February 2026</p>
                        <p>
                            Your privacy is important to us. Here's a transparent breakdown of how we handle data:
                        </p>
                        <h3 className="font-bold text-lg text-gray-800">1. Data Collection</h3>
                        <p>
                            We do NOT store any personal information, names, or messages on our servers. All configuration data is stored in the <strong>URL parameters</strong> of the link you generate. This means the data only exists within the link yourself and is processed locally in the user's browser.
                        </p>
                        <h3 className="font-bold text-lg text-gray-800">2. Cookies & Advertising</h3>
                        <p>
                            We NO LONGER serve advertisements on this platform. We prioritize a clean, user-friendly experience without tracking for marketing purposes.
                        </p>
                        <h3 className="font-bold text-lg text-gray-800">3. User Choice</h3>
                        <p>
                            Everything is purely client-side. If you delete the URL, the "trap" is gone.
                        </p>
                        <h3 className="font-bold text-lg text-gray-800">4. Third Party Services</h3>
                        <p>
                            We may use minimal analytics tools (like Vercel Analytics) to understand aggregate traffic patterns, which do not identify individual users.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Privacy;
