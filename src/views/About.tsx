'use client'

import Link from 'next/link'
import { Bi } from '@/lib/lang'
import { Button, Container, Hand, PageHero, Reveal, SectionHead, Sticker } from '@/components/ui'
import { Cup, Heart, Spark, Squiggle } from '@/components/doodles'
import Portrait from '@/components/Portrait'
import { Cover } from '@/components/cards'
import { facts, timeline, whatIDo } from '@/data/content'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="hello, nice to meet you"
        title={{ bn: 'আমি ঝিলম', en: 'I’m Jhilam' }}
        sub={{ bn: 'কলকাতার এক গল্পবলিয়ে, যে বিশ্বাস করে — একটা ভালো গল্প আর এক কাপ চা দিয়ে পৃথিবীর অনেক কিছু সহজ হয়ে যায়।', en: 'A storyteller from Kolkata who believes a good story and a cup of tea can make most things in the world feel easier.' }}
      />

      <section className="overflow-x-clip py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28">
            <div className="absolute -inset-3 -rotate-3 rounded-3xl border-2 border-ink bg-sage" />
            <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop-lg">
              <Portrait className="block w-full" />
            </div>
            <Sticker className="absolute -right-4 -top-4 animate-float" rotate={8}>since 2016</Sticker>
            <Heart className="absolute -bottom-5 -left-4 h-10 w-10 animate-wiggle text-chilli" />
          </Reveal>

          <div className="space-y-6 text-lg leading-relaxed">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl"><Bi bn="আমার গল্প" en="My story" enSize="0.5em" /></h2>
              <Squiggle className="mt-2 h-4 w-28 text-sun" />
            </Reveal>
            <Reveal><p><Bi bn="একটা ছোট শহর থেকে কলকাতায় এসেছিলাম পড়াশোনা করতে — সঙ্গে একটা ব্যাগ, আর অনেকটা ভয়। প্রথম প্রথম শহরটা আমার কাছে ছিল ভিড়, শব্দ আর অচেনা মুখের এক সমুদ্র।" en="I came to Kolkata from a small town to study — with one bag and plenty of fear. At first the city felt like an ocean of crowds, noise and unfamiliar faces." v="para" /></p></Reveal>
            <Reveal><p><Bi bn="তারপর একদিন কলেজ স্ট্রিটের এক চায়ের দোকানে বসে বুঝলাম, এই শহর আসলে গল্পে ভরা। আমি সেই গল্পগুলো লিখতে শুরু করলাম, তারপর ভিডিওতে বলতে শুরু করলাম।" en="Then one day, sitting at a tea stall on College Street, I realised the city is actually full of stories. I began writing them down, and later telling them on video." v="para" /></p></Reveal>
            <Reveal><p><Bi bn="আজ আমার সঙ্গে হাজার হাজার আড্ডাবাজ। আমি এখনও সেই একই কাজ করি — শুনি, দেখি, আর গল্প বলি। শুধু ভয়টা এখন পাশের সিটে বসে থাকে।" en="Today thousands of adda-baaz are with me. I still do the same thing — listen, observe and tell stories. Only now the fear sits quietly in the passenger seat." v="para" /></p></Reveal>

            <Reveal>
              <div className="mt-4 rounded-3xl border-2 border-ink bg-paper p-6 shadow-pop">
                <Hand className="text-chilli">কিছু টুকিটাকি · quick facts</Hand>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {facts.map((f) => (
                    <li key={f.en} className="flex gap-3 text-base">
                      <Spark className="mt-1.5 h-4 w-4 shrink-0 text-sun" />
                      <span><Bi bn={f.bn} en={f.en} v="para" /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y-2 border-ink bg-cream-deep py-16 sm:py-24">
        <Container>
          <SectionHead eyebrow="the long and winding road" title={{ bn: 'পথচলার ইতিহাস', en: 'The Journey So Far' }} />
          <ol className="relative mx-auto max-w-3xl border-l-2 border-dashed border-ink pl-8 sm:pl-12">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={60 * i} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[2.85rem] top-1 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-sun font-display text-xs font-black sm:-left-[3.6rem]">
                  <Spark className="h-4 w-4" />
                </span>
                <p className="font-display text-3xl font-black text-chilli">{t.year}</p>
                <h3 className="text-xl"><Bi bn={t.title.bn} en={t.title.en} enSize="0.7em" /></h3>
                <p className="mt-1 text-ink-soft"><Bi bn={t.body.bn} en={t.body.en} v="para" /></p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHead eyebrow="where to find me" title={{ bn: 'আমি যা যা করি', en: 'What I Make' }} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whatIDo.map((w, i) => (
              <Reveal key={w.id} delay={80 * i}>
                <Link href={w.to} className="group block h-full overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all hover:-translate-y-1 hover:shadow-pop-lg">
                  <Cover i={w.cover} className="aspect-[4/3] border-b-2 border-ink" />
                  <div className="p-5">
                    <h3 className="text-xl group-hover:text-chilli"><Bi bn={w.bn} en={w.en} enSize="0.65em" /></h3>
                    <p className="mt-2 text-sm text-ink-soft"><Bi bn={w.body.bn} en={w.body.en} v="para" /></p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <Reveal>
            <blockquote className="relative mx-auto max-w-4xl rounded-[2rem] border-2 border-ink bg-sun p-8 text-center shadow-pop-lg sm:p-14">
              <Cup className="mx-auto h-12 w-12 animate-wiggle" />
              <p className="mt-4 font-bn text-3xl font-bold leading-snug sm:text-5xl">“গল্প মানেই আড্ডা, আর আড্ডা মানেই আপন হওয়া।”</p>
              <p className="mt-3 text-lg font-semibold">“A story is an adda, and an adda is how strangers become family.”</p>
              <p className="mt-5 font-hand text-2xl">— Jhilam</p>
            </blockquote>
            <div className="mt-10 text-center">
              <Button href="/contact" size="lg" variant="ink"><Bi bn="চলো, কথা বলি" en="Let’s talk" v="inline" /></Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
