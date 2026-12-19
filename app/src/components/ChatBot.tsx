import { useEffect, useRef, useState } from 'react'
import Icon from '../dashboard/Icon'

type Msg = { from: 'bot' | 'me'; text: string }
type Topic = { id: string; question: string; answer: string; keywords: string[] }

/** Predetermined questions and answers. Free-typed questions are matched against the keywords. */
const TOPICS: Topic[] = [
  {
    id: 'what',
    question: 'What is Creators.app?',
    answer:
      'Creators.app gives you your own page where fans and brands can book paid 1:1 video or voice calls with you. You set your hours and prices, and you approve every request.',
    keywords: ['what is creators', 'creators.app', 'platform', 'how does it work', 'what do you do'],
  },
  {
    id: 'availability',
    question: 'How do I set my availability?',
    answer:
      'Go to Bookings, then "Manage availability & Pricing". Edit your weekly hours, block days off under "Unavailable days", then click "Save availability". Calls that are already booked are not affected.',
    keywords: ['availability', 'hours', 'schedule', 'free', 'days off', 'unavailable', 'time slot'],
  },
  {
    id: 'price',
    question: 'How do I set my call prices?',
    answer:
      'Open Availability & pricing and switch to the Pricing tab. You can set a price for 15, 30 and 60 minute video calls and 15 and 30 minute voice calls.',
    keywords: ['price', 'pricing', 'charge', 'cost', 'rate', 'fee'],
  },
  {
    id: 'requests',
    question: 'How do I accept or decline a request?',
    answer:
      'New requests appear under "Needs your response" on Bookings. Click Accept to confirm the call, or Decline to choose a reason and optionally send your booking link. Unanswered requests expire after 48 hours, or 2 hours before the call.',
    keywords: ['accept', 'decline', 'request', 'reject', 'approve', 'respond'],
  },
  {
    id: 'refund',
    question: 'How do refunds work?',
    answer:
      'If you decline a request, or cancel your upcoming calls, the fan is refunded automatically. You can undo a decline right after from the toast that appears.',
    keywords: ['refund', 'money back', 'cancel', 'cancelled'],
  },
  {
    id: 'join',
    question: 'How do I join a call?',
    answer:
      'You can join 10 minutes before the call starts. A notification pops up, and the Join button appears on Bookings. It opens a lobby where you can check your camera and mic before joining.',
    keywords: ['join', 'lobby', 'camera', 'mic', 'start a call', 'video call'],
  },
  {
    id: 'ai',
    question: 'What does the AI agent do?',
    answer:
      'It is optional. When it is on, your AI agent talks to brands in your voice, finds out their budget and timeline, and sends you a summary. You can switch it on from Bookings or Availability & pricing.',
    keywords: ['ai', 'agent', 'bot', 'brand call', 'automat'],
  },
  {
    id: 'payout',
    question: 'How do I get paid?',
    answer:
      'Earnings from completed calls show up in Wallet & Earnings. From there you can withdraw your available balance to your bank account.',
    keywords: ['paid', 'payout', 'withdraw', 'earn', 'wallet', 'bank', 'money'],
  },
  {
    id: 'password',
    question: 'I forgot my password',
    answer:
      'On the sign-in screen, enter your email and use "Forgot password" on the password step. We will send a reset link to your inbox.',
    keywords: ['password', 'forgot', 'reset', 'login', 'log in', 'sign in', 'otp', 'code'],
  },
]

const SUGGESTED = ['what', 'availability', 'requests', 'refund', 'ai', 'payout']

const GREETING = "Hi! I'm the Creators.app assistant. Ask me anything, or pick a question below."
const FALLBACK =
  "I'm not sure about that one yet. Here are some things I can help with — or contact support@creators.app and a person will reply."

function findAnswer(text: string): Topic | null {
  const q = text.toLowerCase()
  let best: { t: Topic; score: number } | null = null
  for (const t of TOPICS) {
    const hits = (k: string) => (k.length <= 3 ? new RegExp(`\\b${k}\\b`).test(q) : q.includes(k))
    const score = t.keywords.reduce((n, k) => (hits(k) ? n + k.length : n), 0)
    if (score > 0 && (!best || score > best.score)) best = { t, score }
  }
  return best?.t ?? null
}

export default function ChatBot({ raised = false }: { raised?: boolean }) {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: GREETING }])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const [asked, setAsked] = useState<string[]>([])
  const scroller = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing, open])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const ask = (text: string, topic?: Topic) => {
    const q = text.trim()
    if (!q || typing) return
    const hit = topic ?? findAnswer(q)
    setMsgs((m) => [...m, { from: 'me', text: q }])
    if (hit) setAsked((a) => [...a, hit.id])
    setDraft('')
    setTyping(true)
    timer.current = setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', text: hit ? hit.answer : FALLBACK }])
      setTyping(false)
    }, 650)
  }

  const reset = () => {
    clearTimeout(timer.current)
    setTyping(false)
    setAsked([])
    setMsgs([{ from: 'bot', text: GREETING }])
  }

  const chips = (asked.length ? TOPICS.filter((t) => !asked.includes(t.id)) : TOPICS.filter((t) => SUGGESTED.includes(t.id))).slice(0, 6)

  return (
    <>
      {open && (
        <section
          aria-label="Chat assistant"
          className={`anim-pop fixed right-6 z-[65] flex h-[500px] max-h-[calc(100vh-120px)] w-[360px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.18)] ring-1 ring-black/5 ${
            raised ? 'bottom-36' : 'bottom-24'
          }`}
        >
          <header className="flex items-center gap-3 bg-[#17171c] px-4 py-3.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <Icon name="sparkle" size={16} />
            </span>
            <div className="flex-1">
              <p className="text-[13px] font-semibold">Creators assistant</p>
              <p className="flex items-center gap-1.5 text-[10px] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" /> Online
              </p>
            </div>
            <button onClick={reset} className="rounded-md px-2 py-1 text-[10px] text-white/70 hover:bg-white/10 hover:text-white">
              Restart
            </button>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white">
              <Icon name="x" size={15} />
            </button>
          </header>

          <div ref={scroller} className="flex-1 space-y-3 overflow-auto bg-[#fafafa] p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : ''}`}>
                <div
                  className={`anim-pop max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[12px] leading-5 ${
                    m.from === 'me' ? 'rounded-br-md bg-brand text-white' : 'rounded-bl-md bg-white text-ink ring-1 ring-black/5'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex">
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 ring-1 ring-black/5" aria-label="Typing">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-400" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {chips.length > 0 && (
            <div className="flex max-h-[104px] flex-wrap gap-1.5 overflow-auto border-t border-line bg-white px-3 pt-3">
              {chips.map((t) => (
                <button
                  key={t.id}
                  onClick={() => ask(t.question, t)}
                  disabled={typing}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-left text-[11px] text-ink hover:border-ink disabled:opacity-50"
                >
                  {t.question}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              ask(draft)
            }}
            className="flex gap-2 bg-white p-3"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your question"
              aria-label="Type your question"
              className="h-10 flex-1 rounded-xl border border-line px-3.5 text-[12px] outline-none focus:border-ink"
            />
            <button
              type="submit"
              disabled={!draft.trim() || typing}
              className="h-10 rounded-xl bg-brand px-4 text-[12px] font-medium text-white disabled:bg-[#e7e7ea] disabled:text-[#a1a1a8]"
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className={`fixed right-6 z-[65] flex h-12 items-center gap-2 rounded-full bg-brand px-5 text-[13px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:bg-black ${
          raised ? 'bottom-20' : 'bottom-6'
        }`}
      >
        <Icon name={open ? 'x' : 'message'} size={16} />
        {open ? 'Close' : 'Chat'}
      </button>
    </>
  )
}
