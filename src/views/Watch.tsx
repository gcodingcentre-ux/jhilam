'use client'

import type { Video } from '@/types'
import { useMemo, useState } from 'react'
import { Bi } from '@/lib/lang'
import { Button, Container, EmptyState, FilterBar, PageHero, Reveal, SectionHead } from '@/components/ui'
import { Cover, VideoCard, VideoModal } from '@/components/cards'
import { Cup } from '@/components/doodles'
import { playlists, videoCats, videos } from '@/data/content'

export default function Watch() {
  const [cat, setCat] = useState('all')
  const [playing, setPlaying] = useState<Video | null>(null)
  const list = useMemo(() => videos.filter((v) => cat === 'all' || v.cat === cat), [cat])

  return (
    <>
      <PageHero
        eyebrow="lights, camera, chai!"
        title={{ bn: 'দেখো', en: 'Watch — videos & shows' }}
        sub={{ bn: 'কলকাতার পথে হাঁটা থেকে রান্নাঘরের গল্প — সব ভিডিও এক জায়গায়।', en: 'From walking Kolkata’s streets to kitchen stories — every video in one place.' }}
        tint="bg-sage"
      >
        <FilterBar options={videoCats} value={cat} onChange={setCat} />
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          {list.length === 0 ? (
            <EmptyState title={{ bn: 'এই বিভাগে এখনও ভিডিও নেই', en: 'No videos here yet' }} />
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((v, i) => (
                <Reveal key={v.id} delay={60 * (i % 3)}>
                  <VideoCard video={v} onPlay={setPlaying} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="border-y-2 border-ink bg-cream-deep py-14 sm:py-20">
        <Container>
          <SectionHead eyebrow="binge-worthy" title={{ bn: 'প্লেলিস্ট', en: 'Playlists' }} />
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {playlists.map((p, i) => (
              <Reveal key={p.id} delay={70 * i}>
                <a href="#" className="group block overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all hover:-translate-y-1 hover:shadow-pop-lg">
                  <Cover i={p.cover} className="aspect-[4/3] border-b-2 border-ink">
                    <span className="absolute bottom-3 right-3 rounded-full border-2 border-ink bg-paper px-3 py-0.5 text-xs font-bold">{p.n} <Bi bn="ভিডিও" en="videos" v="inline" /></span>
                  </Cover>
                  <h3 className="p-4 text-lg group-hover:text-chilli"><Bi bn={p.bn} en={p.en} enSize="0.68em" /></h3>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-[2rem] border-2 border-ink bg-sun p-8 text-center shadow-pop-lg sm:p-12">
              <Cup className="mx-auto h-12 w-12 animate-wiggle" />
              <h2 className="mt-3 text-3xl sm:text-5xl"><Bi bn="চ্যানেলে সাবস্ক্রাইব করো" en="Subscribe on YouTube" enSize="0.42em" /></h2>
              <p className="mx-auto mt-3 max-w-md"><Bi bn="প্রতি সপ্তাহে নতুন ভিডিও। কোনো আড্ডা মিস করো না!" en="A new video every week. Never miss an adda!" v="para" /></p>
              <Button href="#" variant="ink" size="lg" className="mt-6"><Bi bn="সাবস্ক্রাইব" en="Subscribe" v="inline" /></Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <VideoModal video={playing} onClose={() => setPlaying(null)} />
    </>
  )
}
