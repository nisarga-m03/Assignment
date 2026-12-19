import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type Mode = 'Video' | 'Voice'

export type Request = {
  id: string
  name: string
  handle: string
  tag: string
  mode: Mode
  mins: number
  price: number
  when: string
  respondIn: string
  conflict?: string
  message: string
  longMessage?: string
  since: string
}

export type Upcoming = {
  id: string
  name: string
  dow: string
  day: number
  time: string
  mode: Mode
  mins: number
  price: number
}

export type CallPhase = 'idle' | 'window' | 'live'

export type Toast = { id: number; text: string; undo?: () => void }

const INITIAL_REQUESTS: Request[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    tag: 'First-time booking',
    mode: 'Video',
    mins: 30,
    price: 1500,
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    respondIn: 'Respond in 22h',
    conflict: '1 other request for this time · the first one you accept gets the slot',
    message: '“Excited to chat about my wellness routine — first time booking!”',
    longMessage:
      '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
    since: 'Fan since Aug 2026',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    tag: 'Booked 2 calls before',
    mode: 'Voice',
    mins: 15,
    price: 800,
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    respondIn: 'Respond in 40h',
    message: '“Quick fitness Q&A, following up on your last reel.”',
    since: 'Fan since Jun 2026',
  },
]

const INITIAL_UPCOMING: Upcoming[] = [
  { id: 'kabir', name: 'Kabir Singh', dow: 'TODAY', day: 5, time: '4:00 – 4:30 PM', mode: 'Video', mins: 30, price: 1500 },
  { id: 'ananya', name: 'Ananya Rao', dow: 'WED', day: 7, time: '6:00 – 6:15 PM', mode: 'Voice', mins: 15, price: 800 },
  { id: 'meera', name: 'Meera Iyer', dow: 'SAT', day: 10, time: '12:00 – 12:30 PM', mode: 'Video', mins: 30, price: 1500 },
]

type Store = {
  requests: Request[]
  upcoming: Upcoming[]
  phase: CallPhase
  setPhase: (p: CallPhase) => void
  toasts: Toast[]
  pushToast: (text: string, undo?: () => void) => void
  dismissToast: (id: number) => void
  accept: (id: string) => void
  decline: (id: string) => void
  restore: (r: Request) => void
  cancelAll: () => void
  aiOn: boolean
  toggleAi: () => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS)
  const [upcoming, setUpcoming] = useState(INITIAL_UPCOMING)
  const [phase, setPhase] = useState<CallPhase>('idle')
  const [toasts, setToasts] = useState<Toast[]>([])
  const [aiOn, setAiOn] = useState(false)
  const nextId = useRef(1)

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const pushToast = useCallback(
    (text: string, undo?: () => void) => {
      const id = nextId.current++
      setToasts((t) => [...t, { id, text, undo }])
      setTimeout(() => dismissToast(id), 6000)
    },
    [dismissToast],
  )

  const value = useMemo<Store>(
    () => ({
      requests,
      upcoming,
      phase,
      setPhase,
      toasts,
      pushToast,
      dismissToast,
      accept: (id) => {
        const r = requests.find((x) => x.id === id)
        if (!r) return
        setRequests((rs) => rs.filter((x) => x.id !== id))
        setUpcoming((u) => [
          ...u,
          {
            id: r.id,
            name: r.name,
            dow: r.when.split(',')[0].toUpperCase(),
            day: Number(r.when.match(/Oct (\d+)/)?.[1] ?? 8),
            time: r.when.split('· ')[1],
            mode: r.mode,
            mins: r.mins,
            price: r.price,
          },
        ])
        pushToast(`Call accepted · ${r.name.split(' ')[0]} has been notified`)
      },
      decline: (id) => setRequests((rs) => rs.filter((x) => x.id !== id)),
      restore: (r) => setRequests((rs) => (rs.some((x) => x.id === r.id) ? rs : [r, ...rs])),
      aiOn,
      toggleAi: () => {
        setAiOn((v) => !v)
        pushToast(aiOn ? 'AI agent turned off · brand calls come to you' : 'AI agent turned on · it will take brand calls for you')
      },
      cancelAll: () => {
        setUpcoming([])
        pushToast('All upcoming calls cancelled · guests were refunded')
      },
    }),
    [requests, upcoming, phase, toasts, aiOn, pushToast, dismissToast],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside provider')
  return s
}

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
