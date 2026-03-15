import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import BlogPostClient from './BlogPostClient';
import styles from './page.module.css';

export const revalidate = 60;

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const query = groq`*[_type == "post" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    "author": author->name,
    "authorImage": author->image.asset->url,
    "category": categories[0]->title,
    "mainImage": mainImage.asset->url,
    publishedAt,
    excerpt,
    readTime,
    tags,
    body,
    views,
    likes
  }`;

  const relatedQuery = groq`*[_type == "post" && !(_id in path("drafts.**")) && slug.current != $slug && defined(slug.current)] | order(publishedAt desc) [0...3] {
    title,
    "slug": slug.current,
    "author": author->name,
    "mainImage": mainImage.asset->url,
    excerpt
  }`;

  const [post, relatedPosts] = await Promise.all([
    client.fetch(query, { slug: params.slug }),
    client.fetch(relatedQuery, { slug: params.slug }),
  ]);

  if (!post) return null;

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://conninter.com/blog/${post.slug}`,
    },
    'headline': post.title,
    'description': post.excerpt,
    'image': post.mainImage,
    'datePublished': post.publishedAt,
    'author': {
      '@type': 'Person',
      'name': post.author || 'Conninter Editorial Team',
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Conninter',
    },
  };

  return (
    <>
      <Navbar alwaysSolid />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className={styles.main}>
        <BlogPostClient post={post} relatedPosts={relatedPosts} />
      </main>
      <Footer />
    </>
  );
}