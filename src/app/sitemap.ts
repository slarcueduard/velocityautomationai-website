import { MetadataRoute } from 'next';
import { getSortedPostsData } from '../lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://velocityautomationai.com';
    const posts = getSortedPostsData();

    const blogPosts = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.date,
    }));

    const routes = ['', '/blog'].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date().toISOString(),
    }));

    return [...routes, ...blogPosts];
}
