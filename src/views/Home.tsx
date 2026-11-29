import { Marquee } from '@/components/ui'
import { AddaStories, BoloJhilam, CommunityHighlights, Hero, LatestVideos, NewsletterSignup, UpcomingEvents } from '@/components/home'
import { marquee } from '@/data/content'

/** Homepage composition. Each section lives in src/components/home and owns its own data and state. */
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <LatestVideos />
      <AddaStories />
      <BoloJhilam />
      <CommunityHighlights />
      <UpcomingEvents />
      <NewsletterSignup />
    </>
  )
}
