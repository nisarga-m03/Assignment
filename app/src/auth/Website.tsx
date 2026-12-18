import { useState } from 'react'
import type { Profile } from './AuthFlow'

const COLORS = [
  { name: 'Purple', value: '#5b2ff5' },
  { name: 'Charcoal', value: '#111111' },
  { name: 'Orange', value: '#ff5a0a' },
  { name: 'Red', value: '#f0361f' },
]

const FONTS = [
  { name: 'Geist', family: '"Geist", "Inter", sans-serif' },
  { name: 'Figtree', family: '"Figtree", "Inter", sans-serif' },
  { name: 'DM Sans', family: '"DM Sans", "Inter", sans-serif' },
  { name: 'Urbanist', family: '"Urbanist", "Inter", sans-serif' },
]

function Preview({ profile, color, font }: { profile: Profile; color: string; font: string }) {
  const name = `${profile.firstName} ${profile.lastName}`.trim() || 'Maya Chen'
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e2e0e6] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#eee] bg-[#f4f3f6] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-zinc-300" />
        <span className="h-2 w-2 rounded-full bg-zinc-300" />
        <span className="h-2 w-2 rounded-full bg-zinc-300" />
        <span className="ml-3 rounded-full bg-white px-3 py-1 text-[11px] text-ink-soft">
          creators.app/{profile.username}
        </span>
      </div>
      <div className="h-[420px] overflow-hidden px-6 pb-6 pt-4" style={{ fontFamily: font }}>
        <div className="flex items-center justify-between text-[10px]">
          <div className="flex gap-4">
            <span className="border-b border-ink pb-1 font-medium">Home</span>
            <span className="text-ink-soft">Exclusive</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Log In</span>
            <span className="rounded-md px-3 py-1 text-white" style={{ background: color }}>
              Join
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[190px_1fr_130px] gap-4">
          {/* profile card */}
          <div>
            <div className="h-[155px] rounded-xl bg-gradient-to-b from-[#f2a07a] via-[#c9657a] to-[#3b2742]" />
            <div className="-mt-6 flex justify-center">
              <div
                className="h-12 w-12 overflow-hidden rounded-full border-2 bg-zinc-200"
                style={{ borderColor: color }}
              >
                {profile.photo && <img src={profile.photo} alt="" className="h-full w-full object-cover" />}
              </div>
            </div>
            <p className="mt-1 text-center text-[11px] font-semibold">{name}</p>
            <p className="mt-1 text-center text-[8px] leading-3 text-ink-soft">
              Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s helping me build a life
              that feels good.
            </p>
            <div className="mt-2 flex gap-2">
              <span className="flex-1 rounded-md py-1.5 text-center text-[8px] text-white" style={{ background: color }}>
                Send Enquiry
              </span>
              <span className="flex-1 rounded-md border border-line py-1.5 text-center text-[8px]">Connect ▾</span>
            </div>
          </div>

          {/* feed */}
          <div>
            <div className="flex gap-1.5 text-[8px]">
              <span className="rounded-full bg-ink px-2.5 py-1 text-white">All</span>
              <span className="rounded-full border border-line px-2.5 py-1">Members Only</span>
              <span className="rounded-full border border-line px-2.5 py-1">Public</span>
            </div>
            <div className="mt-2 grid h-[130px] grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-1">
              <div className="row-span-2 rounded bg-zinc-300" />
              <div className="rounded bg-zinc-300" />
              <div className="rounded bg-zinc-300" />
              <div className="rounded bg-zinc-300" />
              <div className="flex items-center justify-center rounded bg-zinc-600 text-[9px] text-white">+3</div>
            </div>
            <p className="mt-2 text-[8px] font-medium">Sunday market haul + what&apos;s in my studio bag this week</p>
            <p className="mt-2 text-[8px] leading-3 text-ink-soft">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like
              your students&apos; bodies…
            </p>
          </div>

          {/* right rail */}
          <div className="space-y-3">
            <div
              className="rounded-xl p-3 text-white"
              style={{ background: `linear-gradient(135deg, ${color}, #2a1066)` }}
            >
              <p className="text-[6px] uppercase tracking-wider opacity-70">Upcoming event</p>
              <p className="mt-6 text-[10px] font-semibold leading-3">Live Q&amp;A: Building a Slow Morning Routine</p>
            </div>
            {[
              ['Community', '₹199'],
              ['Inner Circle', '₹599'],
            ].map(([t, p]) => (
              <div key={t} className="rounded-lg border border-line p-2 text-[8px]">
                <p className="font-semibold">{t}</p>
                <p className="mt-0.5">
                  {p} <span className="text-ink-soft">/mo</span>
                </p>
                <span className="mt-1.5 block rounded py-1 text-center text-white" style={{ background: color }}>
                  Subscribe
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Website({ profile, onDone }: { profile: Profile; onDone: () => void }) {
  const [color, setColor] = useState(COLORS[0])
  const [font, setFont] = useState(FONTS[0])

  return (
    <div className="min-h-screen bg-white px-10 pb-16 pt-8">
      <h1 className="text-center text-[24px] font-bold text-ink">Here&apos;s your website</h1>
      <p className="mt-1 text-center text-[12px] text-ink-soft">
        Preview and customize the look — you can always change this later.
      </p>

      <div className="mx-auto mt-8 grid max-w-[1120px] grid-cols-[1fr_360px] gap-6">
        <Preview profile={profile} color={color.value} font={font.family} />

        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-[16px] font-semibold">Make it yours</h2>
            <p className="mt-2 text-[12px] text-ink-soft">Pick a look for your site. You can change this anytime.</p>

            <p className="mt-5 text-[12px] text-ink-soft">Color</p>
            <div className="mt-3 flex gap-5">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c)}
                  className="flex flex-col items-center gap-1.5 text-[10px] text-ink-soft"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      color.name === c.name ? 'ring-2 ring-ink ring-offset-2' : ''
                    }`}
                    style={{ background: c.value }}
                  />
                  {c.name}
                </button>
              ))}
            </div>

            <p className="mt-5 text-[12px] text-ink-soft">Font</p>
            <div className="mt-3 flex flex-col gap-2">
              {FONTS.map((f) => (
                <button
                  key={f.name}
                  onClick={() => setFont(f)}
                  className={`flex h-10 items-center gap-3 rounded-lg px-3 text-left text-[12px] ${
                    font.name === f.name
                      ? 'border border-ink bg-[#f1efea]'
                      : 'border border-transparent bg-[#f1efea]'
                  }`}
                  style={{ fontFamily: f.family }}
                >
                  <span className="text-[14px]">Aa</span>
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <ul className="space-y-3 rounded-2xl border border-line bg-white p-6 text-[12px] text-ink-soft shadow-sm">
            <li>▣ Post exclusive content for your subscribers</li>
            <li>▭ Sell memberships &amp; one-off unlocks</li>
            <li>⌁ Replace every other bio link with this one</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1120px] gap-3">
        <button
          onClick={onDone}
          className="rounded-lg px-5 py-3 text-[13px] font-medium text-white"
          style={{ background: color.value }}
        >
          Complete Building the Website
        </button>
        <button onClick={onDone} className="rounded-lg border border-line bg-white px-5 py-3 text-[13px]">
          Skip to Dashboard
        </button>
      </div>
    </div>
  )
}
