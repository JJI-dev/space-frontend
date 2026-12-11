import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { books } from '@/lib/data/book' 
import { notFound } from 'next/navigation'
import BookDetailClient from './BookDetailClient'

export function generateStaticParams() {
  // slug가 비어 있는 책(위시 등)은 id 주소로만 만든다
  return books.flatMap((b) => (b.slug ? [{ slug: b.slug }, { slug: b.id }] : [{ slug: b.id }]))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const book = books.find(b => b.slug === slug || b.id === slug)
  if (!book) return {}

  const baseUrl = 'https://space.jji.kr'
  const url = `${baseUrl}/book/${book.slug}`
  const description = (book.firstImpression || '').trim() || book.title

  return {
    title: book.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: book.title,
      description,
      url,
      siteName: 'JJI',
      images: book.coverUrl ? [{ url: book.coverUrl, alt: book.title }] : undefined,
      locale: 'ko_KR',
      type: 'article',
    },
    twitter: {
      card: book.coverUrl ? 'summary_large_image' : 'summary',
      title: book.title,
      description,
      images: book.coverUrl ? [book.coverUrl] : undefined,
    },
  }
}

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const book = books.find(b => b.slug === slug || b.id === slug)
  
  if (!book) notFound()

  // Prefer slug-based MDX path, but keep id-based fallback for legacy files.
  const candidatePaths = [
    path.join(process.cwd(), 'content/book', `${book.slug}.mdx`),
    path.join(process.cwd(), 'content/book', `${book.id}.mdx`),
  ]
  const filePath = candidatePaths.find((p) => fs.existsSync(p))
  
  let fileContent = ''
  if (!filePath) {
    return (
      <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center', padding: '0 var(--px)' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="9" y1="15" x2="15" y2="15"></line>
          </svg>
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.04em', marginBottom: '12px', color: 'var(--black)' }}>
          앗! 아직 연성 파일이 없어요.
        </h2>
        <p style={{ color: 'var(--gray-400)', fontSize: '15px', lineHeight: '1.6', marginBottom: '32px' }}>
          열심히 작성 중이거나 경로가 잘못된 것 같아요.<br />
          <code style={{ fontSize: '12px', background: 'var(--gray-100)', padding: '4px 8px', borderRadius: '6px', marginTop: '12px', display: 'inline-block', color: 'var(--gray-600)' }}>
            content/book/{book.slug}.mdx (or {book.id}.mdx)
          </code>
        </p>
        
        <Link href="/book" style={{ display: 'inline-block', padding: '12px 24px', background: 'var(--black)', color: 'var(--white)', borderRadius: '100px', fontSize: '14px', fontWeight: 600 }}>
          목록으로 돌아가기
        </Link>
      </div>
    ) 
  }

  try {
    fileContent = fs.readFileSync(filePath, 'utf8')
  } catch {
    notFound()
  }
  
  const { content } = matter(fileContent)

  return (
    <BookDetailClient book={book} allBooks={books}>
      <MDXRemote source={content} />
    </BookDetailClient>
  )
}
