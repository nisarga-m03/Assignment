import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Icon from '../dashboard/Icon'
import ChatBot from '../components/ChatBot'

/** Fades its children up the first time they scroll into view. */
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const NAV = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how' },
  { label: 'For brands', href: '#brands' },
  { label: 'Pricing', href: '#pricing' },
]

const FEATURES = [
  {
    icon: 'video',
    title: 'Paid 1:1 calls',
    text: 'Fans book video or voice calls with you at the price you set. You approve every request.',
  },
  {
    icon: 'calendar',
    title: 'Your hours, your rules',
    text: 'Set weekly hours, block days off and add breaks. Bookings only land when you are free.',
  },
  {
    icon: 'handshake',
    title: 'Brand collaborations',
    text: 'Brands book collab calls with you. Let your AI agent take the first conversation if you like.',
  },
  {
    icon: 'wallet',
    title: 'Automatic refunds',
    text: 'Decline a request and the fan is refunded straight away. No chasing, no awkward emails.',
  },
] as const

const STEPS = [
  { n: '1', title: 'Create your page', text: 'Sign up, add your photo and pick a username. Your page goes live at creators.app/you.' },
  { n: '2', title: 'Set hours and prices', text: 'Choose when you are free and what each call costs. Change it any time.' },
  { n: '3', title: 'Get booked', text: 'Share your link. Requests land in your dashboard and you accept the ones you want.' },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto mt-14 h-[420px] w-full max-w-[760px]">
      <div className="absolute inset-x-8 top-0 rounded-3xl bg-gradient-to-br from-[#ede9ff] via-[#f6f0ff] to-[#ffeede] p-6 shadow-[0_30px_80px_rgba(91,47,245,0.15)] ring-1 ring-black/5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#5b2ff5] text-[20px] font-semibold text-white">
            NM
          </div>
          <div className="text-left">
            <p className="text-[16px] font-semibold text-ink">Nisarga M</p>
            <p className="text-[12px] text-ink-soft">creators.app/nisarga · Design &amp; career advice</p>
          </div>
          <span className="ml-auto rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#1f8a4c] shadow-sm">
            ● Taking bookings
          </span>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 text-left">
          {[
            ['15 min', '₹800', 'Quick question'],
            ['30 min', '₹1,500', 'Portfolio review'],
            ['60 min', '₹2,500', 'Deep dive'],
          ].map(([m, p, l]) => (
            <div key={m} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
              <p className="text-[11px] text-ink-soft">{l}</p>
              <p className="mt-1 text-[18px] font-semibold text-ink">{p}</p>
              <p className="text-[11px] text-ink-soft">{m} · Video</p>
              <div className="mt-3 rounded-lg bg-brand py-1.5 text-center text-[11px] font-medium text-white">Book a call</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -left-2 bottom-10 w-[230px] -rotate-3 rounded-2xl bg-white p-4 text-left shadow-2xl ring-1 ring-black/5">
        <p className="text-[10px] font-medium tracking-wider text-ink-soft">NEW REQUEST</p>
        <p className="mt-1.5 text-[13px] font-semibold text-ink">Priya Sharma · ₹1,500</p>
        <p className="text-[11px] text-ink-soft">Video · 30 min · Thu, 4:00 PM</p>
        <div className="mt-3 flex gap-2">
          <span className="flex-1 rounded-lg border border-line py-1.5 text-center text-[11px] font-medium">Decline</span>
          <span className="flex-1 rounded-lg bg-brand py-1.5 text-center text-[11px] font-medium text-white">Accept</span>
        </div>
      </div>

      <div className="absolute -right-2 bottom-24 rotate-2 rounded-2xl bg-[#17171c] px-4 py-3 text-left text-white shadow-2xl">
        <p className="text-[10px] text-white/60">Starts in 10 min</p>
        <p className="mt-0.5 text-[13px] font-semibold">Call with Kabir</p>
      </div>
    </div>
  )
}

export default function Landing({ onSignIn, chat = true }: { onSignIn: () => void; chat?: boolean }) {
  return (
    <div className="min-h-screen bg-white text-ink">
      <nav className="sticky top-0 z-30 flex h-[60px] items-center justify-between border-b border-black/5 bg-white/85 px-8 backdrop-blur">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="h-[22px] w-[22px] rounded-md bg-brand" />
          <span className="text-[15px] font-semibold">Creators.app</span>
        </a>
        <ul className="flex gap-8 text-[13px] text-ink-soft">
          {NAV.map((n) => (
            <li key={n.label}>
              <a href={n.href} className="hover:text-ink">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3 text-[13px]">
          <button onClick={onSignIn} className="font-medium text-ink hover:underline">
            Sign In
          </button>
          <button onClick={onSignIn} className="rounded-lg bg-brand px-4 py-2 font-medium text-white hover:bg-black">
            Join as a Creator
          </button>
        </div>
      </nav>

      <section id="top" className="mx-auto flex max-w-[1100px] flex-col items-center px-6 pb-20 pt-20 text-center">
        <p className="rounded-full bg-[#f3f0ff] px-3.5 py-1 text-[11px] font-medium tracking-wide text-[#5b2ff5]">
          FOR CREATORS WHO WANT TO GET PAID FOR THEIR TIME
        </p>
        <h1 className="mt-6 max-w-[760px] text-[56px] font-bold leading-[1.05] tracking-tight">
          Turn your audience into 1:1 conversations
        </h1>
        <p className="mt-5 max-w-[520px] text-[16px] leading-6 text-ink-soft">
          Get your own page, set your hours and prices, and let fans and brands book video and voice calls with you.
          You stay in control of every request.
        </p>
        <div className="mt-8 flex gap-3">
          <button onClick={onSignIn} className="rounded-xl bg-brand px-6 py-3 text-[14px] font-medium text-white hover:bg-black">
            Get Started
          </button>
          <a
            href="#how"
            className="rounded-xl border border-line bg-white px-6 py-3 text-[14px] font-medium text-ink hover:bg-zinc-50"
          >
            Learn More
          </a>
        </div>
        <div className="page-enter w-full" style={{ animationDelay: '0.15s' }}>
          <HeroVisual />
        </div>
      </section>

      <section id="features" className="bg-[#fafafa] px-6 py-20">
        <div className="mx-auto max-w-[1100px]">
          <Reveal><h2 className="text-center text-[32px] font-bold tracking-tight">Everything you need to take bookings</h2></Reveal>
          <p className="mx-auto mt-3 max-w-[480px] text-center text-[14px] text-ink-soft">
            One simple dashboard for requests, calls, availability and payouts.
          </p>
          <div className="mt-12 grid grid-cols-4 gap-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}><div className="hover-lift h-full rounded-2xl border border-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f0ff] text-[#5b2ff5]">
                  <Icon name={f.icon} size={18} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold">{f.title}</h3>
                <p className="mt-2 text-[13px] leading-5 text-ink-soft">{f.text}</p>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="px-6 py-20">
        <div className="mx-auto max-w-[1100px]">
          <Reveal><h2 className="text-center text-[32px] font-bold tracking-tight">How it works</h2></Reveal>
          <div className="mt-12 grid grid-cols-3 gap-8">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
              <div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-[14px] font-semibold text-white">
                  {s.n}
                </span>
                <h3 className="mt-4 text-[17px] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-5 text-ink-soft">{s.text}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="brands" className="px-6 pb-8">
        <Reveal className="mx-auto max-w-[1100px]">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 items-center gap-10 rounded-3xl bg-[#17171c] p-12 text-white">
          <div>
            <h2 className="text-[30px] font-bold leading-tight tracking-tight">Brands come to you</h2>
            <p className="mt-3 text-[14px] leading-6 text-white/70">
              Brands can book collab calls directly. Turn on your AI agent and it talks to them in your voice, finds out
              budget and timeline, and sends you a summary.
            </p>
          </div>
          <div className="space-y-3">
            {['Zomato wants a collab call', 'Lenskart wants a collab call'].map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-[13px]">
                <Icon name="handshake" size={15} /> {t}
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      <section id="pricing" className="px-6 py-20 text-center">
        <Reveal>
        <h2 className="text-[32px] font-bold tracking-tight">You set the price</h2>
        <p className="mx-auto mt-3 max-w-[460px] text-[14px] text-ink-soft">
          Start with 15, 30 or 60 minute calls and charge what feels right. Change your prices whenever you want.
        </p>
        <button onClick={onSignIn} className="mt-8 rounded-xl bg-brand px-6 py-3 text-[14px] font-medium text-white hover:bg-black">
          Join as a Creator
        </button>
        </Reveal>
      </section>

      {chat && <ChatBot />}

      <footer className="border-t border-line px-8 py-8">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between text-[12px] text-ink-soft">
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-brand" /> Creators.app
          </span>
          <span>© 2026 Creators.app. Demo project.</span>
        </div>
      </footer>
    </div>
  )
}
