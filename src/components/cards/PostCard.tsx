import Link from 'next/link'
import { Bi, DateText } from '@/lib/lang'
import { Cover } from './Cover'
import { ReadTime } from './ReadTime'
import { postCats } from '@/data/content'
import type { Post } from '@/types'

interface PostCardProps {
  post: Post
  featured?: boolean
}

function catLabel(id: string) {
  const c = postCats.find((x) => x.id === id)
  return c ? <Bi bn={c.bn} en={c.en} v="inline" /> : null
}

export function PostCard({ post, featured = false }: PostCardProps) {
  return (
    <Link
      href={`/adda/${post.slug}`}
      className={`group flex h-full overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all duration-300 hover:-translate-y-1 hover:shadow-pop-lg ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <Cover i={post.cover} className={`${featured ? 'aspect-[16/10] md:aspect-auto md:w-1/2' : 'aspect-[16/10]'} border-b-2 border-ink md:border-b-0 ${featured ? 'md:border-r-2' : ''}`}>
        <span className="absolute left-4 top-4 rounded-full border-2 border-ink bg-paper px-3 py-0.5 text-xs font-bold text-ink">
          {catLabel(post.cat)}
        </span>
      </Cover>
      <div className={`flex flex-1 flex-col p-5 sm:p-7 ${featured ? 'md:w-1/2 md:justify-center' : ''}`}>
        <h3 className={`${featured ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'} transition-colors group-hover:text-chilli`}>
          <Bi bn={post.title.bn} en={post.title.en} enSize="0.55em" />
        </h3>
        <p className="mt-3 text-[0.95rem] text-ink-soft">
          <Bi bn={post.excerpt.bn} en={post.excerpt.en} v="para" />
        </p>
        <div className="mt-auto flex items-center gap-3 pt-5 text-xs font-semibold text-ink-soft/80">
          <DateText iso={post.date} />
          <span aria-hidden="true">•</span>
          <span><ReadTime n={post.read} /></span>
        </div>
      </div>
    </Link>
  )
}
