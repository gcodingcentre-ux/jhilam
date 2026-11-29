'use client'

import { Bi } from '@/lib/lang'
import { Button, Container, Hand } from '@/components/ui'
import { Cup, Squiggle } from '@/components/doodles'

export default function NotFound() {
  return (
    <section className="py-20 sm:py-32">
      <Container className="text-center">
        <Cup className="mx-auto h-24 w-24 animate-wiggle" />
        <p className="mt-4 font-display text-8xl font-black text-sun [-webkit-text-stroke:3px_#151412] sm:text-9xl">404</p>
        <Squiggle className="mx-auto h-5 w-32 text-chilli" />
        <h1 className="mt-6 text-3xl sm:text-5xl"><Bi bn="পথ হারিয়ে ফেললে?" en="Lost your way?" enSize="0.45em" /></h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft"><Bi bn="এই পাতাটা খুঁজে পাওয়া গেল না। চলো, এক কাপ চা নিয়ে বাড়ি ফিরি।" en="We couldn’t find this page. Come on, let’s take a cup of chai and head back home." v="para" /></p>
        <Hand className="mt-4 block text-chilli">ভুল রাস্তাতেও কখনও কখনও সেরা গল্প মেলে</Hand>
        <Button href="/" size="lg" className="mt-8"><Bi bn="হোমে ফিরি" en="Back home" v="inline" /></Button>
      </Container>
    </section>
  )
}
