'use client'

/*
  Log 상세 — 공통 컴포넌트(@jji/ui PostDetail) 사용
  구성은 jji Blog 상세와 동일 (커버 + 오른쪽 목차 + 목록으로 링크)
  레이아웃/플로팅 바/서랍 등 UI 수정은 jji-ui 레포에서 → ne-frontend Blog와 함께 반영됨
*/
import { PostDetail } from '@jji/ui'
import type { LogPost } from '@/types'
import Footer from '@/components/layout/Footer'

interface Props {
  post: LogPost
  allPosts: LogPost[]
  children?: React.ReactNode
}

const toSummary = (p: LogPost) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  category: p.category,
  date: p.date,
  thumbnail: p.thumb,
  tags: p.tags,
  color: p.color,
  textColor: p.textColor,
})

export default function LogDetailClient({ post, allPosts, children }: Props) {
  return (
    <>
      <div className="log-detail">
      <PostDetail
        post={toSummary(post)}
        posts={allPosts.map(toSummary)}
        basePath="/log"
        hero="cover"                        // jji·career·ne·mo 아티클과 같은 구성: 색 배경(color, 없으면 기본색) + 제목
        showDate={false}
        labels={{ toc: '목차' }}
        backLink={{ href: '/log', label: '← 목록으로' }}
      >
        {children}
      </PostDetail>
      </div>
      <Footer />
    </>
  )
}
