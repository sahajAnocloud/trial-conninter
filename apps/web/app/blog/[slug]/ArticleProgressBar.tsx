'use client'
import { useEffect, useState } from 'react'
import styles from './ArticleProgressBar.module.css'

export function ArticleProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight 
        - window.innerHeight
      const pct = docHeight > 0 
        ? Math.min((scrollTop / docHeight) * 100, 100) 
        : 0
      setProgress(pct)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div 
      className={styles.progressBar}
      style={{ width: `${progress}%` }}
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  )
}
