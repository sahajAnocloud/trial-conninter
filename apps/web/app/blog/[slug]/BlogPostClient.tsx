'use client';

import { motion } from 'framer-motion';
import { PortableText } from '@portabletext/react';
import { RichTextComponents } from '@/components/RichTextComponents';
import styles from './page.module.css';

interface BlogPostClientProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    post: any;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <article className={styles.article}>
            <motion.header
                className={styles.articleHeader}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.5 }}
            >
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {post.category && <div className="badge badge-purple">{post.category}</div>}
                    {post.readTime && <div className="badge" style={{ background: 'var(--neutral-100)', color: 'var(--neutral-600)' }}>⏱ {post.readTime}</div>}
                </div>
                <h1 className={styles.articleTitle}>{post.title}</h1>
                <div className={styles.articleMeta}>
                    {post.author && <span style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>By {post.author}</span>}
                    {post.publishedAt && <span>Published on {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
                </div>
            </motion.header>

            {post.mainImage && (
                <motion.div
                    className={styles.coverImageContainerWrapper}
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.mainImage} alt={post.title} className={styles.coverImage} />
                </motion.div>
            )}

            <motion.div
                className={styles.contentBody}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <PortableText
                    value={post.body}
                    components={RichTextComponents}
                />
            </motion.div>

            {post.tags && post.tags.length > 0 && (
                <motion.div
                    style={{
                        marginTop: 'var(--space-12)',
                        paddingTop: 'var(--space-8)',
                        borderTop: '1px solid var(--neutral-200)',
                        maxWidth: '720px',
                        margin: 'var(--space-12) auto 0'
                    }}
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <h4 style={{ color: 'var(--neutral-900)', marginBottom: 'var(--space-4)', fontSize: '18px', fontWeight: 600 }}>Keywords & Topics</h4>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {post.tags.map((tag: string) => (
                            <span key={tag} className="badge" style={{ background: 'var(--neutral-100)', color: 'var(--neutral-600)', padding: '6px 16px', fontSize: '14px' }}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>
            )}
        </article>
    );
}
