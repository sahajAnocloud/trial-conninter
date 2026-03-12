'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './page.module.css';

interface BlogListClientProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    posts: any[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function BlogListClient({ posts }: BlogListClientProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    if (posts.length === 0) {
        return (
            <div style={{ color: 'var(--neutral-400)', gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0' }}>
                No articles published yet. Check back soon!
            </div>
        );
    }

    return (
        <motion.div
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Featured Post */}
            <motion.div variants={itemVariants}>
                <Link href={`/blog/${posts[0].slug}`} className={styles.featured}>
                    <div className={styles.featImageContainer}>
                        {posts[0].mainImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={posts[0].mainImage}
                                alt={posts[0].title}
                                className={styles.featImage}
                            />
                        ) : (
                            <div className={styles.featEmoji}>📰</div>
                        )}
                    </div>

                    <div className={styles.featContent}>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                            {posts[0].category && <span className="badge badge-purple">{posts[0].category}</span>}
                            {posts[0].readTime && <span className="badge" style={{ background: 'var(--neutral-100)', color: 'var(--neutral-600)' }}>⏱ {posts[0].readTime}</span>}
                        </div>
                        <h2 className={styles.featTitle}>{posts[0].title}</h2>
                        <p className={styles.featExcerpt}>{posts[0].excerpt || 'Read the full article to learn more.'}</p>
                        <div className={styles.featMeta}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                {posts[0].author && <span style={{ fontWeight: 600, color: 'var(--neutral-900)' }}>{posts[0].author}</span>}
                                <span>{posts[0].publishedAt ? new Date(posts[0].publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Draft'}</span>
                            </div>
                        </div>
                    </div>
                </Link>
            </motion.div>

            {/* Rest of the posts */}
            <div className={styles.postGrid}>
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {posts.slice(1).map((p: any) => (
                    <motion.div key={p.slug} variants={itemVariants} style={{ height: '100%' }}>
                        <Link href={`/blog/${p.slug}`} className={styles.postCard}>
                            <div className={styles.postImageContainer}>
                                {p.mainImage ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={p.mainImage} alt={p.title} className={styles.postImage} />
                                ) : (
                                    <div className={styles.postEmoji}>📰</div>
                                )}
                            </div>

                            <div className={styles.postContent}>
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                                    {p.category && <span className="badge badge-purple">{p.category}</span>}
                                    {p.readTime && <span className="badge" style={{ background: 'var(--neutral-100)', color: 'var(--neutral-600)' }}>⏱ {p.readTime}</span>}
                                </div>
                                <h3 className={styles.postTitle}>{p.title}</h3>
                                <p className={styles.postExcerpt}>{p.excerpt || 'Read the full article...'}</p>
                                <div className={styles.postMeta}>
                                    {p.author && <span style={{ color: 'var(--neutral-900)' }}>{p.author}</span>}
                                    <span>{p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Draft'}</span>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
