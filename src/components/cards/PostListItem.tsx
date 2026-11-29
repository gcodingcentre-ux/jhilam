import Link from 'next/link'
import { Bi, DateText } from '@/lib/lang'
import { ReadTime } from './ReadTime'
import { postCats } from '@/data/content'
import type { Post } from '@/types'

interface PostListItemProps {
  post: Post
}

/** Text-led story entry with a heavy top rule — the quiet counterpart to the boxed PostCard. */
export function PostListItem({ post }: PostListItemProps) {
  const cat = postCats.find((c) => c.id === post.cat)
  return (
    <Link href={`/adda/${post.slug}`} className="group flex h-full flex-col border-t-[3px] border-ink pt-5 transition-colors hover:border-chilli">
      {cat && (
        <span className="mb-3 self-start rounded-full bg-sun px-3 py-0.5 text-xs font-bold">
          <Bi bn={cat.bn} en={cat.en} v="inline" />
        </span>
      )}
      <h3 className="text-2xl leading-snug sm:text-[1.7rem]">
        <span className="link-underline">
          <Bi bn={post.title.bn} en={post.title.en} enSize="0.55em" />
        </span>
      </h3>
      <p className="mt-3 text-[0.95rem] text-ink-soft">
        <Bi bn={post.excerpt.bn} en={post.excerpt.en} v="para" />
      </p>
      <div className="mt-auto flex items-center gap-3 pt-5 text-xs font-semibold text-ink-soft/80">
        <DateText iso={post.date} />
        <span aria-hidden="true">•</span>
        <ReadTime n={post.read} />
        <span className="ml-auto text-base transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
      </div>
    </Link>
  )
}
