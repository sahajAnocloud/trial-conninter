import { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client'; // Adjust path based on your structure
import { groq } from 'next-sanity';

// Define the shape of our Sanity response
interface PostSlug {
    slug: string;
    _updatedAt: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://conninter.com'; // Replace with your production URL

    // 1. Fetch all blog post slugs and their last updated timestamps from Sanity
    const query = groq`*[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  }`;

    const posts: PostSlug[] = await client.fetch(query, {}, { cache: 'no-store' });

    // 2. Map posts to Sitemap format
    const blogEntries = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post._updatedAt),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    // 3. Add your static pages (Home, About, Services, etc.)
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 1.0,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        },
    ];

    return [...staticPages, ...blogEntries];
}