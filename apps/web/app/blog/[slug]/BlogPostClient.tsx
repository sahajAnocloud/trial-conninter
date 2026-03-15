'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PortableText } from '@portabletext/react';
import { RichTextComponents } from '@/components/RichTextComponents';
import Link from 'next/link';
import styles from './page.module.css';

interface BlogPostClientProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    post: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    relatedPosts?: any[];
}

// Social icons
const FacebookIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);
const LinkedinIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);
const TwitterIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
);
const WhatsAppIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.996 0A12.043 12.043 0 00.375 16.32L0 24l7.989-2.093a12.016 12.016 0 004.007.697h.005c6.64 0 12.043-5.395 12.043-12.035C24 3.793 20.84 0 11.996 0zm0 20.24h-.005a9.98 9.98 0 01-5.088-1.385l-.365-.217-3.784.991.998-3.687-.238-.38a9.96 9.96 0 01-1.531-5.322c0-5.503 4.485-9.982 9.996-9.982 2.668 0 5.176 1.04 7.058 2.923A9.988 9.988 0 0122.023 10.24c0 5.498-4.484 9.999-10.027 10zM17.48 14.15c-.299-.15-1.782-.88-2.062-.98-.28-.1-.482-.15-.684.15-.201.299-.785.98-.96 1.18-.176.2-.353.224-.652.074-1.637-.822-2.73-1.523-3.79-3.26-.176-.298-.016-.459.133-.61.134-.134.3-.3.45-.45.151-.15.201-.25.301-.4.1-.15.051-.282-.025-.432-.075-.15-.685-1.65-.938-2.26-.245-.595-.494-.515-.685-.525-.176-.01-.377-.01-.58-.01-.2 0-.528.075-.803.375-.276.3-.1055 1.15-.1055 1.15s1.254 2.45 2.862 4.595c1.176 1.571 3.238 4.248 5.485 5.567.9.528 1.62.83 2.185 1.05.91.36 1.735.31 2.38.19.72-.135 2.215-.906 2.53-1.78.315-.875.315-1.625.215-1.78-.1-.15-.35-.24-.65-.39z" />
    </svg>
);

export default function BlogPostClient({ post, relatedPosts = [] }: BlogPostClientProps) {
    const [likeCount, setLikeCount] = useState<number>(post.likes ?? 0);
    const [hasLiked, setHasLiked] = useState(false);
    const [liking, setLiking] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    // Track view on mount (once per page load)
    useEffect(() => {
        if (!post.slug) return;
        fetch('/api/blog/view', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slug: post.slug }),
        }).catch(() => { /* silent fail */ });
    }, [post.slug]);

    // Scroll progress tracker
    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (windowHeight === 0) return;
            const scroll = totalScroll / windowHeight;
            setScrollProgress(scroll * 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Read localStorage to see if this post was already liked
    useEffect(() => {
        if (!post.slug) return;
        const liked = localStorage.getItem(`liked:${post.slug}`);
        if (liked === 'true') setHasLiked(true);
    }, [post.slug]);

    const handleLike = async () => {
        if (hasLiked || liking || !post.slug) return;
        setLiking(true);
        try {
            const res = await fetch('/api/blog/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ slug: post.slug }),
            });
            if (res.ok) {
                const data = await res.json();
                setLikeCount(data.likes ?? likeCount + 1);
                setHasLiked(true);
                localStorage.setItem(`liked:${post.slug}`, 'true');
            }
        } catch { /* silent fail */ }
        finally { setLiking(false); }
    };

    return (
        <article className={styles.article}>
            {/* Reading Progress Bar */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                height: '4px',
                width: '100%',
                backgroundColor: 'transparent',
                zIndex: 9999
            }}>
                <div style={{
                    height: '100%',
                    width: `${scrollProgress}%`,
                    backgroundColor: 'var(--brand-primary)',
                    transition: 'width 0.1s ease-out'
                }} />
            </div>

            {/* Post Header */}
            <motion.header
                className={styles.header}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.5 }}
            >
                <Link href="/blog" className={styles.backLink}>
                    ← All Posts
                </Link>
                <h1 className={styles.title}>{post.title}</h1>
                <div className={styles.metaRow}>
                    <div className={styles.metaLeft}>
                        {post.author && (
                            <span className={styles.authorName}>By {post.author}</span>
                        )}
                        {post.publishedAt && (
                            <span className={styles.publishDate}>
                                {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </span>
                        )}
                        {post.readTime && (
                            <span className={styles.readTime}>⏱ {post.readTime}</span>
                        )}
                    </div>
                    <div className={styles.shareSocials}>
                        <span className={styles.shareLabel}>Share:</span>
                        <a className={styles.socialIcon} aria-label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://conninter.com/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer">
                            <FacebookIcon />
                        </a>
                        <a className={styles.socialIcon} aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://conninter.com/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer">
                            <LinkedinIcon />
                        </a>
                        <a className={styles.socialIcon} aria-label="Share on Twitter" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://conninter.com/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer">
                            <TwitterIcon />
                        </a>
                        <a className={styles.socialIcon} aria-label="Share on WhatsApp" href={`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' https://conninter.com/blog/' + post.slug)}`} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                        </a>
                    </div>
                </div>
            </motion.header>

            {/* Banner Image */}
            {post.mainImage && (
                <motion.div
                    className={styles.coverImageContainer}
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.mainImage} alt={post.title} className={styles.coverImage} />
                </motion.div>
            )}

            {/* Content Body */}
            <motion.div
                className={styles.content}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <PortableText
                    value={post.body}
                    components={RichTextComponents}
                />
            </motion.div>

            {/* Like Button */}
            <motion.div
                style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '2rem 0' }}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.5, delay: 0.35 }}
            >
                <button
                    onClick={handleLike}
                    disabled={hasLiked || liking}
                    title={hasLiked ? 'You already liked this post' : 'Like this post'}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 20px',
                        borderRadius: '50px',
                        border: hasLiked ? '1.5px solid #e05c7a' : '1.5px solid var(--neutral-300, #d1d5db)',
                        background: hasLiked ? '#fdf2f5' : 'transparent',
                        color: hasLiked ? '#e05c7a' : 'var(--neutral-500, #6b7280)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        cursor: hasLiked ? 'default' : 'pointer',
                        transition: 'all 0.2s ease',
                        opacity: liking ? 0.6 : 1,
                    }}
                >
                    <span style={{ fontSize: '1.1rem' }}>{hasLiked ? '❤️' : '🤍'}</span>
                    {likeCount > 0 ? `${likeCount} ${likeCount === 1 ? 'Like' : 'Likes'}` : 'Like this post'}
                </button>
                {hasLiked && (
                    <span style={{ fontSize: '0.82rem', color: '#e05c7a' }}>Thanks for the like!</span>
                )}
            </motion.div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
                <motion.div
                    className={styles.tagsSection}
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <h4 className={styles.tagsTitle}>Keywords &amp; Topics</h4>
                    <div className={styles.tagsList}>
                        {post.tags.map((tag: string) => (
                            <span key={tag} className={styles.tag}>{tag}</span>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
                <motion.section
                    className={styles.relatedSection}
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <h2 className={styles.relatedTitle}>Related Posts</h2>
                    <div className={styles.relatedGrid}>
                        {relatedPosts.slice(0, 3).map((rp: any) => (
                            <Link key={rp.slug} href={`/blog/${rp.slug}`} className={styles.relatedCard}>
                                {rp.mainImage && (
                                    <div className={styles.relatedImageWrap}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={rp.mainImage} alt={rp.title} className={styles.relatedImage} />
                                    </div>
                                )}
                                <div className={styles.relatedContent}>
                                    {rp.author && <p className={styles.relatedAuthor}>By: {rp.author}</p>}
                                    <h3 className={styles.relatedPostTitle}>{rp.title}</h3>
                                    <p className={styles.relatedExcerpt}>{rp.excerpt || ''}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </motion.section>
            )}
        </article>
    );
}
