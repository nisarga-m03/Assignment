import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Icon from './Icon'
import { useStore } from './store'
import ChatBot from '../components/ChatBot'

export type Route =
  | 'home'
  | 'bookings'
  | 'availability'
  | 'messages'
  | 'analytics'
  | 'brands'
  | 'dm'
  | 'posts'
  | 'wallet'
  | 'learn'

export type User = { name: string; email: string; photo: string | null }

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

function Avatar({ user, size }: { user: User; size: number }) {
  return user.photo ? (
    <img src={user.photo} alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-brand font-medium text-white"
      style={{ width: size, height: size, fontSize: 10 }}
    >
      {initials(user.name)}
    </span>
  )
}

type NavItem = { label: string; icon: string; route?: Route; badge?: number }

const SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Home', icon: 'home', route: 'home' },
      { label: 'Bookings', icon: 'calendar', route: 'bookings' },
      { label: 'Messages', icon: 'message', route: 'messages' },
      { label: 'Analytics', icon: 'chart', route: 'analytics' },
    ],
  },
  {
    title: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: 'handshake', route: 'brands', badge: 3 },
      { label: 'DM Automation', icon: 'bolt', route: 'dm' },
      { label: 'Scheduling Posts', icon: 'doc', route: 'posts' },
    ],
  },
  {
    title: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: 'wallet', route: 'wallet' },
      { label: 'Learn & Earn', icon: 'book', route: 'learn' },
    ],
  },
]

function Sidebar({
  route,
  onNavigate,
  username,
  user,
  onSignOut,
}: {
  route: Route
  onNavigate: (r: Route) => void
  username: string
  user: User
  onSignOut: () => void
}) {
  const { pushToast } = useStore()
  const [menu, setMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!menu) return
    const close = (e: MouseEvent) => !menuRef.current?.contains(e.target as Node) && setMenu(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menu])
  const activeRoute: Route = route === 'availability' ? 'bookings' : route
  return (
    <aside className="sticky top-0 flex h-screen w-[260px] shrink-0 flex-col border-r border-[#e6e6ec] bg-[#f7f7fa] px-4 pb-4 pt-5">
      <div className="flex items-center gap-2.5 px-1">
        <div className="h-[22px] w-[22px] rounded-md bg-brand" />
        <span className="text-[15px] font-semibold text-ink">Creators.app</span>
      </div>

      <p className="mt-6 px-1 text-[10px] font-medium tracking-wider text-ink-soft">YOUR WEBSITE</p>
      <button className="mt-2 flex h-[50px] items-center gap-2.5 rounded-xl border border-[#e6e6ec] bg-white px-3 text-left">
        <Avatar user={user} size={28} />
        <span className="flex-1 truncate text-[12px] text-ink">creators.app/{username}</span>
        <Icon name="chevron" size={14} className="text-ink-soft" />
      </button>

      <nav className="mt-4 flex-1 overflow-auto">
        {SECTIONS.map((s) => (
          <div key={s.title} className="mb-4">
            <p className="mb-1.5 px-1 text-[10px] font-medium tracking-wider text-ink-soft">{s.title}</p>
            {s.items.map((it) => {
              const active = it.route === activeRoute
              return (
                <button
                  key={it.label}
                  onClick={() => (it.route ? onNavigate(it.route) : pushToast(`${it.label} isn't part of this demo`))}
                  className={`mb-0.5 flex h-10 w-full items-center gap-2.5 rounded-lg px-3 text-[13px] ${
                    active
                      ? 'border border-[#e6e6ec] bg-white font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                      : 'text-[#44444c] hover:bg-white/70'
                  }`}
                >
                  <Icon name={it.icon} size={15} />
                  <span className="flex-1 text-left">{it.label}</span>
                  {it.badge && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ef4444] px-1 text-[9px] font-semibold text-white">
                      {it.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="relative" ref={menuRef}>
        {menu && (
          <div className="absolute bottom-[62px] left-0 right-0 rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-black/5">
            <button
              onClick={onSignOut}
              className="flex h-9 w-full items-center gap-2 rounded-lg px-3 text-[12px] font-medium text-[#d92d3a] hover:bg-[#fdeaea]"
            >
              <Icon name="arrowLeft" size={13} /> Sign out
            </button>
          </div>
        )}
        <button
          onClick={() => setMenu((m) => !m)}
          aria-haspopup="menu"
          aria-expanded={menu}
          className="flex w-full items-center gap-2.5 rounded-xl border border-[#e6e6ec] bg-white p-2.5 text-left"
        >
          <Avatar user={user} size={32} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-medium text-ink">{user.name}</p>
            <p className="truncate text-[10px] text-ink-soft">{user.email}</p>
          </div>
          <div className="flex flex-col text-ink-soft">
            <Icon name="chevronUp" size={12} />
            <Icon name="chevronDown" size={12} />
          </div>
        </button>
      </div>
    </aside>
  )
}

function Toasts() {
  const { toasts, dismissToast } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-16 left-1/2 z-[60] flex -translate-x-1/2 flex-col items-center gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="anim-toast pointer-events-auto flex items-center gap-2 rounded-full bg-[#1f8a4c] py-2 pl-3 pr-4 text-[12px] font-medium text-white shadow-lg"
        >
          <Icon name="check" size={13} strokeWidth={2.2} />
          {t.text}
          {t.undo && (
            <button
              onClick={() => {
                t.undo?.()
                dismissToast(t.id)
              }}
              className="ml-1 font-semibold underline"
            >
              Undo
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

function Notification({ onOpenBookings }: { onOpenBookings: () => void }) {
  const { phase } = useStore()
  const [dismissed, setDismissed] = useState<string | null>(null)
  const [snoozed, setSnoozed] = useState(false)

  useEffect(() => {
    setDismissed(null)
    setSnoozed(false)
  }, [phase])

  if (phase === 'idle' || dismissed === phase || (phase === 'window' && snoozed)) return null
  const live = phase === 'live'

  return (
    <div className="anim-slide-down fixed right-6 top-5 z-[55] w-[300px] rounded-2xl bg-white p-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.16)] ring-1 ring-black/5">
      <button
        onClick={() => setDismissed(phase)}
        aria-label="Close notification"
        className="absolute right-3 top-3 text-ink-soft"
      >
        <Icon name="x" size={12} />
      </button>
      <div className="flex gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1f1f4] text-[11px] font-medium">
          K
        </span>
        <div className="pr-4">
          {live ? (
            <p className="flex items-center gap-1 text-[9px] font-semibold tracking-wider text-[#d92d3a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d92d3a]" /> LIVE NOW
            </p>
          ) : (
            <p className="text-[9px] font-semibold tracking-wider text-ink-soft">STARTS IN 10 MIN</p>
          )}
          <p className="mt-0.5 text-[12px] font-semibold leading-4 text-ink">
            {live ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}
          </p>
          <p className="mt-0.5 text-[10px] text-ink-soft">Kabir Singh · Video · 30 min</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {live ? (
          <>
            <button
              onClick={() => setDismissed(phase)}
              className="h-8 rounded-lg border border-line text-[11px] font-medium"
            >
              Dismiss
            </button>
            <button
              onClick={() => {
                setDismissed(phase)
                onOpenBookings()
              }}
              className="h-8 rounded-lg bg-[#e04a4a] text-[11px] font-medium text-white"
            >
              Join now
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setSnoozed(true)}
              className="h-8 rounded-lg border border-line text-[11px] font-medium"
            >
              Remind me in 5 min
            </button>
            <button
              onClick={() => {
                setDismissed(phase)
                onOpenBookings()
              }}
              className="h-8 rounded-lg bg-brand text-[11px] font-medium text-white"
            >
              Open lobby
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function DemoControls() {
  const { phase, setPhase } = useStore()
  const opts: { id: typeof phase; label: string }[] = [
    { id: 'idle', label: 'Normal' },
    { id: 'window', label: '10 min before call' },
    { id: 'live', label: 'Call started' },
  ]
  return (
    <div className="fixed bottom-3 left-1/2 z-[70] -translate-x-1/2 flex items-center gap-1 rounded-full bg-white/90 p-1 text-[10px] shadow-md ring-1 ring-black/10 backdrop-blur">
      <span className="px-2 text-ink-soft">Demo</span>
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => setPhase(o.id)}
          className={`rounded-full px-2.5 py-1 ${phase === o.id ? 'bg-brand text-white' : 'text-ink hover:bg-zinc-100'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function Shell({
  route,
  onNavigate,
  username,
  user,
  onSignOut,
  children,
}: {
  route: Route
  onNavigate: (r: Route) => void
  username: string
  user: User
  onSignOut: () => void
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar route={route} onNavigate={onNavigate} username={username} user={user} onSignOut={onSignOut} />
      <main className="min-w-0 flex-1">{children}</main>
      <Toasts />
      <Notification onOpenBookings={() => onNavigate('bookings')} />
      <DemoControls />
      <ChatBot raised={route === 'availability'} />
    </div>
  )
}
