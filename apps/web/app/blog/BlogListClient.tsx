'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

export interface Post {
    title: string;
    slug: string;
    author?: string;
    category?: string;
    mainImage?: string;
    publishedAt?: string;
    excerpt?: string;
    readTime?: string;
    tags?: string[];
    views?: number;
    isFeatured?: boolean;
}

interface BlogListClientProps {
    posts: Post[];
    categories: string[];
}

const ITEMS_PER_PAGE = 6;

// SVG Components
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
const StarIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ verticalAlign: 'middle' }}>
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
);
const EyeIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);
const SearchIconSVG = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);
const ArrowRightIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
    </svg>
);

// Helper for scroll reveal
const RevealWrapper = ({ children, delayClass = '' }: { children: React.ReactNode, delayClass?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useIntersectionObserver(ref, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    return (
        <div ref={ref} className={`${styles.reveal} ${inView ? styles.inView : ''} ${delayClass ? styles[delayClass] : ''}`}>
            {children}
        </div>
    );
};

// Mapping categories to specific solid colors
const getCategoryClass = (cat?: string, s?: Record<string, string>) => {
    const c = cat || 'Updates';
    const st = s ?? {};
    if (c.includes('Trends')) return st.catTrends ?? '';
    if (c.includes('Case')) return st.catCase ?? '';
    if (c.includes('Product')) return st.catProduct ?? '';
    if (c.includes('News')) return st.catNews ?? '';
    return st.catDefault ?? '';
};

// Featured editorial card — full-width horizontal layout
const FeaturedCard = ({ post }: { post: Post }) => {
    const formatDate = (d?: string) =>
        d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

    return (
        <div className={styles.featuredCard}>
            {/* Decorative background number */}
            <span className={styles.decorativeNumber} aria-hidden="true">01</span>

            <div className={styles.featuredTextCol}>
                {/* Category badge */}
                <div className={styles.featuredBadgeRow}>
                    <span className={`${styles.catBadgeFilled} ${getCategoryClass(post.category, styles)}`}>
                        <StarIcon /> {post.category || 'Featured'}
                    </span>
                </div>

                <h2 className={styles.featuredTitle}>{post.title}</h2>

                {post.excerpt && (
                    <p className={styles.featuredExcerpt}>{post.excerpt}</p>
                )}

                <div className={styles.featuredAuthorRow}>
                    <span>{post.author || 'Conninter Team'}</span>
                    {post.publishedAt && (
                        <><span className={styles.featuredDot}>·</span><span>{formatDate(post.publishedAt)}</span></>
                    )}
                    {post.readTime && (
                        <><span className={styles.featuredDot}>·</span><span>{post.readTime}</span></>
                    )}
                </div>

                <Link
                    href={`/blog/${post.slug}`}
                    className={styles.featuredCta}
                >
                    Read Article <span className={styles.featuredCtaArrow}>→</span>
                </Link>
            </div>

            <div className={styles.featuredImageCol}>
                {post.mainImage ? (
                    <Image
                        src={post.mainImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 60vw"
                        className={styles.featuredImage}
                        priority
                    />
                ) : (
                    <div className={styles.imagePlaceholder}>
                        <div className={styles.placeholderPattern}></div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Reusable Card Component for uniform size
const BlogCard = ({ post, formatViews }: { post: Post, formatViews: (v: number | null | undefined) => string }) => {
    return (
        <div className={styles.gridCard}>
            <Link href={`/blog/${post.slug}`} className={styles.stretchedLink}>
                {post.title}
            </Link>
            <div className={styles.gridCardImageContainer}>
                {post.mainImage ? (
                    <Image src={post.mainImage} alt={post.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={styles.gridCardImage} />
                ) : (
                    <div className={styles.imagePlaceholder}>
                        <div className={styles.placeholderPattern}></div>
                    </div>
                )}
                <div className={styles.gridCardBadge}>
                    <span className={`${styles.catBadgeFilled} ${getCategoryClass(post.category, styles)}`}>
                        {post.category || 'Updates'}
                    </span>
                </div>
            </div>

            <div className={styles.gridCardContent}>
                <h3 className={styles.gridCardTitle}>{post.title}</h3>
                <p className={styles.gridCardExcerpt}>
                    {post.excerpt}
                </p>

                <Link href={`/blog/${post.slug}`} className={styles.readMoreLink} onClick={(e) => {
                    e.stopPropagation();
                }}>
                    Read Article <span className={styles.readMoreIcon}><ArrowRightIcon /></span>
                </Link>

                <div className={styles.gridCardFooter}>
                    <div className={styles.metaRow} style={{ marginBottom: 0, fontSize: '13px' }}>
                        <span className={styles.authorName}>{post.author || 'Conninter Team'}</span>
                    </div>
                    {/* FIX 2: Only show views when > 0 */}
                    {(post.views ?? 0) > 0 && (
                        <div className={styles.viewCount}>
                            <span className={styles.readTimeIcon}><EyeIcon /></span>
                            <span>{formatViews(post.views)}</span>
                        </div>
                    )}

                    <div className={styles.socialShareReveal}>
                        <a className={styles.socialIconBtn} aria-label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://conninter.com/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer">
                            <FacebookIcon />
                        </a>
                        <a className={styles.socialIconBtn} aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://conninter.com/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer">
                            <LinkedinIcon />
                        </a>
                        <a className={styles.socialIconBtn} aria-label="Share on Twitter" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://conninter.com/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer">
                            <TwitterIcon />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function BlogListClient({ posts, categories }: BlogListClientProps) {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
    const [isFiltering, setIsFiltering] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    // Simulated filtering delay for premium shimmer feel
    useEffect(() => {
        setIsFiltering(true);
        const timer = setTimeout(() => {
            setIsFiltering(false);
            setVisibleCount(ITEMS_PER_PAGE); // Reset count on filter change
        }, 400);
        return () => clearTimeout(timer);
    }, [activeCategory, searchQuery]);

    const handleLoadMore = () => {
        setIsLoadingMore(true);
        setTimeout(() => {
            setVisibleCount(prev => prev + ITEMS_PER_PAGE);
            setIsLoadingMore(false);
        }, 600);
    };

    const filteredPosts = posts.filter(post => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
        const matchesSearch = !searchQuery || 
            post.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
            post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.author?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const isAllFilter = activeCategory === 'All' && !searchQuery;

    const formatViews = (views: number | null | undefined) => {
        const v = views ?? 0;
        if (v >= 1000) return (v / 1000).toFixed(1) + 'k Views';
        return v + (v === 1 ? ' View' : ' Views');
    };

    const hasMore = filteredPosts.length > visibleCount;

    return (
        <>
            {/* HERO SECTION */}
            <section className={styles.heroSection}>
                <div className={styles.heroGradientMesh}></div>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Conninter Blog</h1>
                    <p className={styles.heroSubtitle}>
                        Clinical updates, medical knowledge, and career guidance for healthcare professionals.
                    </p>
                    
                    <div className={styles.searchGlassContainer}>
                        <div className={styles.searchIconGlass}>
                            <SearchIconSVG />
                        </div>
                        <input
                            type="text"
                            className={styles.searchGlassInput}
                            placeholder="Search articles by title, excerpt, or author..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* STICKY CATEGORY BAR */}
            <div className={styles.stickyCatWrapper}>
                <div className={styles.catRow}>
                    {categories.map((c) => (
                        <button
                            key={c}
                            onClick={() => setActiveCategory(c)}
                            className={`${styles.catPill} ${c === activeCategory ? styles.catPillActive : ''}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.contentContainer}>
                {isFiltering ? (
                    /* SKELETON LOADING STATE */
                    <div className={styles.mainGrid}>
                        {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
                            <div key={`shimmer-${i}`} className={styles.shimmerCard}>
                                <div className={`${styles.shimmerBlock} ${styles.shimmerImage}`}></div>
                                <div className={styles.shimmerContent}>
                                    <div className={`${styles.shimmerBlock} ${styles.shimmerTitle}`}></div>
                                    <div className={`${styles.shimmerBlock} ${styles.shimmerLine}`}></div>
                                    <div className={`${styles.shimmerBlock} ${styles.shimmerLine}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredPosts.length === 0 ? (
                    /* EMPTY STATE */
                    <div className={styles.emptyState}>
                        <svg className={styles.emptyStateIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <h3 className={styles.emptyStateText}>No articles found</h3>
                        <p>We couldn't find any articles matching "{searchQuery || activeCategory}".</p>
                    </div>
                ) : (
                    <>
                        {/* FEATURED SECTION — full-width editorial card (FIX 1) */}
                        {isAllFilter && filteredPosts.some(p => p.isFeatured) && (
                            <div className={styles.featuredSection}>
                                <h2 className={styles.sectionHeading}>Featured Insights</h2>
                                {/* Render only the first featured post as the editorial hero */}
                                <RevealWrapper>
                                    <FeaturedCard post={filteredPosts.find(p => p.isFeatured)!} />
                                </RevealWrapper>
                            </div>
                        )}

                        {/* LATEST SECTION */}
                        {isAllFilter && filteredPosts.some(p => p.isFeatured) && (
                            <h2 className={styles.sectionHeading} style={{ marginTop: '3rem' }}>Latest Updates</h2>
                        )}

                        <div className={styles.mainGrid}>
                            {(isAllFilter ? filteredPosts.filter(p => !p.isFeatured) : filteredPosts).slice(0, visibleCount).map((post, idx) => (
                                <RevealWrapper key={`grid-${post.slug}`} delayClass={`delay${(idx % 3) + 1}`}>
                                    <BlogCard post={post} formatViews={formatViews} />
                                </RevealWrapper>
                            ))}
                        </div>

                        {/* LOAD MORE BUTTON */}
                        {hasMore && (
                            <div className={styles.loadMoreWrapper}>
                                <button onClick={handleLoadMore} className={styles.loadMoreBtn} disabled={isLoadingMore}>
                                    {isLoadingMore ? (
                                        <><span className={styles.loadMoreSpinner}></span> Loading...</>
                                    ) : (
                                        'Load More Articles'
                                    )}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
}
