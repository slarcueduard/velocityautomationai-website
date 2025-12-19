import Link from 'next/link';
import { getSortedPostsData } from '../../lib/blog';

export default function BlogIndex() {
    const allPostsData = getSortedPostsData();

    return (
        <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                        Social Spark Updates
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Stay up to date with the latest features, improvements, and news from the Social Spark team.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {allPostsData.map(({ slug, date, title, excerpt }) => (
                        <Link key={slug} href={`/blog/${slug}`} className="group">
                            <div className="h-full bg-[#161b22] border border-gray-800 rounded-2xl p-6 transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/10 hover:-translate-y-1">
                                <div className="text-sm text-blue-400 mb-3 font-medium">
                                    {date}
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-300 transition-colors">
                                    {title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {excerpt}
                                </p>
                                <div className="mt-4 flex items-center text-blue-500 text-sm font-semibold">
                                    Read more <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
