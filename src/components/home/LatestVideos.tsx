'use client'

import { useState } from 'react'
import type { Video } from '@/types'
import { Bi } from '@/lib/lang'
import { Container, Reveal, SectionHead } from '@/components/ui'
import { VideoCard, VideoModal, VideoRow } from '@/components/cards'
import { videos } from '@/data/content'

export function LatestVideos() {
  const [playing, setPlaying] = useState<Video | null>(null)
  const [main, ...rest] = videos
  return (
    <section id="latest-videos" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <SectionHead eyebrow="fresh from the studio" title={{ bn: 'নতুন ভিডিও', en: 'Latest Videos' }} href="/watch" cta={{ bn: 'সব ভিডিও', en: 'All videos' }} />
        <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <Reveal>
            <VideoCard video={main} onPlay={setPlaying} />
            <p className="mt-5 max-w-xl text-ink-soft">
              <Bi bn={main.desc.bn} en={main.desc.en} v="para" />
            </p>
          </Reveal>
          <div className="flex flex-col gap-1">
            <Reveal variant="fade" delay={100}>
              <p className="mb-2 px-2.5 font-hand text-2xl text-chilli">
                <Bi bn="এরপর দেখো" en="Up next" v="inline" />
              </p>
            </Reveal>
            {rest.slice(0, 4).map((v, i) => (
              <Reveal key={v.id} variant="left" delay={120 + 90 * i}>
                <VideoRow video={v} onPlay={setPlaying} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
      <VideoModal video={playing} onClose={() => setPlaying(null)} />
    </section>
  )
}
