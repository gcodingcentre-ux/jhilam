'use client'

import { useEffect } from 'react'
import { Bi } from '@/lib/lang'
import { Button } from '@/components/ui'
import type { Video } from '@/types'

interface VideoModalProps {
  video: Video | null
  onClose: () => void
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [video, onClose])
  if (!video) return null
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={video.title.en}>
      <button type="button" className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="animate-pop-in relative w-full max-w-3xl rounded-3xl border-2 border-ink bg-cream p-3 shadow-pop-lg sm:p-4">
        <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl border-2 border-ink bg-ink text-center text-cream">
          <div className="p-6">
            <svg viewBox="0 0 24 24" className="mx-auto h-14 w-14 text-sun" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
            <p className="mt-3 font-hand text-2xl text-sun-soft">Sample player — embed the YouTube video here</p>
          </div>
        </div>
        <div className="flex items-start justify-between gap-4 p-3 sm:p-4">
          <div>
            <h3 className="text-xl sm:text-2xl"><Bi bn={video.title.bn} en={video.title.en} enSize="0.6em" /></h3>
            <p className="mt-2 text-sm text-ink-soft"><Bi bn={video.desc.bn} en={video.desc.en} v="para" /></p>
          </div>
          <Button size="sm" variant="ink" onClick={onClose}>
            <Bi bn="বন্ধ" en="Close" v="inline" />
          </Button>
        </div>
      </div>
    </div>
  )
}
