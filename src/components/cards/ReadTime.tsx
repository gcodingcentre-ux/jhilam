'use client'

import { toBn, useLang } from '@/lib/lang'

interface ReadTimeProps {
  n: number
}

export function ReadTime({ n }: ReadTimeProps) {
  const { mode } = useLang()
  if (mode === 'en') return <>{n} min read</>
  if (mode === 'bn') return <>{toBn(n)} মিনিটের পাঠ</>
  return <>{toBn(n)} মিনিটের পাঠ · {n} min</>
}
