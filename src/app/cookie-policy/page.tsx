import Link from 'next/link';

export default function CookiePolicy() {
    return (
        <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
                <h1 className="text-4xl font-bold mb-8 text-white">Cookie Policy</h1>
                <p className="text-sm text-gray-400 mb-8">Last Updated: May 2024</p>

                <section className="mb-8">
                    <p>
                        Velocity Automation AI uses cookies to enhance your experience, analyze site traffic, and understand where our audience is coming from.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">What Are Cookies?</h2>
                    <p>
                        Cookies are small text files stored on your device when you visit a website. They help the website remember your actions and preferences over a period of time.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">Types of Cookies We Use</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-xl font-medium text-white">Essential Cookies</h3>
                            <p className="text-gray-300">Necessary for the website to function (e.g., authentication, security).</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-medium text-white">Analytics Cookies</h3>
                            <p className="text-gray-300">Help us understand how visitors interact with our website (e.g., Google Analytics).</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-medium text-white">Functionality Cookies</h3>
                            <p className="text-gray-300">Allow us to remember choices you make (like your preferred language).</p>
                        </div>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">Managing Cookies</h2>
                    <p>
                        You can control specific cookie preferences through your browser settings. blocking certain cookies may impact your experience on our site.
                    </p>
                </section>

                <div className="mt-12 pt-8 border-t border-gray-800">
                    <Link href="/" className="text-blue-400 hover:text-white transition-colors">← Back to Home</Link>
                </div>
            </div>
        </div>
    );
}
