'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Hook for an error-reporting service (Sentry etc.) later.
    console.error(error)
  }, [error])

  return (
    <section className="py-24 text-center">
      <div className="mx-auto max-w-md px-5">
        <p className="font-hand text-4xl text-chilli">oops…</p>
        <h1 className="mt-2 text-3xl">কিছু একটা গোলমাল হয়েছে · Something went wrong</h1>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-full border-2 border-ink bg-sun px-6 py-2.5 font-semibold shadow-pop transition-all hover:-translate-y-0.5 hover:shadow-pop-lg"
        >
          আবার চেষ্টা করো · Try again
        </button>
      </div>
    </section>
  )
}
