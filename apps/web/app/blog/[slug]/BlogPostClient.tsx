'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PortableText } from '@portabletext/react';
import { RichTextComponents } from '@/components/RichTextComponents';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import { ArticleProgressBar } from './ArticleProgressBar';
import { StickyArticleHeader } from './StickyArticleHeader';

interface BlogPostClientProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    post: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    relatedPosts?: any[];
}

// Social icons
const FacebookIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);
const LinkedinIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);
const TwitterIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
);

export default function BlogPostClient({ post, relatedPosts = [] }: BlogPostClientProps) {
    const [likeCount, setLikeCount] = useState<number>(post.likes ?? 0);
    const [hasLiked, setHasLiked] = useState(false);
    const [liking, setLiking] = useState(false);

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

    // Read localStorage to see if this post was already liked
    useEffect(() => {
        if (!post.slug) return;
        const liked = localStorage.getItem(`liked:${post.slug}`);
        if (liked === 'true') setHasLiked(true);
    }, [post.slug]);

    const handleLike = async () => {
        if (hasLiked || liking || !post.slug) return;
        
        // Optimistic UI
        setHasLiked(true);
        setLikeCount(prev => prev + 1);
        localStorage.setItem(`liked:${post.slug}`, 'true');

        try {
            const res = await fetch('/api/blog/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ slug: post.slug }),
            });
            if (!res.ok) {
                // Rollback if failed
                setHasLiked(false);
                setLikeCount(prev => prev - 1);
                localStorage.removeItem(`liked:${post.slug}`);
            } else {
                const data = await res.json();
                if (data.likes !== undefined) {
                    setLikeCount(data.likes);
                }
            }
        } catch {
            // Rollback if failed
            setHasLiked(false);
            setLikeCount(prev => prev - 1);
            localStorage.removeItem(`liked:${post.slug}`);
        }
    };

    const blogComponents = {
        ...RichTextComponents,
        types: {
            ...RichTextComponents.types,
            keyTakeaways: ({ value }: any) => (
                <div className={styles.keyTakeaways}>
                    <div className={styles.keyTakeawaysLabel}>KEY TAKEAWAYS</div>
                    <ul>
                        {(value.items || value.list || []).map((item: any, i: number) => (
                            <li key={i}>{typeof item === 'string' ? item : (item.text || JSON.stringify(item))}</li>
                        ))}
                    </ul>
                </div>
            )
        }
    };

    return (
        <article className={styles.article}>
            <ArticleProgressBar />
            <StickyArticleHeader title={post.title} readTime={post.readTime} />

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
                    <Image 
                        src={post.mainImage} 
                        alt={post.title} 
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className={styles.coverImage} 
                    />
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
                    components={blogComponents}
                />
            </motion.div>

            <motion.div
                className={styles.likeSection}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.5, delay: 0.35 }}
                style={{ margin: '2rem 0' }}
            >
                <button
                    onClick={handleLike}
                    disabled={hasLiked || liking}
                    title={hasLiked ? 'You already liked this post' : 'Like this post'}
                    className={`${styles.likeButton} ${hasLiked ? styles.liked : ''}`}
                >
                    <span className={styles.heartIcon}>{hasLiked ? '❤️' : '🤍'}</span>
                    {likeCount > 0 && <span>{likeCount}</span>}
                    {hasLiked ? 'Liked' : 'Like'}
                </button>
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
                                <div className={styles.relatedImageWrap}>
                                    {rp.mainImage && rp.mainImage.length > 0 ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={rp.mainImage} alt={rp.title} className={styles.relatedImage} />
                                    ) : (
                                        <div className={styles.imagePlaceholder} />
                                    )}
                                </div>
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
