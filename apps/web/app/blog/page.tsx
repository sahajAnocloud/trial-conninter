import { Metadata } from 'next';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import BlogListClient from './BlogListClient';
import styles from './page.module.css';
import { client } from '../../sanity/lib/client';

export const metadata: Metadata = {
  title: 'Blog & Insights',
  description: 'Healthcare industry trends, case studies, and product updates from the Conninter team.',
  alternates: {
    types: {
      'application/rss+xml': 'https://conninter.com/blog/rss.xml'
    }
  }
};

export const revalidate = 60;

const CATEGORIES = ['All', 'Industry Trends', 'Case Studies', 'Product Updates', 'News'];

// Sanity GROQ query to fetch all posts
const POSTS_QUERY = `*[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    "author": author->name,
    "category": categories[0]->title,
    "mainImage": mainImage.asset->url,
    publishedAt,
    excerpt,
    readTime,
    tags,
    views
}`;

async function getPosts() {
  try {
    const posts = await client.fetch(POSTS_QUERY);
    return posts;
  } catch (err) {
    console.error('Failed to read posts from Sanity', err);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <Navbar alwaysSolid />
      <main className={styles.main}>
        <div className="container">
          <div className={`${styles.header} animate-fade-in-up`}>
            <h1 className={styles.title}>Conninter Blog</h1>
            <p className={styles.subtitle}>Clinical updates, medical knowledge, and career guidance for doctors and healthcare professionals</p>
            <p className={styles.description}>
              The Conninter Blog features expert-written articles covering the latest in medical science, treatment updates,
              disease conditions, healthcare trends, and career advice—carefully curated to support the clinical practice, learning,
              and professional growth of doctors and healthcare professionals.
            </p>
          </div>

          <BlogListClient posts={posts} categories={CATEGORIES} />
        </div>
      </main>
      <Footer />
    </>
  );
}
