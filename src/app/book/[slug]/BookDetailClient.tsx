'use client'

/*
  Book 상세 — 공통 컴포넌트(@jji/ui PostDetail) 사용
  상단은 기존처럼 표지 + 책 정보, 본문은 Log 상세와 동일 (오른쪽 목차 · 플로팅 바 · 서랍 · 목록으로 링크)
  레이아웃/플로팅 바/서랍 등 UI 수정은 jji-ui 레포에서 → ne-frontend Blog와 함께 반영됨
*/
import { PostDetail } from '@jji/ui'
import type { Book } from '@/types'
import { formatDate } from '@/lib/formatDate'
import Footer from '@/components/layout/Footer'

interface Props {
  book: Book
  allBooks: Book[]
  children?: React.ReactNode
}

const toSummary = (b: Book) => ({
  id: b.id,
  slug: b.slug,
  title: b.title,
  category: b.category,
  date: b.readDate,
  thumbnail: b.coverUrl,
})

export default function BookDetailClient({ book, allBooks, children }: Props) {
  // 책 정보 (출판사 · 날짜 · 평가 · 첫인상 · 한줄요약) — 표지 옆
  const rows = [
    ['출판사', book.publisher],
    ['시작 날짜', book.startDate && formatDate(book.startDate)],
    ['읽은 날짜', book.readDate && formatDate(book.readDate)],
    ['평가', book.rating ? '⭐'.repeat(book.rating) : ''],
    ['첫인상', book.firstImpression],
    ['한줄요약', book.summary],
  ].filter(([, v]) => v) as [string, string][]

  return (
    <>
      <div className="book-detail">
      <PostDetail
        post={toSummary(book)}
        posts={allBooks.map(toSummary)}
        basePath="/book"
        hero="none"                          // 제목 · 카테고리는 아래 표지 영역에서 표시 (globals.css에서 기본 제목 숨김)
        showDate={false}                    // 읽은 날짜는 책 정보에 표시
        labels={{ toc: '목차' }}
        backLink={{ href: '/book', label: '← 북 목록으로' }}
      >
        <div className="book-head">
          {book.coverUrl && <img src={book.coverUrl} alt={book.title} className="book-cover" />}
          <div className="book-info">
            <h1 className="book-title">{book.title}</h1>
            <p className="book-author">{book.author}</p>
            <span className="book-cat">#{book.category}</span>
            {rows.map(([label, value]) => (
              <div key={label} className="book-row">
                <span className="book-label">{label}</span>
                <span className="book-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
        {children}
      </PostDetail>
      </div>
      <Footer />
    </>
  )
}
