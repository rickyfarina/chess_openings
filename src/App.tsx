import { useEffect, useState, useSyncExternalStore } from 'react'
import { allLines, findLine, findOpening, groupsOf } from './data'
import { getProgress } from './lib/progress'
import { isDue } from './lib/schedule'
import { DrillSession } from './screens/DrillSession'
import { Home } from './screens/Home'
import { Learn } from './screens/Learn'
import { OpeningPage } from './screens/OpeningPage'

/** Addresses look like #/drill/italian-pianissimo, which works on any static host. */
function useRoute(): string {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener('hashchange', notify)
      return () => window.removeEventListener('hashchange', notify)
    },
    () => window.location.hash.replace(/^#\/?/, ''),
  )
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function App() {
  const route = useRoute()
  useEffect(() => {
    // Braces matter: newer browsers return a promise here, which React would try to call.
    window.scrollTo(0, 0)
  }, [route])
  return <Screen key={route} route={route} />
}

function Screen({ route }: { route: string }) {
  const [page, id = '', part] = route.split('/')
  const opening = findOpening(id)
  const line = findLine(id)

  // Fixed when the screen opens, so finishing a line doesn't reshuffle the session.
  const [queue] = useState(() => {
    if (page === 'review') {
      const progress = getProgress()
      return shuffle(allLines.filter((l) => isDue(progress[l.id], Date.now())))
    }
    if (page === 'mixed' && opening) {
      const group = part && groupsOf(opening)[Number(part)]
      return shuffle(group ? opening.lines.filter((l) => l.group === group) : opening.lines)
    }
    return line ? [line] : []
  })

  if (page === 'opening' && opening) return <OpeningPage opening={opening} />
  if (page === 'learn' && line) return <Learn line={line} />
  if (page === 'drill' && line) {
    return <DrillSession queue={queue} back={`#/opening/${line.openingId}`} />
  }
  if (page === 'mixed' && opening && queue.length) {
    return <DrillSession queue={queue} back={`#/opening/${opening.id}`} hideNames />
  }
  if (page === 'review' && queue.length) return <DrillSession queue={queue} back="#/" />
  return <Home />
}
