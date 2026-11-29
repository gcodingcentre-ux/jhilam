import { Container, Reveal, SectionHead } from '@/components/ui'
import { PostCard, PostListItem } from '@/components/cards'
import { posts } from '@/data/content'

export function AddaStories() {
  const [feature, ...rest] = posts
  return (
    <section className="border-y-2 border-ink bg-cream-deep py-16 sm:py-24">
      <Container>
        <SectionHead eyebrow="pull up a chair" title={{ bn: 'অড্ডা থেকে', en: 'Fresh from Adda' }} href="/adda" cta={{ bn: 'সব লেখা', en: 'All stories' }} />
        <Reveal>
          <PostCard post={feature} featured />
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {rest.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={100 * i}>
              <PostListItem post={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
