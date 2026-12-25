import { useCallback, useState } from 'react'

const KEY = 'smoke-lab:learned'

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

/** Remembers which smokes the user marked as learned (saved in the browser only). */
export function useLearned() {
  const [ids, setIds] = useState<string[]>(read)
  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* storage unavailable: keep in memory only */
      }
      return next
    })
  }, [])
  return { learned: ids, toggle }
}
