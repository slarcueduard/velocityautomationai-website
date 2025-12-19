import Link from 'next/link';
import { getPostData, getSortedPostsData } from '../../../lib/blog';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { AppPromoBanner } from '@/components/app-promo-banner';

export async function generateStaticParams() {
    const posts = getSortedPostsData();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const slug = (await params).slug;
    const postData = getPostData(slug);

    if (!postData) {
        return {
            title: 'Post Not Found',
        };
    }

    return {
        title: postData.title,
        description: postData.excerpt,
        openGraph: {
            title: postData.title,
            description: postData.excerpt,
            type: 'article',
            publishedTime: postData.date,
        },
    };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
    const slug = (await params).slug
    const postData = getPostData(slug);

    if (!postData) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-black text-white py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8 border-b border-gray-800 pb-8">
                    <Link href="/blog" className="text-gray-400 hover:text-white transition-colors flex items-center mb-6 group">
                        <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Back to Updates
                    </Link>
                    <div className="text-blue-400 mb-2 font-medium">{postData.date}</div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                        {postData.title}
                    </h1>
                    <p className="text-xl text-gray-400 leading-relaxed font-light mb-8">
                        {postData.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {postData.tags?.map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                <article className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-strong:text-white prose-ul:text-gray-300 prose-li:marker:text-blue-500 mb-16">
                    <ReactMarkdown>{postData.content}</ReactMarkdown>
                </article>

                <div className="border-t border-gray-800 pt-12">
                    <h3 className="text-2xl font-bold mb-6 text-center">Ready to experience the future?</h3>
                    <AppPromoBanner />
                </div>
            </div>
        </div>
    );
}
