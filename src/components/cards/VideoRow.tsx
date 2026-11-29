'use client'

import { Bi, DateText } from '@/lib/lang'
import { Cover } from './Cover'
import type { Video } from '@/types'

interface VideoRowProps {
  video: Video
  onPlay: (video: Video) => void
}

/** Compact horizontal video entry for lists next to a featured VideoCard. */
export function VideoRow({ video, onPlay }: VideoRowProps) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      aria-label={`Play: ${video.title.en}`}
      className="group flex w-full items-center gap-4 rounded-2xl border-2 border-transparent p-2.5 text-left transition-all duration-200 hover:border-ink hover:bg-paper hover:shadow-pop-sm"
    >
      <Cover i={video.cover} className="aspect-video w-32 shrink-0 rounded-xl border-2 border-ink sm:w-40">
        <span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-paper transition-transform duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
        </span>
        <span className="absolute bottom-1.5 right-1.5 rounded bg-ink px-1.5 py-0.5 text-[0.65rem] font-bold text-cream">{video.dur}</span>
      </Cover>
      <div className="min-w-0">
        <h3 className="text-base leading-snug transition-colors group-hover:text-chilli sm:text-lg">
          <Bi bn={video.title.bn} en={video.title.en} enSize="0.68em" />
        </h3>
        <p className="mt-1.5 text-xs font-semibold text-ink-soft/80">
          {video.views} <Bi bn="দেখা" en="views" v="inline" /> • <DateText iso={video.date} />
        </p>
      </div>
    </button>
  )
}
