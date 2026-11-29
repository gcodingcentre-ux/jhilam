import { Bi } from '@/lib/lang'
import { Arrow, Heart, Spark, Sun } from '@/components/doodles'
import { Button, Container, Hand, Reveal, Sticker } from '@/components/ui'
import { Cover } from '@/components/cards'
import Portrait from '@/components/Portrait'
import { videos } from '@/data/content'
import { LanguageSwitcher } from './LanguageSwitcher'
import { SocialStrip } from './SocialLinks'

/** Floating "latest video" card pinned to the portrait. Links to the videos section instead of opening a modal. */
function LatestVideoTag() {
  const v = videos[0]
  return (
    <a
      href="#latest-videos"
      className="group absolute -left-3 bottom-10 z-10 flex w-[15.5rem] items-center gap-3 rounded-2xl border-2 border-ink bg-paper p-2.5 shadow-pop transition-all duration-300 hover:-translate-y-1 hover:shadow-pop-lg sm:-left-14 sm:w-72"
    >
      <Cover i={v.cover} className="aspect-square w-16 shrink-0 rounded-xl border-2 border-ink">
        <span className="absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-ink transition-transform duration-300 group-hover:scale-125" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
        </span>
      </Cover>
      <span className="min-w-0">
        <span className="block font-hand text-lg leading-none text-chilli">এইমাত্র এল · just in</span>
        <span className="mt-1 block text-sm font-bold leading-snug">
          <Bi bn={v.title.bn} en={v.title.en} enSize="0.8em" bnClass="block line-clamp-2" enClass="block line-clamp-1" />
        </span>
      </span>
    </a>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Sun className="pointer-events-none absolute -left-8 top-24 hidden h-28 w-28 animate-spin-slow text-sun md:block" />
      <Container className="relative grid gap-14 pb-14 pt-8 sm:pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10 lg:pb-20">
        <div className="relative z-10">
          <Reveal variant="fade">
            <LanguageSwitcher className="mb-8" />
          </Reveal>
          <Reveal delay={80}>
            <Hand className="mb-4 flex items-center gap-2 text-chilli">
              নমস্কার, আমি ঝিলম <Arrow className="h-8 w-14 rotate-6 text-chilli" />
            </Hand>
          </Reveal>
          <Reveal delay={160}>
            <h1 className="text-[2.75rem] leading-[1.2] sm:text-7xl lg:text-[5.4rem] lg:leading-[1.15]">
              <Bi
                bn={<>চা ঠান্ডা হওয়ার আগে<br />একটা গল্প শুনে যাও।</>}
                en="Hear a story before your chai goes cold."
                bnClass="font-bn font-extrabold"
                enClass="font-display italic"
                enSize="0.3em"
              />
            </h1>
          </Reveal>
          <Reveal delay={260}>
            <p className="mt-7 max-w-xl text-base text-ink-soft sm:text-lg">
              <Bi
                bn="কলকাতার পথে-ঘাটে, রান্নাঘরে আর বইয়ের তাকে ঘুরে বেড়ানো এক গল্পবলিয়ের ঠিকানায় তোমাকে স্বাগত।"
                en="Welcome to the home of a Kolkata storyteller who wanders streets, kitchens and bookshelves — and brings the stories back to you."
                v="para"
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href="#latest-videos" size="lg"><Bi bn="নতুন ভিডিও দেখো" en="Watch the latest" v="inline" /></Button>
              <Button href="/community" size="lg" variant="paper"><Bi bn="আড্ডায় এসো" en="Join the adda" v="inline" /></Button>
            </div>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={200} className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
            <div className="absolute -inset-3 rotate-3 rounded-t-[12rem] rounded-b-3xl border-2 border-ink bg-sun-soft" />
            <div className="relative overflow-hidden rounded-t-[12rem] rounded-b-3xl border-2 border-ink bg-paper shadow-pop-lg">
              {/* To use a real photo: <Portrait src="/jhilam.jpg" className="block w-full" /> */}
              <Portrait className="block w-full" />
            </div>
            <LatestVideoTag />
            <Sticker className="absolute -right-3 top-28 animate-float" rotate={7} color="bg-paper">চা-প্রেমী ☕</Sticker>
            <Spark className="absolute -right-2 -top-5 h-12 w-12 animate-spin-slow text-chilli" />
            <Heart className="absolute -left-4 top-12 h-9 w-9 animate-wiggle text-chilli" />
            <p className="absolute -bottom-10 right-2 font-hand text-xl text-ink-soft sm:text-2xl">ছবিটা আপাতত আঁকা — পরে আসল!</p>
          </div>
        </Reveal>
      </Container>
      <SocialStrip />
    </section>
  )
}
