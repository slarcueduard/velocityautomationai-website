import Link from 'next/link';

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
                <h1 className="text-4xl font-bold mb-8 text-white">Privacy Policy</h1>
                <p className="text-sm text-gray-400 mb-8">Last Updated: May 2024</p>

                <section className="mb-8">
                    <p>
                        At Velocity Automation AI ("we", "our", or "us"), we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data when you use our website and services, including Social Spark AI.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">1. Information We Collect</h2>
                    <ul className="list-disc pl-5 space-y-2 text-gray-300">
                        <li><strong>Account Information:</strong> Name, email address, and billing details when you sign up.</li>
                        <li><strong>Usage Data:</strong> Information on how you interact with our tools, including generated content types and frequency.</li>
                        <li><strong>Social Media Data:</strong> If you connect your accounts (LinkedIn, X/Twitter), we process data required to post content on your behalf. We do NOT store your passwords.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">2. How We Use Your Information</h2>
                    <p>We use your data to:</p>
                    <ul className="list-disc pl-5 space-y-2 text-gray-300">
                        <li>Provide and maintain our AI services.</li>
                        <li>Improve our AI models (anonymized data only).</li>
                        <li>Process transactions and send related alerts.</li>
                        <li>Communicate with you about updates or support.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">3. Data Security</h2>
                    <p>
                        We implement industry-standard security measures, including encryption and strict access controls. However, no method of transmission over the Internet is 100% secure.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-white">4. Contact Us</h2>
                    <p>
                        If you have questions about this policy, please contact us at <a href="mailto:support@velocityautomationai.com" className="text-blue-400 hover:underline">support@velocityautomationai.com</a>.
                    </p>
                </section>

                <div className="mt-12 pt-8 border-t border-gray-800">
                    <Link href="/" className="text-blue-400 hover:text-white transition-colors">← Back to Home</Link>
                </div>
            </div>
        </div>
    );
}
