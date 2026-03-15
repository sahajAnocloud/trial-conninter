import Image from 'next/image';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { urlForImage } from '@/sanity/lib/image';
import styles from './BlogInsightsSection.module.css';

async function getLatestPosts() {
    const query = `*[_type == "post"] | order(publishedAt desc) [0...3] {
        title,
        "slug": slug.current,
        mainImage,
        excerpt,
        publishedAt,
        readTime,
        "category": categories[0]->title
    }`;
    const posts = await client.fetch(query);
    return posts;
}

export default async function BlogInsightsSection() {
    const posts = await getLatestPosts();

    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <div className={styles.headerText}>
                        <span className="section-eyebrow">Healthcare Insights</span>
                        <h2 className={styles.title}>Latest <span className="gradient-text">Insights</span></h2>
                        <p className={styles.description}>
                            Stay updated with the latest trends, expert opinions, and best practices in healthcare management.
                        </p>
                    </div>
                    <Link href="/blog" className="btn-secondary">
                        View All Articles
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                <div className={styles.grid}>
                    {posts.map((post: any, index: number) => {
                        const publishDate = post.publishedAt 
                            ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })
                            : 'Coming Soon';

                        return (
                            <Link href={`/blog/${post.slug}`} key={index} className={`${styles.card} card-hover-effect`}>
                                <div className={styles.imageWrapper}>
                                    {post.mainImage && (
                                        <Image
                                            src={urlForImage(post.mainImage).url()}
                                            alt={post.title}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                        />
                                    )}
                                    {post.category && <div className={styles.categoryBadge}>{post.category}</div>}
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <span>{publishDate}</span>
                                        <span className={styles.dot}>•</span>
                                        <span>{post.readTime || '5 min read'}</span>
                                    </div>
                                    <h3 className={styles.cardTitle}>{post.title}</h3>
                                    <p className={styles.cardExcerpt}>{post.excerpt}</p>
                                    <div className={styles.readMore}>
                                        Read Article
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                            <polyline points="12 5 19 12 12 19"></polyline>
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
