import Icon from '../Icon'
import { Toggle } from '../../components/ui'
import { useStore } from '../store'

export default function BookingsIntro({ onSetup }: { onSetup: () => void }) {
  const { aiOn, toggleAi } = useStore()
  return (
    <div className="px-10 pb-12 pt-10">
      <h1 className="text-[26px] font-semibold text-ink">Bookings</h1>
      <p className="mt-1 text-[13px] text-ink-soft">Get booked for 1:1 calls by fans and brands.</p>

      <section className="relative mt-5 overflow-hidden rounded-[22px] bg-[#17171c] px-10 py-12 text-white">
        <div className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-white/5" />
        <div className="pointer-events-none absolute -right-8 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-white/5" />
        <div className="relative max-w-[600px]">
          <p className="text-[11px] font-medium tracking-[0.14em] text-white/55">BOOKINGS · 1:1 CALLS</p>
          <h2 className="mt-4 text-[36px] font-semibold leading-[1.15]">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="mt-5 text-[14px] leading-6 text-white/65">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and
            prices — and approve every request.
          </p>
          <button
            onClick={onSetup}
            className="mt-6 flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-medium text-ink"
          >
            Set up bookings <Icon name="arrowUpRight" size={13} />
          </button>
          <p className="mt-5 text-[11px] text-white/45">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>

        <div className="absolute right-14 top-1/2 hidden w-[230px] -translate-y-1/2 rotate-[-4deg] rounded-2xl bg-white p-4 text-ink shadow-2xl xl:block">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f1f1f4] text-[9px]">P</span>
              <div>
                <p className="text-[11px] font-semibold">Priya Sharma</p>
                <p className="text-[9px] text-ink-soft">Video · 30 min · Thu 4:00 PM</p>
              </div>
            </div>
            <span className="text-[12px] font-semibold">₹1,500</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <span className="rounded-lg border border-line py-1.5 text-center text-[10px]">Decline</span>
            <span className="rounded-lg bg-brand py-1.5 text-center text-[10px] text-white">Accept</span>
          </div>
        </div>
        <span className="absolute bottom-24 right-16 hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-ink shadow-lg xl:flex">
          <Icon name="handshake" size={12} /> Nike wants a collab call
        </span>
      </section>

      <section className="mt-4 overflow-hidden rounded-2xl border border-line">
        <div className="flex items-center justify-between border-b border-line px-6 py-3 text-[11px] font-medium tracking-wider text-ink-soft">
          <span>GET STARTED · 2 STEPS + 2 s OPTIONAL</span>
          <span className="flex items-center gap-2 font-normal">
            <span className="h-[2px] w-4 bg-zinc-200" />
            <span className={`h-[2px] w-4 ${aiOn ? 'bg-brand' : 'bg-zinc-200'}`} />
            {aiOn ? 1 : 0} of 2 done
          </span>
        </div>
        <div className="grid grid-cols-2">
          <div className="border-r border-line p-6">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f1f1f4] text-[11px] font-medium">1</span>
            <h3 className="mt-3 text-[15px] font-semibold">Set your hours &amp; prices</h3>
            <p className="mt-1.5 text-[13px] text-ink-soft">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <button
              onClick={onSetup}
              className="mt-5 flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-[12px] font-medium text-white"
            >
              <Icon name="calendar" size={13} /> Set hours &amp; prices
            </button>
          </div>
          <div className="p-6">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f1f1f4] text-[11px] font-medium">2</span>
            <h3 className="mt-3 flex items-center gap-2 text-[15px] font-semibold">
              Let AI take brand calls
              <span className="rounded-full bg-[#f1f1f4] px-2 py-0.5 text-[10px] font-medium text-ink-soft">Optional</span>
            </h3>
            <p className="mt-1.5 text-[13px] text-ink-soft">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Toggle on={aiOn} onChange={toggleAi} label="Let AI take brand calls" />
              <span className="text-[12px] font-medium text-ink">{aiOn ? 'AI agent is on' : 'Turn on AI agent'}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
