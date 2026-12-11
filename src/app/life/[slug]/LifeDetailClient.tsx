'use client'

/*
  Life 상세 — 공통 컴포넌트(@jji/ui PostDetail) 사용
  구성은 Log 상세와 동일 (커버 + 오른쪽 목차 + 목록으로 링크)
  + 본문 맨 위에 썸네일 (가운데 16:9 직사각형, 블로그형)
  레이아웃/플로팅 바/목차/서랍 등 UI 수정은 jji-ui 레포에서 → ne-frontend Blog와 함께 반영됨
*/
import { PostDetail } from '@jji/ui'
import type { LifePost } from '@/types'
import Footer from '@/components/layout/Footer'

interface Props {
  post: LifePost
  allPosts: LifePost[]
  children?: React.ReactNode
}

const toSummary = (p: LifePost) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  category: p.category,
  date: p.sub,
  thumbnail: p.thumb || p.thumbnail,
  tags: p.tags,
})

export default function LifeDetailClient({ post, allPosts, children }: Props) {
  const thumb = post.thumb || post.thumbnail
  return (
    <>
      <div className="life-detail">
      <PostDetail
        post={toSummary(post)}
        posts={allPosts.map(toSummary)}
        basePath="/life"
        hero="cover"
        showDate={false}
        labels={{ toc: '목차' }}
        backLink={{ href: '/life', label: '← 라이프 목록으로' }}
      >
        {thumb && (
          <div className="life-thumb">
            <img src={thumb} alt={post.title} />
          </div>
        )}
        {children}
      </PostDetail>
      </div>
      <Footer />
    </>
  )
}
