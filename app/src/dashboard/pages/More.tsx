import { useState } from 'react'
import type { ReactNode } from 'react'
import Icon from '../Icon'
import { rupees, useStore } from '../store'

function Page({ title, subtitle, action, children }: { title: string; subtitle: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1180px] px-10 pb-12 pt-7">
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-[26px] font-semibold text-ink">{title}</h1>
          <p className="mt-1 text-[12px] text-ink-soft">{subtitle}</p>
        </div>
        {action}
      </header>
      <div className="mt-6">{children}</div>
    </div>
  )
}

function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[#eceaf2] font-medium text-ink"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {name[0]}
    </span>
  )
}

const card = 'rounded-2xl border border-line bg-white'
const primaryBtn = 'h-10 rounded-xl bg-brand px-4 text-[12px] font-medium text-white hover:bg-black'
const outlineBtn = 'h-9 rounded-lg border border-line bg-white px-3.5 text-[11px] font-medium text-ink hover:bg-zinc-50'

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${on ? 'bg-brand' : 'bg-[#d4d4da]'}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[18px]' : 'left-0.5'}`}
      />
    </button>
  )
}

/* ---------------- Messages ---------------- */

type Msg = { from: 'them' | 'me'; text: string; at: string }
type Thread = { id: string; name: string; preview: string; unread: boolean; msgs: Msg[] }

const THREADS: Thread[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    preview: 'Excited for Thursday!',
    unread: true,
    msgs: [
      { from: 'them', text: 'Hi! I just booked a 30 min video call for Thursday.', at: '10:02 AM' },
      { from: 'them', text: 'Excited for Thursday! I would love tips on building a morning habit.', at: '10:03 AM' },
    ],
  },
  {
    id: 'kabir',
    name: 'Kabir Singh',
    preview: 'See you at 4!',
    unread: false,
    msgs: [
      { from: 'me', text: 'Looking forward to our call today.', at: 'Yesterday' },
      { from: 'them', text: 'See you at 4!', at: 'Yesterday' },
    ],
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    preview: 'Can we move to Saturday noon?',
    unread: true,
    msgs: [{ from: 'them', text: 'Can we move to Saturday noon?', at: 'Mon' }],
  },
]

export function Messages() {
  const [threads, setThreads] = useState(THREADS)
  const [active, setActive] = useState('priya')
  const [draft, setDraft] = useState('')
  const t = threads.find((x) => x.id === active)!

  const open = (id: string) => {
    setActive(id)
    setThreads((ts) => ts.map((x) => (x.id === id ? { ...x, unread: false } : x)))
  }
  const send = () => {
    const text = draft.trim()
    if (!text) return
    setThreads((ts) =>
      ts.map((x) => (x.id === active ? { ...x, preview: text, msgs: [...x.msgs, { from: 'me', text, at: 'Now' }] } : x)),
    )
    setDraft('')
  }

  return (
    <Page title="Messages" subtitle="Chat with fans and brands who have booked you.">
      <div className={`${card} grid h-[560px] grid-cols-[300px_1fr] overflow-hidden`}>
        <div className="overflow-auto border-r border-line">
          {threads.map((x) => (
            <button
              key={x.id}
              onClick={() => open(x.id)}
              className={`flex w-full items-center gap-3 border-b border-line px-4 py-3.5 text-left ${
                x.id === active ? 'bg-[#f7f7fa]' : 'hover:bg-[#fafafa]'
              }`}
            >
              <Avatar name={x.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-semibold text-ink">{x.name}</p>
                <p className="truncate text-[11px] text-ink-soft">{x.preview}</p>
              </div>
              {x.unread && <span className="h-2 w-2 rounded-full bg-[#5b2ff5]" aria-label="Unread" />}
            </button>
          ))}
        </div>
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
            <Avatar name={t.name} />
            <p className="text-[13px] font-semibold text-ink">{t.name}</p>
          </div>
          <div className="flex-1 space-y-3 overflow-auto bg-[#fafafa] p-5">
            {t.msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : ''}`}>
                <div
                  className={`max-w-[70%] rounded-2xl px-3.5 py-2 text-[12px] ${
                    m.from === 'me' ? 'bg-brand text-white' : 'bg-white text-ink ring-1 ring-black/5'
                  }`}
                >
                  {m.text}
                  <p className={`mt-1 text-[9px] ${m.from === 'me' ? 'text-white/60' : 'text-ink-soft'}`}>{m.at}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 border-t border-line p-3">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Write a message"
              className="h-10 flex-1 rounded-xl border border-line px-3.5 text-[12px] outline-none focus:border-ink"
            />
            <button onClick={send} disabled={!draft.trim()} className={`${primaryBtn} disabled:bg-[#e7e7ea] disabled:text-[#a1a1a8]`}>
              Send
            </button>
          </div>
        </div>
      </div>
    </Page>
  )
}

/* ---------------- Analytics ---------------- */

const SERIES = {
  '7 days': [12, 18, 9, 24, 30, 22, 36],
  '30 days': [8, 12, 15, 11, 18, 22, 19, 25, 21, 28, 33, 30, 26, 35, 38, 31, 29, 40, 44, 37, 42, 46, 39, 48, 52, 45, 50, 55, 49, 58],
} as const

export function Analytics() {
  const [range, setRange] = useState<keyof typeof SERIES>('7 days')
  const data = SERIES[range]
  const max = Math.max(...data)
  const total = data.reduce((a, b) => a + b, 0)
  return (
    <Page
      title="Analytics"
      subtitle="How your page and bookings are performing."
      action={
        <div className="flex rounded-lg bg-[#f3f3f5] p-0.5 text-[11px]">
          {(Object.keys(SERIES) as (keyof typeof SERIES)[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-md px-3.5 py-1.5 font-medium ${range === r ? 'bg-brand text-white' : 'text-ink-soft'}`}
            >
              {r}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-4 gap-4">
        {[
          ['Page visits', (total * 14).toLocaleString('en-IN'), '+12%'],
          ['Booking views', (total * 3).toLocaleString('en-IN'), '+8%'],
          ['Bookings', String(total), '+12%'],
          ['Revenue', rupees(total * 900), '+15%'],
        ].map(([l, v, d]) => (
          <div key={l} className={`${card} hover-lift p-4`}>
            <p className="text-[11px] text-ink-soft">{l}</p>
            <p className="mt-2 text-[22px] font-semibold text-ink">{v}</p>
            <p className="mt-1 flex items-center gap-1 text-[10px] text-[#22a55a]">
              <Icon name="trend" size={11} /> {d} vs previous period
            </p>
          </div>
        ))}
      </div>
      <div className={`${card} mt-4 p-6`}>
        <h2 className="text-[14px] font-semibold text-ink">Bookings over time</h2>
        <div className="mt-5 flex h-[220px] items-end gap-1.5" role="img" aria-label={`Bookings over ${range}`}>
          {data.map((v, i) => (
            <div key={i} className="group relative flex-1">
              <div className="rounded-t-md bg-[#5b2ff5]/80 transition-all group-hover:bg-[#5b2ff5]" style={{ height: `${(v / max) * 200}px` }} />
              <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 rounded bg-brand px-1.5 py-0.5 text-[9px] text-white group-hover:block">
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className={`${card} p-6`}>
          <h2 className="text-[14px] font-semibold text-ink">Call types</h2>
          {[
            ['Video', 64],
            ['Voice', 36],
          ].map(([l, p]) => (
            <div key={l} className="mt-4">
              <div className="flex justify-between text-[11px] text-ink">
                <span>{l}</span>
                <span className="text-ink-soft">{p}%</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-[#f1f1f4]">
                <div className="h-2 rounded-full bg-brand" style={{ width: `${p}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className={`${card} p-6`}>
          <h2 className="text-[14px] font-semibold text-ink">Top traffic sources</h2>
          {[
            ['Instagram bio', 58],
            ['YouTube description', 27],
            ['Direct link', 15],
          ].map(([l, p]) => (
            <div key={l} className="mt-4">
              <div className="flex justify-between text-[11px] text-ink">
                <span>{l}</span>
                <span className="text-ink-soft">{p}%</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-[#f1f1f4]">
                <div className="h-2 rounded-full bg-[#5b2ff5]" style={{ width: `${p}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

/* ---------------- Brands & Work ---------------- */

type Brand = { id: string; name: string; ask: string; budget: number; status: 'new' | 'accepted' | 'declined' }

export function Brands() {
  const { pushToast } = useStore()
  const [brands, setBrands] = useState<Brand[]>([
    { id: 'zomato', name: 'Zomato', ask: 'Instagram reel series on local food spots', budget: 45000, status: 'new' },
    { id: 'lenskart', name: 'Lenskart', ask: 'One-time story set for the summer campaign', budget: 25000, status: 'new' },
    { id: 'nike', name: 'Nike', ask: 'Collab call about the upcoming running challenge', budget: 80000, status: 'new' },
  ])
  const set = (id: string, status: Brand['status']) => {
    setBrands((b) => b.map((x) => (x.id === id ? { ...x, status } : x)))
    const name = brands.find((x) => x.id === id)!.name
    pushToast(status === 'accepted' ? `${name} accepted · a collab call will be scheduled` : `${name} declined`)
  }
  return (
    <Page title="Brands & Work" subtitle="Collaboration requests from brands, and what your AI agent has handled.">
      <div className="space-y-3">
        {brands.map((b) => (
          <div key={b.id} className={`${card} hover-lift flex items-center gap-4 p-5`}>
            <Avatar name={b.name} size={40} />
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-ink">{b.name}</p>
              <p className="mt-0.5 text-[12px] text-ink-soft">{b.ask}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-ink-soft">Budget</p>
              <p className="text-[15px] font-semibold text-ink">{rupees(b.budget)}</p>
            </div>
            {b.status === 'new' ? (
              <div className="flex gap-2">
                <button onClick={() => set(b.id, 'declined')} className={outlineBtn}>
                  Decline
                </button>
                <button onClick={() => set(b.id, 'accepted')} className="h-9 rounded-lg bg-brand px-3.5 text-[11px] font-medium text-white">
                  Accept
                </button>
              </div>
            ) : (
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                  b.status === 'accepted' ? 'bg-[#e6f6ec] text-[#1f8a4c]' : 'bg-[#f3f3f5] text-ink-soft'
                }`}
              >
                {b.status === 'accepted' ? 'Accepted' : 'Declined'}
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-2 text-[11px] text-ink-soft">
        <Icon name="sparkle" size={13} /> Your AI agent spoke with 2 of these brands and sent you a summary.
      </p>
    </Page>
  )
}

/* ---------------- DM Automation ---------------- */

type Rule = { id: number; keyword: string; reply: string; on: boolean }

export function DmAutomation() {
  const { pushToast } = useStore()
  const [rules, setRules] = useState<Rule[]>([
    { id: 1, keyword: 'BOOK', reply: 'Thanks for reaching out! Book a call with me at creators.app/nisarga', on: true },
    { id: 2, keyword: 'PRICE', reply: 'Calls start at ₹800 for 15 minutes. See all options on my page.', on: true },
    { id: 3, keyword: 'COLLAB', reply: 'Brand collaborations: please share your brief on my page and I will get back to you.', on: false },
  ])
  const [kw, setKw] = useState('')
  const [reply, setReply] = useState('')
  const add = () => {
    if (!kw.trim() || !reply.trim()) return
    setRules((r) => [...r, { id: Date.now(), keyword: kw.trim().toUpperCase(), reply: reply.trim(), on: true }])
    setKw('')
    setReply('')
    pushToast('Automation added')
  }
  return (
    <Page title="DM Automation" subtitle="Reply to common DMs automatically when someone sends a keyword.">
      <div className="space-y-3">
        {rules.map((r) => (
          <div key={r.id} className={`${card} hover-lift flex items-center gap-4 p-5`}>
            <span className="rounded-lg bg-[#f3f0ff] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#5b2ff5]">
              {r.keyword}
            </span>
            <p className="flex-1 text-[12px] text-ink">{r.reply}</p>
            <button
              aria-label={`Delete ${r.keyword}`}
              onClick={() => setRules(rules.filter((x) => x.id !== r.id))}
              className="text-ink-soft hover:text-ink"
            >
              <Icon name="x" size={14} />
            </button>
            <Toggle on={r.on} label={`${r.keyword} automation`} onChange={() => setRules(rules.map((x) => (x.id === r.id ? { ...x, on: !x.on } : x)))} />
          </div>
        ))}
      </div>
      <div className={`${card} mt-5 p-5`}>
        <h2 className="text-[14px] font-semibold text-ink">New automation</h2>
        <div className="mt-3 grid grid-cols-[180px_1fr_auto] gap-3">
          <input
            value={kw}
            onChange={(e) => setKw(e.target.value)}
            placeholder="Keyword"
            className="h-10 rounded-lg border border-line px-3 text-[12px] outline-none focus:border-ink"
          />
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Automatic reply"
            className="h-10 rounded-lg border border-line px-3 text-[12px] outline-none focus:border-ink"
          />
          <button onClick={add} disabled={!kw.trim() || !reply.trim()} className={`${primaryBtn} disabled:bg-[#e7e7ea] disabled:text-[#a1a1a8]`}>
            Add
          </button>
        </div>
      </div>
    </Page>
  )
}

/* ---------------- Scheduling Posts ---------------- */

type Post = { id: number; text: string; when: string; platform: string }

export function SchedulingPosts() {
  const { pushToast } = useStore()
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, text: 'Booking slots are open for next week. Grab yours!', when: 'Thu, Oct 8 · 9:00 AM', platform: 'Instagram' },
    { id: 2, text: 'Behind the scenes of my last brand shoot', when: 'Sat, Oct 10 · 6:30 PM', platform: 'YouTube' },
  ])
  const [text, setText] = useState('')
  const [when, setWhen] = useState('Fri, Oct 9 · 12:00 PM')
  const [platform, setPlatform] = useState('Instagram')
  const add = () => {
    if (!text.trim()) return
    setPosts([...posts, { id: Date.now(), text: text.trim(), when, platform }])
    setText('')
    pushToast('Post scheduled')
  }
  return (
    <Page title="Scheduling Posts" subtitle="Plan posts ahead and promote your booking page.">
      <div className="grid grid-cols-[1fr_340px] gap-5">
        <div className="space-y-3">
          {posts.length === 0 && <p className={`${card} p-10 text-center text-[12px] text-ink-soft`}>Nothing scheduled yet.</p>}
          {posts.map((p) => (
            <div key={p.id} className={`${card} hover-lift flex items-start gap-4 p-5`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f3f5]">
                <Icon name="calendar" size={16} />
              </span>
              <div className="flex-1">
                <p className="text-[13px] text-ink">{p.text}</p>
                <p className="mt-1 text-[11px] text-ink-soft">
                  {p.platform} · {p.when}
                </p>
              </div>
              <button aria-label="Remove post" onClick={() => setPosts(posts.filter((x) => x.id !== p.id))} className="text-ink-soft hover:text-ink">
                <Icon name="x" size={14} />
              </button>
            </div>
          ))}
        </div>
        <div className={`${card} h-fit p-5`}>
          <h2 className="text-[14px] font-semibold text-ink">Schedule a post</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What do you want to post?"
            className="mt-3 h-24 w-full resize-none rounded-lg border border-line p-3 text-[12px] outline-none focus:border-ink"
          />
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="mt-3 h-10 w-full rounded-lg border border-line bg-white px-3 text-[12px]"
          >
            {['Instagram', 'YouTube', 'X'].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <select value={when} onChange={(e) => setWhen(e.target.value)} className="mt-3 h-10 w-full rounded-lg border border-line bg-white px-3 text-[12px]">
            {['Fri, Oct 9 · 12:00 PM', 'Sat, Oct 10 · 9:00 AM', 'Sun, Oct 11 · 7:00 PM', 'Mon, Oct 12 · 8:00 AM'].map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
          <button onClick={add} disabled={!text.trim()} className={`${primaryBtn} mt-4 w-full disabled:bg-[#e7e7ea] disabled:text-[#a1a1a8]`}>
            Schedule
          </button>
        </div>
      </div>
    </Page>
  )
}

/* ---------------- Wallet & Earnings ---------------- */

export function Wallet() {
  const { upcoming, pushToast } = useStore()
  const [balance, setBalance] = useState(18400)
  const pending = upcoming.reduce((s, u) => s + u.price, 0)
  const [tx, setTx] = useState([
    { id: 1, label: 'Call with Neha Verma', when: 'Mon, Oct 5', amount: 1500 },
    { id: 2, label: 'Call with Arjun Nair', when: 'Sun, Oct 4', amount: 800 },
    { id: 3, label: 'Payout to bank ••4821', when: 'Thu, Oct 1', amount: -12000 },
    { id: 4, label: 'Call with Isha Kapoor (refunded)', when: 'Fri, Oct 2', amount: 0 },
  ])
  const withdraw = () => {
    if (balance <= 0) return
    setTx([{ id: Date.now(), label: 'Payout to bank ••4821', when: 'Today', amount: -balance }, ...tx])
    pushToast(`${rupees(balance)} is on its way to your bank`)
    setBalance(0)
  }
  return (
    <Page title="Wallet & Earnings" subtitle="Your balance, upcoming payouts and history.">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#17171c] p-5 text-white">
          <p className="text-[11px] text-white/60">Available balance</p>
          <p className="mt-2 text-[28px] font-semibold">{rupees(balance)}</p>
          <button
            onClick={withdraw}
            disabled={balance <= 0}
            className="mt-4 h-9 rounded-lg bg-white px-4 text-[12px] font-semibold text-ink disabled:bg-white/20 disabled:text-white/50"
          >
            Withdraw to bank
          </button>
        </div>
        <div className={`${card} p-5`}>
          <p className="text-[11px] text-ink-soft">Booked, not yet earned</p>
          <p className="mt-2 text-[28px] font-semibold text-ink">{rupees(pending)}</p>
          <p className="mt-2 text-[11px] text-ink-soft">Released after each call is completed.</p>
        </div>
        <div className={`${card} p-5`}>
          <p className="text-[11px] text-ink-soft">This month</p>
          <p className="mt-2 text-[28px] font-semibold text-ink">{rupees(42300)}</p>
          <p className="mt-2 flex items-center gap-1 text-[11px] text-[#22a55a]">
            <Icon name="trend" size={11} /> +15% vs last month
          </p>
        </div>
      </div>
      <div className={`${card} mt-4`}>
        <h2 className="border-b border-line px-5 py-4 text-[14px] font-semibold text-ink">Transactions</h2>
        {tx.map((t) => (
          <div key={t.id} className="flex items-center gap-3 border-b border-line px-5 py-3.5 last:border-b-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f3f5]">
              <Icon name={t.amount < 0 ? 'arrowUpRight' : 'rupee'} size={13} />
            </span>
            <div className="flex-1">
              <p className="text-[12px] font-medium text-ink">{t.label}</p>
              <p className="text-[10px] text-ink-soft">{t.when}</p>
            </div>
            <span className={`text-[13px] font-semibold ${t.amount > 0 ? 'text-[#1f8a4c]' : 'text-ink'}`}>
              {t.amount > 0 ? '+' : t.amount < 0 ? '−' : ''}
              {rupees(Math.abs(t.amount))}
            </span>
          </div>
        ))}
      </div>
    </Page>
  )
}

/* ---------------- Learn & Earn ---------------- */

type Course = { id: string; title: string; text: string; lessons: number; done: number }

export function Learn() {
  const { pushToast } = useStore()
  const [courses, setCourses] = useState<Course[]>([
    { id: 'pricing', title: 'Price your time', text: 'How to set call prices fans will happily pay.', lessons: 5, done: 2 },
    { id: 'brand', title: 'Win brand collaborations', text: 'Pitch, negotiate and deliver on brand deals.', lessons: 8, done: 0 },
    { id: 'calls', title: 'Run great 1:1 calls', text: 'Structure a call so people leave with real value.', lessons: 4, done: 4 },
  ])
  const advance = (id: string) => {
    const c = courses.find((x) => x.id === id)!
    if (c.done >= c.lessons) return pushToast('You already finished this course')
    setCourses(courses.map((x) => (x.id === id ? { ...x, done: x.done + 1 } : x)))
    pushToast(c.done + 1 === c.lessons ? `Course complete: ${c.title}` : `Lesson ${c.done + 1} complete`)
  }
  return (
    <Page title="Learn & Earn" subtitle="Short courses to help you grow and earn more.">
      <div className="grid grid-cols-3 gap-4">
        {courses.map((c) => {
          const pct = Math.round((c.done / c.lessons) * 100)
          return (
            <div key={c.id} className={`${card} hover-lift p-5`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f0ff] text-[#5b2ff5]">
                <Icon name="book" size={18} />
              </span>
              <h2 className="mt-4 text-[15px] font-semibold text-ink">{c.title}</h2>
              <p className="mt-1.5 text-[12px] leading-5 text-ink-soft">{c.text}</p>
              <div className="mt-4 h-2 rounded-full bg-[#f1f1f4]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-2 rounded-full bg-[#5b2ff5]" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-1.5 text-[10px] text-ink-soft">
                {c.done} of {c.lessons} lessons
              </p>
              <button onClick={() => advance(c.id)} className={`${primaryBtn} mt-4 w-full`}>
                {c.done === 0 ? 'Start course' : c.done >= c.lessons ? 'Completed' : 'Continue'}
              </button>
            </div>
          )
        })}
      </div>
    </Page>
  )
}
