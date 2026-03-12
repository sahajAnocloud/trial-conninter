import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';
import BlogPostClient from './BlogPostClient';
// ... other imports

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const query = groq`*[_type == "post" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    "author": author->name,
    "authorImage": author->image.asset->url,
    "mainImage": mainImage.asset->url,
    publishedAt,
    excerpt,
    body
  }`;

  const post = await client.fetch(query, { slug: params.slug });

  if (!post) return null;

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage', // Specialized for healthcare
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://conninter.com/blog/${post.slug}`,
    },
    'headline': post.title,
    'description': post.excerpt,
    'image': post.mainImage,
    'datePublished': post.publishedAt,
    'dateModified': post._updatedAt || post.publishedAt,
    'author': {
      '@type': 'Person',
      'name': post.author || 'Conninter Editorial Team',
      'image': post.authorImage,
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Conninter',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://conninter.com/logo.png', // Update to your actual logo
      },
    },
  };

  return (
    <section>
      {/* Add the JSON-LD to the head of the page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Your existing BlogPostClient and UI components */}
      <BlogPostClient post={post} />
    </section>
  );
}