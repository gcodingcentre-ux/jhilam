'use client'

import { Bi, DateText } from '@/lib/lang'
import { Cover } from './Cover'
import type { Video } from '@/types'

interface VideoCardProps {
  video: Video
  onPlay: (video: Video) => void
  className?: string
}

export function VideoCard({ video, onPlay, className = '' }: VideoCardProps) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className={`group block w-full text-left ${className}`}
      aria-label={`Play: ${video.title.en}`}
    >
      <div className="overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-pop-lg">
        <Cover i={video.cover} className="aspect-video border-b-2 border-ink">
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-paper shadow-pop transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 text-ink" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
          </span>
          <span className="absolute bottom-3 left-3 rounded-md bg-ink px-2 py-0.5 text-xs font-bold text-cream">{video.dur}</span>
        </Cover>
        <div className="p-4 sm:p-5">
          <h3 className="text-lg leading-snug transition-colors group-hover:text-chilli sm:text-xl">
            <Bi bn={video.title.bn} en={video.title.en} enSize="0.62em" />
          </h3>
          <p className="mt-2 text-xs font-semibold text-ink-soft/80">
            {video.views} <Bi bn="দেখা" en="views" v="inline" /> • <DateText iso={video.date} />
          </p>
        </div>
      </div>
    </button>
  )
}
