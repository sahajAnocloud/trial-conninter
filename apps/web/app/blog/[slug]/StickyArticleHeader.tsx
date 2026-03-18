'use client'
import { useEffect, useState } from 'react'
import styles from './StickyArticleHeader.module.css'

export function StickyArticleHeader({ 
  title, 
  readTime 
}: { 
  title: string; 
  readTime: string 
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`${styles.stickyHeader} 
      ${visible ? styles.visible : ''}`}>
      <span className={styles.title}>{title}</span>
      <span className={styles.readTime}>⏱ {readTime}</span>
    </div>
  )
}
