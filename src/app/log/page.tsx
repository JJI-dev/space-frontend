'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LOG_POSTS } from '@/lib/data/index'
import type { LogCategory } from '@/types'
import Footer from '@/components/layout/Footer'
import { formatDate, parseDateTime } from '@/lib/formatDate'
import styles from './log.module.css'

const CATEGORIES: LogCategory[] = ['All', 'Product', 'Design', 'Tech', 'Study', 'Essay']
const PER_PAGE = 5

export default function LogPage() {
  const [cat,  setCat]  = useState<LogCategory>('All')
  const [page, setPage] = useState(1)

  // const filtered = cat === 'All' ? LOG_POSTS : LOG_POSTS.filter(p => p.category === cat)

  const sortedPosts = [...LOG_POSTS].sort((a, b) => {
    const dateA = parseDateTime(a.date)
    const dateB = parseDateTime(b.date)
    if (Number.isNaN(dateA) && Number.isNaN(dateB)) return 0
    if (Number.isNaN(dateA)) return 1
    if (Number.isNaN(dateB)) return -1
    if (dateA === dateB) return Number(b.id) - Number(a.id);
    return dateB - dateA;
  });

  const filtered = cat === 'All' ? sortedPosts : sortedPosts.filter(p => p.category === cat)
  const total    = Math.ceil(filtered.length / PER_PAGE)
  const items    = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handleCat = (c: LogCategory) => { setCat(c); setPage(1) }

  const goPage = (n: number) => {
    setPage(n)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className="page-enter">
        <div className={`${styles.pageHeader} reveal`}>
          <h1 className={styles.pageTitle}>Log</h1>
        </div>

        <div className={`${styles.filterBar} reveal reveal-delay-1 no-scrollbar`}>
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`${styles.filterBtn} ${cat === c ? styles.active : ''}`}
              onClick={() => handleCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className={`${styles.list} reveal reveal-delay-2`}>
          {items.map(post => (
            <Link key={post.id} href={`/log/${post.slug}`} className={styles.item}>
              <div className={styles.thumb}>
                {post.thumb
                  ? <img src={post.thumb} alt={post.title} />
                  : <div className={styles.thumbPlaceholder} style={post.color ? { background: post.color } : undefined} />
                }
              </div>
              <div className={styles.body}>
                {/* accent 컬러 카테고리 */}
                <p className={styles.category}>{post.category}</p>
                <h2 className={styles.itemTitle}>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <p className={styles.date}>{formatDate(post.date)}</p>
                <div className={styles.tags}>
                  {post.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.pagination}>
          {page > 1 && (
            <button className={`${styles.pageBtn} ${styles.arrow}`} onClick={() => goPage(page - 1)}>‹</button>
          )}
          {Array.from({ length: total }, (_, i) => i + 1).map(n => (
            <button
              key={n}
              className={`${styles.pageBtn} ${n === page ? styles.pageBtnActive : ''}`}
              onClick={() => goPage(n)}
            >
              {n}
            </button>
          ))}
          {page < total && (
            <button className={`${styles.pageBtn} ${styles.arrow}`} onClick={() => goPage(page + 1)}>›</button>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
