'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import styles from './page.module.css';

interface BlogListClientProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    posts: any[];
    categories: string[];
}

// Social icons SVG components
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
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
);

const WhatsAppIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.996 0A12.043 12.043 0 00.375 16.32L0 24l7.989-2.093a12.016 12.016 0 004.007.697h.005c6.64 0 12.043-5.395 12.043-12.035C24 3.793 20.84 0 11.996 0zm0 20.24h-.005a9.98 9.98 0 01-5.088-1.385l-.365-.217-3.784.991.998-3.687-.238-.38a9.96 9.96 0 01-1.531-5.322c0-5.503 4.485-9.982 9.996-9.982 2.668 0 5.176 1.04 7.058 2.923A9.988 9.988 0 0122.023 10.24c0 5.498-4.484 9.999-10.027 10zM17.48 14.15c-.299-.15-1.782-.88-2.062-.98-.28-.1-.482-.15-.684.15-.201.299-.785.98-.96 1.18-.176.2-.353.224-.652.074-1.637-.822-2.73-1.523-3.79-3.26-.176-.298-.016-.459.133-.61.134-.134.3-.3.45-.45.151-.15.201-.25.301-.4.1-.15.051-.282-.025-.432-.075-.15-.685-1.65-.938-2.26-.245-.595-.494-.515-.685-.525-.176-.01-.377-.01-.58-.01-.2 0-.528.075-.803.375-.276.3-.1055 1.15-.1055 1.15s1.254 2.45 2.862 4.595c1.176 1.571 3.238 4.248 5.485 5.567.9.528 1.62.83 2.185 1.05.91.36 1.735.31 2.38.19.72-.135 2.215-.906 2.53-1.78.315-.875.315-1.625.215-1.78-.1-.15-.35-.24-.65-.39z" />
    </svg>
);

const EyeIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const SearchIconSVG = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function BlogListClient({ posts, categories }: BlogListClientProps) {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredPosts = posts.filter(post => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
        const matchesSearch = !searchQuery || 
            post.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
            post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.author?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.07 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    };

    // Format view count for display
    const formatViews = (views: number = 0) => {
        if (views >= 1000) return (views / 1000).toFixed(1) + 'k Views';
        return views + (views === 1 ? ' View' : ' Views');
    };

    return (
        <>
            <div className={styles.searchContainer}>
                <div className={styles.searchIcon}>
                    <SearchIconSVG />
                </div>
                <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search articles by title, excerpt, or author..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className={styles.catRow}>
                {categories.map((c) => (
                    <button
                        key={c}
                        onClick={() => setActiveCategory(c)}
                        className={`${styles.cat} ${c === activeCategory ? styles.catActive : ''}`}
                    >
                        {c}
                    </button>
                ))}
            </div>

            {filteredPosts.length === 0 ? (
                <div style={{ color: 'var(--neutral-400)', textAlign: 'center', padding: '80px 0' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                    <p>No articles found in <strong>{activeCategory}</strong>.</p>
                </div>
            ) : (
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        className={styles.postGrid}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {filteredPosts.map((p: any) => (
                            <motion.div key={p.slug} variants={itemVariants} className={styles.cardWrapper}>
                                <div className={styles.postCard}>
                                    {/* Image */}
                                    <div className={styles.postImageContainer}>
                                        {p.mainImage ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={p.mainImage} alt={p.title} className={styles.postImage} />
                                        ) : (
                                            <div className={styles.postEmoji}>📰</div>
                                        )}
                                        {p.category && (
                                            <span className={styles.categoryOverlay}>{p.category}</span>
                                        )}
                                    </div>

                                    {/* Card Body */}
                                    <div className={styles.postContent}>
                                        <h3 className={styles.postTitle}>{p.title}</h3>
                                        {p.author && (
                                            <p className={styles.postAuthor}>By: {p.author}</p>
                                        )}
                                        <p className={styles.postExcerpt}>{p.excerpt || 'Read the full article to learn more about the latest in healthcare.'}</p>

                                        <Link href={`/blog/${p.slug}`} className={styles.continueBtn}>
                                            Continue reading
                                        </Link>
                                    </div>

                                    {/* Card Footer */}
                                    <div className={styles.postFooter}>
                                        <div className={styles.socialIcons}>
                                            <a aria-label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://conninter.com/blog/${p.slug}`)}`} target="_blank" rel="noopener noreferrer">
                                                <FacebookIcon />
                                            </a>
                                            <a aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://conninter.com/blog/${p.slug}`)}`} target="_blank" rel="noopener noreferrer">
                                                <LinkedinIcon />
                                            </a>
                                            <a aria-label="Share on Twitter" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://conninter.com/blog/${p.slug}`)}&text=${encodeURIComponent(p.title)}`} target="_blank" rel="noopener noreferrer">
                                                <TwitterIcon />
                                            </a>
                                            <a aria-label="Share on WhatsApp" href={`https://api.whatsapp.com/send?text=${encodeURIComponent(p.title + ' https://conninter.com/blog/' + p.slug)}`} target="_blank" rel="noopener noreferrer">
                                                <WhatsAppIcon />
                                            </a>
                                        </div>
                                        <div className={styles.viewCount}>
                                            <EyeIcon />
                                            <span>{formatViews(p.views)}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            )}
        </>
    );
}
