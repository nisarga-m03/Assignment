import { useEffect, useRef, useState } from 'react'
import Icon from '../Icon'
import { Toggle } from '../../components/ui'
import { rupees, useStore } from '../store'
import type { Request, Upcoming } from '../store'

function Avatar({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[#eceaf2] font-medium text-ink"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {name[0]}
    </span>
  )
}

function ModeIcon({ mode }: { mode: 'Video' | 'Voice' }) {
  return <Icon name={mode === 'Video' ? 'video' : 'phone'} size={12} />
}

function Stat({ label }: { label: string }) {
  return (
    <div className="hover-lift rounded-2xl border border-line p-3">
      <div className="rounded-xl bg-[#f3f3f5] px-3 py-2.5">
        <p className="flex items-center gap-1.5 text-[11px] text-ink-soft">
          <Icon name="broadcast" size={12} className="text-[#8a5cf6]" /> {label}
        </p>
        <p className="mt-1 text-[16px] font-semibold text-ink">1,000</p>
      </div>
      <p className="mt-3 flex items-center gap-1 text-[11px] text-ink-soft">
        <Icon name="trend" size={12} className="text-[#22a55a]" />
        <span className="font-medium text-[#22a55a]">+12</span> from last week
      </p>
    </div>
  )
}

function RequestCard({
  r,
  onDetails,
  onDecline,
  onAccept,
}: {
  r: Request
  onDetails: () => void
  onDecline: () => void
  onAccept: () => void
}) {
  return (
    <div className="hover-lift rounded-2xl border border-line bg-white p-4">
      <div className="flex items-start justify-between">
        <div className="flex gap-2.5">
          <Avatar name={r.name} size={22} />
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              {r.name}
              <span className="flex items-center gap-1 text-[10px] font-normal text-ink-soft">
                <ModeIcon mode={r.mode} /> {r.mode} · {r.mins} min
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-ink-soft">
              {r.handle} · {r.tag}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[15px] font-semibold text-ink">{rupees(r.price)}</p>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#fdeedd] px-2 py-0.5 text-[10px] text-[#b45f06]">
            <Icon name="clock" size={10} /> {r.respondIn}
          </span>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-ink">
        <Icon name="calendar" size={12} className="text-ink-soft" /> {r.when}
      </p>
      {r.conflict && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#f3f3f5] px-2 py-1 text-[10px] text-ink-soft">
          <Icon name="clock" size={10} /> {r.conflict}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between">
        <button onClick={onDetails} className="flex items-center gap-1 text-[11px] text-ink">
          View details <Icon name="chevron" size={11} />
        </button>
        <div className="flex gap-2">
          <button onClick={onDecline} className="h-8 rounded-lg border border-line px-3.5 text-[11px] font-medium">
            Decline
          </button>
          <button onClick={onAccept} className="h-8 rounded-lg bg-brand px-3.5 text-[11px] font-medium text-white">
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}

function UpcomingRow({
  u,
  first,
  phase,
  onJoin,
  onDetails,
}: {
  u: Upcoming
  first: boolean
  phase: 'idle' | 'window' | 'live'
  onJoin: () => void
  onDetails: () => void
}) {
  const { cancelAll } = useStore()
  const [menu, setMenu] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isNext = first && u.id === 'kabir'

  useEffect(() => {
    if (!menu) return
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setMenu(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menu])

  return (
    <div className="flex items-center gap-3 border-t border-line px-4 py-3 first:border-t-0">
      <div
        className={`flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg ${
          u.dow === 'TODAY' ? 'bg-brand text-white' : 'bg-[#f3f3f5] text-ink'
        }`}
      >
        <span className="text-[7px] font-medium tracking-wider opacity-70">{u.dow}</span>
        <span className="text-[15px] font-semibold leading-4">{u.day}</span>
      </div>
      <Avatar name={u.name} size={20} />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold text-ink">{u.name}</p>
        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-ink-soft">
          <ModeIcon mode={u.mode} /> {u.time} · {u.mode} · {u.mins} min · {rupees(u.price)}
        </p>
      </div>

      {isNext && phase === 'idle' && (
        <span className="flex items-center gap-1 text-[10px] text-ink-soft">
          <Icon name="clock" size={11} /> Starts in 2h 15m
        </span>
      )}
      {isNext && phase === 'window' && (
        <>
          <span className="rounded-full bg-[#e6f6ec] px-2 py-0.5 text-[10px] text-[#1f8a4c]">
            <span className="mr-1">◔</span>Starts in 6 min
          </span>
          <button
            onClick={onJoin}
            className="flex h-8 items-center gap-1.5 rounded-lg bg-brand px-3 text-[11px] font-medium text-white"
          >
            <Icon name="video" size={12} /> Join
          </button>
        </>
      )}
      {isNext && phase === 'live' && (
        <>
          <span className="flex items-center gap-1 rounded-full bg-[#fdeaea] px-2 py-0.5 text-[10px] font-medium text-[#d92d3a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d92d3a]" /> Live
          </span>
          <button
            onClick={onJoin}
            className="flex h-8 items-center gap-1.5 rounded-lg bg-[#e04a4a] px-3 text-[11px] font-medium text-white"
          >
            <Icon name="video" size={12} /> Join now
          </button>
        </>
      )}
      {!isNext && (
        <button onClick={onDetails} className="h-8 rounded-lg border border-line px-3 text-[11px] font-medium">
          Details
        </button>
      )}

      <div className="relative" ref={ref}>
        <button
          aria-label="More"
          onClick={() => setMenu((m) => !m)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-ink-soft hover:bg-zinc-100"
        >
          <Icon name="dots" size={16} strokeWidth={2.4} />
        </button>
        {menu && (
          <div className="absolute right-0 top-8 z-20 w-[190px] rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-black/5">
            <button
              onClick={() => {
                setMenu(false)
                cancelAll()
              }}
              className="h-9 w-full rounded-lg bg-[#e04a4a] text-[11px] font-medium text-white"
            >
              Cancel all upcoming calls
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function NextCall({ phase, onJoin }: { phase: 'idle' | 'window' | 'live'; onJoin: () => void }) {
  return (
    <div className="rounded-2xl bg-[#17171c] p-4 text-white">
      <div className="flex items-center justify-between text-[10px]">
        <span className="rounded-full bg-white/10 px-2 py-0.5">{phase === 'live' ? 'Live now' : 'Next call'}</span>
        <span className="text-white/60">
          {phase === 'idle' ? 'in 2h 15m' : phase === 'window' ? 'in 8 min' : 'Started 2 min ago'}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[11px]">K</span>
        <div>
          <p className="text-[13px] font-semibold">Kabir Singh</p>
          <p className="text-[10px] text-white/60">Today · 4:00 PM · Video · 30 min</p>
        </div>
      </div>
      {phase === 'idle' && (
        <div className="mt-3 rounded-lg bg-white/10 py-2 text-center text-[11px] font-medium text-white/85">
          Opens at 3:50 PM
        </div>
      )}
      {phase === 'window' && (
        <button onClick={onJoin} className="mt-3 h-9 w-full rounded-lg bg-white text-[12px] font-semibold text-ink">
          Join call
        </button>
      )}
      {phase === 'live' && (
        <button onClick={onJoin} className="mt-3 h-9 w-full rounded-lg bg-[#e04a4a] text-[12px] font-semibold text-white">
          Join now
        </button>
      )}
      <p className="mt-2.5 text-[9px] text-white/45">
        {phase === 'idle'
          ? 'You can join 10 minutes before the call.'
          : phase === 'window'
            ? 'Check your camera and mic in the lobby before Kabir joins.'
            : 'Kabir is waiting for you.'}
      </p>
    </div>
  )
}

const REASONS = ["I'm not available then", 'Not something I offer', 'Fully booked this week', 'Other']

function DeclineModal({
  r,
  onClose,
  onConfirm,
}: {
  r: Request
  onClose: () => void
  onConfirm: () => void
}) {
  const first = r.name.split(' ')[0]
  const [reason, setReason] = useState(REASONS[0])
  const [msg, setMsg] = useState('')
  const [sendLink, setSendLink] = useState(true)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-[440px] rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[16px] font-semibold text-ink">Decline {first}&apos;s request?</h2>
            <p className="mt-1 text-[11px] text-ink-soft">
              {r.when.replace(' · ', ' · ')} · {r.mode} · {r.mins} min · {rupees(r.price)}
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-ink-soft">
            <Icon name="x" size={14} />
          </button>
        </div>

        <p className="mt-4 text-[11px] font-medium text-ink">Reason</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {REASONS.map((x) => (
            <button
              key={x}
              onClick={() => setReason(x)}
              className={`rounded-full border px-3 py-1.5 text-[11px] ${
                reason === x ? 'border-brand bg-brand text-white' : 'border-line text-ink hover:bg-zinc-50'
              }`}
            >
              {x}
            </button>
          ))}
        </div>

        <p className="mt-4 text-[11px] font-medium text-ink">
          Message for {first} <span className="font-normal text-ink-soft">(optional)</span>
        </p>
        <p className="mt-0.5 text-[10px] text-ink-soft">{first} will see this. A short note on why helps.</p>
        <div className="mt-2 rounded-xl border border-ink p-3">
          <textarea
            value={msg}
            maxLength={300}
            onChange={(e) => setMsg(e.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
            className="h-14 w-full resize-none bg-transparent text-[12px] outline-none placeholder:text-zinc-400"
          />
          <p className="text-right text-[9px] text-ink-soft">{msg.length} / 300</p>
        </div>

        <label className="mt-3 flex items-start gap-2 text-[11px] text-ink">
          <input
            type="checkbox"
            checked={sendLink}
            onChange={(e) => setSendLink(e.target.checked)}
            className="mt-0.5 h-3.5 w-3.5 accent-black"
          />
          <span>
            Send my booking link so {first} can pick another time
            <span className="block text-[10px] text-ink-soft">They&apos;ll see your open times for the next 30 days.</span>
          </span>
        </label>

        <p className="mt-3 flex items-center gap-2 rounded-lg bg-[#f3f3f5] px-3 py-2 text-[10px] text-ink-soft">
          <Icon name="wallet" size={12} /> {first} gets her {rupees(r.price)} back automatically. The slot opens up for
          others.
        </p>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="h-9 rounded-lg border border-line px-4 text-[12px] font-medium">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="h-9 rounded-lg bg-[#e04a4a] px-4 text-[12px] font-medium text-white"
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  )
}

function SidePanel({
  r,
  onClose,
  onDecline,
  onAccept,
}: {
  r: Request
  onClose: () => void
  onDecline: () => void
  onAccept: () => void
}) {
  const first = r.name.split(' ')[0]
  const rows = [
    { icon: r.mode === 'Video' ? 'video' : 'phone', label: 'Call', value: `${r.mode} call · ${r.mins} min`, sub: '' },
    {
      icon: 'calendar',
      label: 'When',
      value: r.when.replace('PM', 'PM IST').replace('AM', 'AM IST').replace(' · ', ' · '),
      sub: r.conflict ?? '',
    },
    {
      icon: 'wallet',
      label: 'Payment',
      value: `${rupees(r.price)} paid`,
      sub: `Held safely until you accept. Refunded to ${first} automatically if you decline.`,
    },
  ]
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="anim-slide-right flex h-full w-[420px] flex-col bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div className="flex gap-3">
            <Avatar name={r.name} size={40} />
            <div>
              <p className="text-[16px] font-semibold text-ink">{r.name}</p>
              <p className="mt-0.5 text-[11px] text-ink-soft">
                {r.handle} · {r.since}
              </p>
              <div className="mt-1.5 flex gap-1.5">
                <span className="rounded-full bg-[#f3f3f5] px-2 py-0.5 text-[10px]">{r.tag}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fdeedd] px-2 py-0.5 text-[10px] text-[#b45f06]">
                  <Icon name="clock" size={9} /> {r.respondIn}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-ink-soft">
            <Icon name="x" size={14} />
          </button>
        </div>

        <div className="mt-5 space-y-4 border-t border-line pt-5">
          {rows.map((x) => (
            <div key={x.label} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f3f3f5] text-ink-soft">
                <Icon name={x.icon} size={13} />
              </span>
              <div>
                <p className="text-[10px] text-ink-soft">{x.label}</p>
                <p className="text-[12px] font-semibold text-ink">{x.value}</p>
                {x.sub && <p className="mt-0.5 text-[10px] leading-4 text-ink-soft">{x.sub}</p>}
              </div>
            </div>
          ))}
          <div className="rounded-xl bg-[#f6f6f9] p-3.5">
            <p className="text-[10px] font-medium text-ink">Message from {first}</p>
            <p className="mt-1.5 text-[12px] leading-5 text-ink">{r.longMessage ?? r.message}</p>
          </div>
        </div>

        <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
          <button
            onClick={onDecline}
            className="h-9 rounded-lg border border-[#e04a4a] px-4 text-[12px] font-medium text-[#e04a4a]"
          >
            Decline
          </button>
          <button onClick={onAccept} className="h-9 rounded-lg bg-brand px-4 text-[12px] font-medium text-white">
            Accept
          </button>
        </div>
      </aside>
    </div>
  )
}

function Overlay({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        className="w-[400px] rounded-2xl bg-white p-6 shadow-2xl"
      >
        {children}
      </div>
    </div>
  )
}

function LobbyModal({ u, onClose, onJoin }: { u: Upcoming; onClose: () => void; onJoin: () => void }) {
  const [cam, setCam] = useState(true)
  const [mic, setMic] = useState(true)
  const toggle = (on: boolean, set: (v: boolean) => void, label: string) => (
    <button
      onClick={() => set(!on)}
      aria-pressed={on}
      className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border text-[11px] font-medium ${
        on ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink'
      }`}
    >
      {label} {on ? 'on' : 'off'}
    </button>
  )
  return (
    <Overlay onClose={onClose} label="Call lobby">
      <h2 className="text-[17px] font-semibold text-ink">Call lobby</h2>
      <p className="mt-1 text-[11px] text-ink-soft">
        {u.name} · {u.mode} · {u.mins} min · {u.time}
      </p>
      <div className="mt-4 flex h-[150px] items-center justify-center rounded-xl bg-[#17171c] text-[11px] text-white/60">
        {cam ? 'Camera preview' : 'Camera is off'}
      </div>
      <div className="mt-3 flex gap-2">
        {toggle(cam, setCam, 'Camera')}
        {toggle(mic, setMic, 'Mic')}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button onClick={onClose} className="h-9 rounded-lg border border-line px-4 text-[12px] font-medium">
          Cancel
        </button>
        <button onClick={onJoin} className="h-9 rounded-lg bg-brand px-4 text-[12px] font-medium text-white">
          Join call
        </button>
      </div>
    </Overlay>
  )
}

function UpcomingDetailsModal({ u, onClose }: { u: Upcoming; onClose: () => void }) {
  const rows: [string, string][] = [
    ['Call', `${u.mode} call · ${u.mins} min`],
    ['When', `${u.dow === 'TODAY' ? 'Today' : u.dow} ${u.day} · ${u.time}`],
    ['Payment', `${rupees(u.price)} paid`],
  ]
  return (
    <Overlay onClose={onClose} label="Call details">
      <div className="flex items-center gap-3">
        <Avatar name={u.name} size={32} />
        <div>
          <h2 className="text-[15px] font-semibold text-ink">{u.name}</h2>
          <p className="text-[11px] text-ink-soft">Confirmed call</p>
        </div>
      </div>
      <div className="mt-4 divide-y divide-line rounded-xl border border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between px-3 py-2.5 text-[12px]">
            <span className="text-ink-soft">{k}</span>
            <span className="font-medium text-ink">{v}</span>
          </div>
        ))}
      </div>
      <button onClick={onClose} className="mt-5 h-9 w-full rounded-lg bg-brand text-[12px] font-medium text-white">
        Close
      </button>
    </Overlay>
  )
}

const PAST = [
  { name: 'Neha Verma', when: 'Mon, Oct 5 · 6:00 PM', meta: 'Video · 30 min', price: 1500, status: 'Completed' },
  { name: 'Arjun Nair', when: 'Sun, Oct 4 · 11:00 AM', meta: 'Voice · 15 min', price: 800, status: 'Completed' },
  { name: 'Isha Kapoor', when: 'Fri, Oct 2 · 3:00 PM', meta: 'Video · 30 min', price: 1500, status: 'Cancelled · refunded' },
]

function PastCallsModal({ onClose }: { onClose: () => void }) {
  return (
    <Overlay onClose={onClose} label="Past calls">
      <h2 className="text-[17px] font-semibold text-ink">Past calls</h2>
      <p className="mt-1 text-[11px] text-ink-soft">Your booking history.</p>
      <div className="mt-4 divide-y divide-line rounded-xl border border-line">
        {PAST.map((c) => (
          <div key={c.name} className="flex items-center gap-3 px-3 py-3">
            <Avatar name={c.name} size={24} />
            <div className="flex-1">
              <p className="text-[12px] font-semibold text-ink">{c.name}</p>
              <p className="text-[10px] text-ink-soft">
                {c.when} · {c.meta}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[12px] font-semibold text-ink">{rupees(c.price)}</p>
              <p className="text-[9px] text-ink-soft">{c.status}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={onClose} className="mt-5 h-9 w-full rounded-lg bg-brand text-[12px] font-medium text-white">
        Close
      </button>
    </Overlay>
  )
}

export default function Calls({ onManage }: { onManage: () => void }) {
  const { requests, upcoming, phase, accept, decline, restore, pushToast, aiOn, toggleAi } = useStore()
  const [tab, setTab] = useState<'Brands' | 'Fans'>('Fans')
  const [details, setDetails] = useState<string | null>(null)
  const [declining, setDeclining] = useState<string | null>(null)
  const [lobby, setLobby] = useState(false)
  const [upDetails, setUpDetails] = useState<Upcoming | null>(null)
  const [past, setPast] = useState(false)

  const detailsReq = requests.find((r) => r.id === details)
  const decliningReq = requests.find((r) => r.id === declining)

  const confirmDecline = (r: Request) => {
    decline(r.id)
    setDeclining(null)
    setDetails(null)
    pushToast(`Request declined · ${r.name.split(' ')[0]} is refunded ${rupees(r.price)}`, () => restore(r))
  }

  return (
    <div className="mx-auto max-w-[1180px] px-10 pb-12 pt-7">
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-[26px] font-semibold text-ink">Bookings</h1>
          <p className="mt-1 text-[12px] text-ink-soft">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onManage}
            className="flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[12px] font-medium"
          >
            <Icon name="calendar" size={13} /> Manage availability &amp; Pricing
          </button>
          {tab === 'Brands' && (
            <button className="flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-[12px] font-medium text-white">
              <Icon name="handshake" size={13} /> Schedule a brand call
            </button>
          )}
        </div>
      </header>

      <div className="mt-5 grid grid-cols-4 gap-4">
        <Stat label="Total live streams" />
        <Stat label="Total video calls" />
        <Stat label="Total audio calls" />
        <Stat label="Total bookings" />
      </div>
      <hr className="mt-6 border-line" />

      <div className="mt-5 grid grid-cols-[1fr_300px] gap-6">
        <section>
          <div className="flex items-center justify-between">
            <div className="flex rounded-lg bg-[#f3f3f5] p-0.5 text-[11px]">
              {(['Brands', 'Fans'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-md px-3.5 py-1.5 font-medium ${tab === t ? 'bg-brand text-white' : 'text-ink-soft'}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button onClick={() => setPast(true)} className="flex items-center gap-1 text-[11px] font-medium text-ink">
              Past calls <Icon name="chevron" size={11} />
            </button>
          </div>

          {tab === 'Brands' ? (
            <div className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center text-[12px] text-ink-soft">
              No brand requests right now. Your AI agent spoke with 2 brands — Zomato and Lenskart.
            </div>
          ) : (
            <>
              <div className="mt-5 flex items-baseline justify-between">
                <p className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[10px] font-medium tracking-wider text-ink-soft">
                  NEEDS YOUR RESPONSE
                  <span className="rounded-md bg-[#f1f1f4] px-1.5 py-0.5 text-[10px] text-ink">{requests.length}</span>
                </p>
                <p className="text-[10px] text-ink-soft">Unanswered requests expire after 48h, or 2h before the call</p>
              </div>
              <div className="mt-2 space-y-3">
                {requests.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-line p-8 text-center text-[12px] text-ink-soft">
                    You&apos;re all caught up. New requests will show up here.
                  </div>
                )}
                {requests.map((r) => (
                  <RequestCard
                    key={r.id}
                    r={r}
                    onDetails={() => setDetails(r.id)}
                    onDecline={() => setDeclining(r.id)}
                    onAccept={() => accept(r.id)}
                  />
                ))}
              </div>

              <p className="mt-6 flex items-center gap-2 text-[10px] font-medium tracking-wider text-ink-soft">
                UPCOMING
                <span className="rounded-md bg-[#f1f1f4] px-1.5 py-0.5 text-[10px] text-ink">{upcoming.length}</span>
              </p>
              <div className="mt-2 rounded-2xl border border-line">
                {upcoming.length === 0 ? (
                  <p className="p-8 text-center text-[12px] text-ink-soft">No upcoming calls.</p>
                ) : (
                  upcoming.map((u, i) => (
                    <UpcomingRow
                      key={u.id}
                      u={u}
                      first={i === 0}
                      phase={phase}
                      onJoin={() => setLobby(true)}
                      onDetails={() => setUpDetails(u)}
                    />
                  ))
                )}
              </div>
            </>
          )}
        </section>

        <aside className="space-y-3">
          {upcoming.length > 0 ? (
            <NextCall phase={phase} onJoin={() => setLobby(true)} />
          ) : (
            <div className="rounded-2xl bg-[#17171c] p-4 text-white">
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">Next call</span>
              <p className="mt-3 text-[12px] text-white/70">No upcoming calls. Accepted requests will show up here.</p>
            </div>
          )}
          <div className="flex items-center gap-2.5 rounded-2xl border border-line p-3.5 text-[11px] text-ink">
            <Icon name="sparkle" size={14} />
            {aiOn ? (
              <>
                <span className="flex-1 leading-4">Your AI agent spoke with 2 brands — Zomato and Lenskart</span>
                <button onClick={() => setTab('Brands')} className="flex items-center gap-0.5 font-medium">
                  View all <Icon name="chevron" size={11} />
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 leading-4">Let your AI agent take brand calls for you</span>
                <Toggle on={aiOn} onChange={toggleAi} label="AI agent" />
              </>
            )}
          </div>
        </aside>
      </div>

      {detailsReq && (
        <SidePanel
          r={detailsReq}
          onClose={() => setDetails(null)}
          onDecline={() => setDeclining(detailsReq.id)}
          onAccept={() => {
            accept(detailsReq.id)
            setDetails(null)
          }}
        />
      )}
      {lobby && upcoming[0] && (
        <LobbyModal
          u={upcoming[0]}
          onClose={() => setLobby(false)}
          onJoin={() => {
            setLobby(false)
            pushToast(`You joined the call with ${upcoming[0].name.split(' ')[0]}`)
          }}
        />
      )}
      {upDetails && <UpcomingDetailsModal u={upDetails} onClose={() => setUpDetails(null)} />}
      {past && <PastCallsModal onClose={() => setPast(false)} />}
      {decliningReq && (
        <DeclineModal r={decliningReq} onClose={() => setDeclining(null)} onConfirm={() => confirmDecline(decliningReq)} />
      )}
    </div>
  )
}
