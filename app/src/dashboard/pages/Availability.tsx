import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../Icon'
import { Toggle } from '../../components/ui'
import { useStore } from '../store'

type Slot = { start: number; end: number } // minutes from midnight
type Day = { name: string; enabled: boolean; slots: Slot[] }
type Off = { id: number; month: string; range: string; label: string; from: number; to: number }
type Rules = { gap: string; notice: string; ahead: string }

const t = (h: number, m = 0) => h * 60 + m
const fmt = (min: number) => {
  const h24 = Math.floor(min / 60)
  const m = min % 60
  const h = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h}:${String(m).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`
}
const fmtRange = (s: Slot) => `${fmt(s.start)} – ${fmt(s.end)}`

const INITIAL_DAYS: Day[] = [
  { name: 'Monday', enabled: true, slots: [{ start: t(10), end: t(13) }, { start: t(15), end: t(18) }] },
  { name: 'Tuesday', enabled: true, slots: [{ start: t(10), end: t(13) }, { start: t(14), end: t(18) }] },
  { name: 'Wednesday', enabled: true, slots: [{ start: t(10), end: t(18) }] },
  { name: 'Thursday', enabled: true, slots: [{ start: t(11), end: t(13) }, { start: t(14), end: t(18) }] },
  { name: 'Friday', enabled: true, slots: [{ start: t(10), end: t(16) }] },
  { name: 'Saturday', enabled: true, slots: [{ start: t(11), end: t(14) }] },
  { name: 'Sunday', enabled: false, slots: [] },
]

const RECOMMENDED: Rules = { gap: '15 min', notice: '24 hours', ahead: '30 days ahead' }
const TIME_OPTIONS = Array.from({ length: 36 }, (_, i) => t(6) + i * 30) // 6:00 AM .. 11:30 PM

const sameSlots = (a: Slot[], b: Slot[]) => JSON.stringify(a) === JSON.stringify(b)

export type AvailabilityHandle = { dirty: boolean; save: () => void; discard: () => void }

/* ---------- small controls ---------- */

function Check({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border ${
        checked ? 'border-brand bg-brand text-white' : 'border-[#c9c9d1] bg-white'
      }`}
    >
      {checked && <Icon name="check" size={11} strokeWidth={2.6} />}
    </button>
  )
}

function Select({
  value,
  options,
  onChange,
}: {
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <span className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 appearance-none rounded-lg border border-line bg-white pl-3 pr-7 text-[11px] font-medium text-ink outline-none"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <Icon name="chevronDown" size={12} className="pointer-events-none absolute right-2 text-ink-soft" />
    </span>
  )
}

function TimeSelect({
  value,
  onChange,
  taken,
}: {
  value: number
  onChange: (v: number) => void
  taken: (m: number) => boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex h-9 items-center gap-1.5 rounded-lg border bg-white px-2.5 text-[12px] ${
          open ? 'border-ink' : 'border-line'
        }`}
      >
        {fmt(value)} <Icon name="chevronDown" size={11} className="text-ink-soft" />
      </button>
      {open && (
        <div className="absolute left-0 top-10 z-30 max-h-[210px] w-[150px] overflow-auto rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-black/5">
          {TIME_OPTIONS.map((m) => {
            const isTaken = taken(m)
            return (
              <button
                key={m}
                disabled={isTaken}
                onClick={() => {
                  onChange(m)
                  setOpen(false)
                }}
                className={`flex h-8 w-full items-center justify-between rounded-md px-2.5 text-[12px] ${
                  m === value ? 'bg-[#f3f3f5] font-medium' : ''
                } ${isTaken ? 'cursor-not-allowed text-zinc-300' : 'hover:bg-[#f3f3f5]'}`}
              >
                {fmt(m)}
                {isTaken ? <span className="text-[9px]">in use</span> : m === value && <Icon name="check" size={12} />}
              </button>
            )
          })}
          <p className="px-2 pb-1 pt-1.5 text-[9px] text-ink-soft">Times already in your hours are greyed out.</p>
        </div>
      )}
    </div>
  )
}

/* ---------- weekly hours ---------- */

function SlotEditor({
  initial,
  others,
  onSave,
  onCancel,
}: {
  initial: Slot
  others: Slot[]
  onSave: (s: Slot) => void
  onCancel: () => void
}) {
  const [start, setStart] = useState(initial.start)
  const [end, setEnd] = useState(initial.end)
  const taken = (m: number) => others.some((o) => m >= o.start && m < o.end)
  const valid = end > start && !others.some((o) => start < o.end && end > o.start)
  return (
    <div className="flex items-center gap-2 rounded-xl bg-[#f6f6f9] p-1.5">
      <TimeSelect value={start} onChange={setStart} taken={taken} />
      <span className="text-ink-soft">–</span>
      <TimeSelect value={end} onChange={setEnd} taken={(m) => m <= start || taken(m - 1)} />
      <button
        aria-label="Save hours"
        disabled={!valid}
        onClick={() => onSave({ start, end })}
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white disabled:bg-zinc-300"
      >
        <Icon name="check" size={13} strokeWidth={2.4} />
      </button>
      <button aria-label="Cancel" onClick={onCancel} className="flex h-8 w-8 items-center justify-center text-ink-soft">
        <Icon name="x" size={13} />
      </button>
    </div>
  )
}

function CopyPopover({
  days,
  from,
  onClose,
  onApply,
}: {
  days: Day[]
  from: number
  onClose: () => void
  onApply: (targets: number[]) => void
}) {
  const src = days[from]
  const candidates = days.map((d, i) => ({ d, i })).filter(({ i }) => i !== from)
  const matches = (d: Day) => d.enabled && sameSlots(d.slots, src.slots)
  const [picked, setPicked] = useState<number[]>(
    candidates.filter(({ d, i }) => i < 5 && !matches(d)).map(({ i }) => i),
  )
  const same = candidates.filter(({ d }) => matches(d)).map(({ d }) => d.name.slice(0, 3))
  const names = picked.map((i) => days[i].name)
  const label = picked.length === 1 ? `Copy to ${names[0]}` : `Copy to ${picked.length} days`
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && onClose()
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute right-0 top-9 z-30 w-[240px] rounded-xl bg-white p-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.16)] ring-1 ring-black/5"
    >
      <p className="text-[11px] font-semibold text-ink">Copy {src.name}&apos;s hours to</p>
      <p className="mt-1 text-[10px] text-ink-soft">{src.slots.map(fmtRange).join(', ')}</p>
      {same.length > 0 && (
        <p className="mt-2 rounded-md bg-[#f3f3f5] px-2 py-1.5 text-[10px] text-ink-soft">
          {same.join(', ').replace(/, ([^,]*)$/, ' and $1')} already have these hours — nothing to copy there.
        </p>
      )}
      <div className="mt-2.5 space-y-2">
        {candidates.map(({ d, i }) => {
          const disabled = matches(d)
          return (
            <label
              key={d.name}
              className={`flex items-center gap-2 text-[11px] ${disabled ? 'text-zinc-400' : 'text-ink'}`}
            >
              <input
                type="checkbox"
                disabled={disabled}
                checked={disabled || picked.includes(i)}
                onChange={() => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))}
                className="h-3.5 w-3.5 accent-black"
              />
              <span className="flex-1">{d.name}</span>
              {disabled && <span className="text-[9px]">Same hours</span>}
              {!disabled && !d.enabled && <span className="text-[9px] text-ink-soft">Turns it on</span>}
            </label>
          )
        })}
      </div>
      <p className="mt-2 text-[9px] text-ink-soft">Replaces the hours on the days you pick.</p>
      <div className="mt-2.5 flex justify-end gap-2">
        <button onClick={onClose} className="h-8 rounded-lg border border-line px-3 text-[11px] font-medium">
          Cancel
        </button>
        <button
          disabled={picked.length === 0}
          onClick={() => onApply(picked)}
          className="h-8 rounded-lg bg-brand px-3 text-[11px] font-medium text-white disabled:bg-zinc-300"
        >
          {label}
        </button>
      </div>
    </div>
  )
}

function WeeklyHours({ days, setDays }: { days: Day[]; setDays: (d: Day[]) => void }) {
  const [editing, setEditing] = useState<{ day: number; slot: number | 'new' } | null>(null)
  const [copyFrom, setCopyFrom] = useState<number | null>(null)

  const patch = (i: number, p: Partial<Day>) => setDays(days.map((d, k) => (k === i ? { ...d, ...p } : d)))

  return (
    <section className="rounded-2xl border border-line p-6">
      <h2 className="text-[15px] font-semibold text-ink">Weekly hours</h2>
      <p className="mt-1.5 max-w-[500px] text-[11px] leading-4 text-ink-soft">
        Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls
        follow your AI agent&apos;s hours while it&apos;s on.
      </p>

      <div className="mt-4">
        {days.map((d, i) => (
          <div key={d.name} className="relative flex min-h-[54px] items-center gap-3 border-b border-line py-2.5 last:border-b-0">
            <Check
              checked={d.enabled}
              label={`${d.name} available`}
              onChange={() =>
                patch(i, {
                  enabled: !d.enabled,
                  slots: !d.enabled && d.slots.length === 0 ? [{ start: t(10), end: t(18) }] : d.slots,
                })
              }
            />
            <span className={`w-[84px] text-[12px] font-semibold ${d.enabled ? 'text-ink' : 'text-ink-soft'}`}>{d.name}</span>

            <div className="flex flex-1 flex-wrap items-center gap-2">
              {!d.enabled && <span className="text-[11px] text-ink-soft">Unavailable</span>}
              {d.enabled &&
                d.slots.map((s, k) =>
                  editing?.day === i && editing.slot === k ? (
                    <SlotEditor
                      key={k}
                      initial={s}
                      others={d.slots.filter((_, x) => x !== k)}
                      onCancel={() => setEditing(null)}
                      onSave={(ns) => {
                        patch(i, { slots: d.slots.map((x, y) => (y === k ? ns : x)).sort((a, b) => a.start - b.start) })
                        setEditing(null)
                      }}
                    />
                  ) : (
                    <button
                      key={k}
                      onClick={() => setEditing({ day: i, slot: k })}
                      className="h-9 rounded-lg border border-line bg-white px-3 text-[12px] text-ink hover:border-[#bdbdc6]"
                    >
                      {fmtRange(s)}
                    </button>
                  ),
                )}
              {d.enabled && editing?.day === i && editing.slot === 'new' && (
                <SlotEditor
                  initial={{
                    start: d.slots.length ? d.slots[d.slots.length - 1].end + 60 : t(10),
                    end: d.slots.length ? d.slots[d.slots.length - 1].end + 120 : t(18),
                  }}
                  others={d.slots}
                  onCancel={() => setEditing(null)}
                  onSave={(ns) => {
                    patch(i, { slots: [...d.slots, ns].sort((a, b) => a.start - b.start) })
                    setEditing(null)
                  }}
                />
              )}
              {d.enabled && !(editing?.day === i && editing.slot === 'new') && (
                <button
                  aria-label={`Add hours on ${d.name}`}
                  onClick={() => setEditing({ day: i, slot: 'new' })}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-ink-soft hover:text-ink"
                >
                  <Icon name="plus" size={13} />
                </button>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setCopyFrom(copyFrom === i ? null : i)}
                disabled={!d.enabled}
                className={`text-[11px] ${copyFrom === i ? 'font-semibold text-ink' : 'text-ink-soft'} disabled:opacity-60`}
              >
                Copy
              </button>
              {copyFrom === i && (
                <CopyPopover
                  days={days}
                  from={i}
                  onClose={() => setCopyFrom(null)}
                  onApply={(targets) => {
                    setDays(
                      days.map((x, k) =>
                        targets.includes(k) ? { ...x, enabled: true, slots: d.slots.map((s) => ({ ...s })) } : x,
                      ),
                    )
                    setCopyFrom(null)
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 flex gap-2 rounded-xl bg-[#f6f6f9] p-3.5 text-[11px] leading-4 text-ink-soft">
        <Icon name="shield" size={13} className="mt-0.5 shrink-0" />
        Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs
        your approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  )
}

/* ---------- unavailable days ---------- */

const BOOKED = [
  { name: 'Ananya Rao', day: 21, when: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { name: 'Mamaearth', day: 22, when: 'Thu, Oct 22 · 2:00 PM · Video' },
]

function UnavailableModal({
  blocked,
  onClose,
  onAdd,
}: {
  blocked: number[]
  onClose: () => void
  onAdd: (from: number, to: number, note: string) => void
}) {
  const [from, setFrom] = useState<number | null>(null)
  const [to, setTo] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const lead = 3 // Oct 1, 2026 is a Thursday (Mon-first grid => 3 blanks)
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)

  const disabled = (d: number) => d <= 11 || blocked.includes(d)
  const pick = (d: number) => {
    if (disabled(d)) return
    if (from === null || (from !== null && to !== null)) {
      setFrom(d)
      setTo(null)
    } else if (d < from) {
      setTo(from)
      setFrom(d)
    } else if (d === from) {
      setTo(d)
    } else {
      // don't allow ranges crossing a blocked day
      const crosses = blocked.some((b) => b > from && b < d)
      if (crosses) {
        setFrom(d)
        setTo(null)
      } else setTo(d)
    }
  }
  const lo = from ?? 0
  const hi = to ?? from ?? 0
  const inRange = (d: number) => from !== null && d >= lo && d <= hi
  const dow = (d: number) => ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'][(d - 1) % 7]
  const count = from === null ? 0 : hi - lo + 1
  const conflicts = BOOKED.filter((b) => from !== null && b.day >= lo && b.day <= hi)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-black/35 p-6 pt-[6vh]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-[430px] rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-ink">Add unavailable days</h2>
            <p className="mt-1 text-[11px] text-ink-soft">Pick the days you&apos;re not available. No one can book you on these days.</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-ink-soft">
            <Icon name="x" size={14} />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-line p-3">
          <div className="flex items-center justify-between px-1">
            <Icon name="chevronLeft" size={14} className="text-ink-soft" />
            <span className="text-[12px] font-semibold">October 2026</span>
            <Icon name="chevron" size={14} className="text-ink-soft" />
          </div>
          <div className="mt-2 grid grid-cols-7 text-center text-[10px] text-ink-soft">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((x) => (
              <span key={x} className="py-1.5">
                {x}
              </span>
            ))}
            {cells.map((d, i) =>
              d === null ? (
                <span key={i} />
              ) : (
                <button
                  key={i}
                  disabled={disabled(d)}
                  onClick={() => pick(d)}
                  className={`mx-auto my-0.5 flex h-8 w-full items-center justify-center text-[12px] ${
                    d === from || d === to || (from !== null && to === null && d === from)
                      ? 'rounded-md bg-brand font-semibold text-white'
                      : inRange(d)
                        ? 'bg-[#e8e8ed] text-ink'
                        : disabled(d)
                          ? 'text-zinc-300'
                          : 'text-ink hover:bg-[#f3f3f5]'
                  }`}
                >
                  {d}
                </button>
              ),
            )}
          </div>
          <p className="mt-1 px-1 text-[9px] text-ink-soft">Oct 15–18 is already unavailable (Travelling)</p>
        </div>

        {from !== null && (
          <p className="mt-3 flex items-center gap-2 rounded-lg bg-[#f3f3f5] px-3 py-2 text-[11px] text-ink">
            <Icon name="calendar" size={12} />
            {dow(lo)}, Oct {lo}
            {hi !== lo && ` – ${dow(hi)}, Oct ${hi}`} · {count} day{count > 1 ? 's' : ''} unavailable
          </p>
        )}

        <p className="mt-4 text-[11px] font-medium text-ink">Note for yourself (optional)</p>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Goa shoot"
          className="mt-1.5 h-10 w-full rounded-lg border border-line px-3 text-[12px] outline-none focus:border-ink"
        />

        {conflicts.length > 0 && (
          <div className="mt-3 rounded-xl bg-[#fff2e1] p-3.5 text-[11px] text-[#8a4b06]">
            <p className="flex items-center gap-1.5 font-semibold">
              <Icon name="warn" size={12} /> {conflicts.length} booked call{conflicts.length > 1 ? 's' : ''} fall on these
              days
            </p>
            {conflicts.map((c) => (
              <p key={c.name} className="mt-1.5">
                <span className="font-semibold text-ink">{c.name}</span> {c.when}
              </p>
            ))}
            <p className="mt-2 leading-4">
              These calls stay booked. If you can&apos;t make one, cancel it from Upcoming — they&apos;ll get your
              booking link to pick another time.
            </p>
          </div>
        )}

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="h-9 rounded-lg border border-line px-4 text-[12px] font-medium">
            Cancel
          </button>
          <button
            disabled={from === null}
            onClick={() => from !== null && onAdd(lo, hi, note.trim())}
            className="h-9 rounded-lg bg-brand px-4 text-[12px] font-medium text-white disabled:bg-zinc-300"
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- confirm modal (unsaved changes) ---------- */

export function UnsavedModal({
  variant,
  onDiscard,
  onSave,
  onStay,
}: {
  variant: 'leave' | 'tab'
  onDiscard: () => void
  onSave: () => void
  onStay: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-6">
      <div role="dialog" aria-modal="true" className="w-[340px] rounded-2xl bg-white p-5 shadow-2xl">
        <h2 className="text-[14px] font-semibold text-ink">Save changes to availability?</h2>
        <p className="mt-2 text-[11px] leading-4 text-ink-soft">
          {variant === 'leave'
            ? "You changed your weekly hours. If you leave now, these changes won't be saved."
            : "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={onDiscard} className="h-9 rounded-lg border border-line text-[12px] font-medium">
            Discard
          </button>
          <button onClick={onSave} className="h-9 rounded-lg bg-brand text-[12px] font-medium text-white">
            {variant === 'leave' ? 'Save and leave' : 'Save availability'}
          </button>
        </div>
        <button onClick={onStay} className="mt-3 w-full text-center text-[11px] font-medium text-ink">
          {variant === 'leave' ? 'Keep editing' : 'Stay on Availability'}
        </button>
      </div>
    </div>
  )
}

/* ---------- pricing tab ---------- */

function Pricing() {
  const [prices, setPrices] = useState({ v15: '800', v30: '1500', v60: '2500', a15: '600', a30: '1000' })
  const field = (key: keyof typeof prices, label: string) => (
    <label className="flex items-center justify-between border-b border-line py-3 text-[12px] last:border-b-0">
      <span className="font-medium text-ink">{label}</span>
      <span className="flex h-9 w-[120px] items-center rounded-lg border border-line px-3 focus-within:border-ink">
        <span className="text-ink-soft">₹</span>
        <input
          value={prices[key]}
          inputMode="numeric"
          onChange={(e) => setPrices({ ...prices, [key]: e.target.value.replace(/\D/g, '') })}
          className="w-full bg-transparent pl-1 text-right outline-none"
        />
      </span>
    </label>
  )
  return (
    <div className="grid grid-cols-2 gap-4">
      <section className="rounded-2xl border border-line p-6">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold">
          <Icon name="video" size={15} /> Video calls
        </h2>
        <p className="mt-1 text-[11px] text-ink-soft">What fans pay for a video call.</p>
        <div className="mt-3">
          {field('v15', '15 min')}
          {field('v30', '30 min')}
          {field('v60', '60 min')}
        </div>
      </section>
      <section className="rounded-2xl border border-line p-6">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold">
          <Icon name="phone" size={15} /> Voice calls
        </h2>
        <p className="mt-1 text-[11px] text-ink-soft">What fans pay for a voice call.</p>
        <div className="mt-3">
          {field('a15', '15 min')}
          {field('a30', '30 min')}
        </div>
      </section>
    </div>
  )
}

/* ---------- page ---------- */

export default function Availability({
  onBack,
  onHandle,
  onFirstSave,
  username,
}: {
  username: string
  onBack: () => void
  onHandle: (h: AvailabilityHandle) => void
  onFirstSave: () => void
}) {
  const { pushToast, aiOn, toggleAi } = useStore()
  const [tab, setTab] = useState<'Availability' | 'Pricing'>('Availability')
  const [days, setDays] = useState(INITIAL_DAYS)
  const [rules, setRules] = useState(RECOMMENDED)
  const [offs, setOffs] = useState<Off[]>([
    { id: 1, month: 'OCT', range: '15–18', label: 'Travelling', from: 15, to: 18 },
  ])
  const [saved, setSaved] = useState(() => JSON.stringify({ d: INITIAL_DAYS, r: RECOMMENDED }))
  const [saving, setSaving] = useState(false)
  const [modal, setModal] = useState<null | 'off' | 'leave' | 'tab'>(null)

  const snapshot = useMemo(() => JSON.stringify({ d: days, r: rules }), [days, rules])
  const dirty = snapshot !== saved

  const save = () => {
    if (saving) return
    setSaving(true)
    setTimeout(() => {
      setSaved(snapshot)
      setSaving(false)
      pushToast('Availability saved · Your booked calls stay as they are')
      onFirstSave()
    }, 900)
  }
  const discard = () => {
    const prev = JSON.parse(saved) as { d: Day[]; r: Rules }
    setDays(prev.d)
    setRules(prev.r)
  }

  // expose dirty/save to the shell so sidebar navigation can warn too
  const saveRef = useRef(save)
  saveRef.current = save
  const discardRef = useRef(discard)
  discardRef.current = discard
  useEffect(() => {
    onHandle({ dirty, save: () => saveRef.current(), discard: () => discardRef.current() })
  }, [dirty, onHandle])

  const blocked = offs.flatMap((o) => Array.from({ length: o.to - o.from + 1 }, (_, i) => o.from + i))

  const requestBack = () => (dirty ? setModal('leave') : onBack())
  const requestTab = (next: 'Availability' | 'Pricing') => {
    if (next === tab) return
    if (tab === 'Availability' && dirty) setModal('tab')
    else setTab(next)
  }

  return (
    <div className="mx-auto max-w-[1180px] px-10 pb-28 pt-7">
      <button onClick={requestBack} className="flex items-center gap-1.5 text-[11px] text-ink-soft hover:text-ink">
        <Icon name="arrowLeft" size={12} /> Bookings
      </button>

      <header className="mt-4 flex items-start justify-between">
        <div>
          <h1 className="text-[26px] font-semibold text-ink">Availability &amp; pricing</h1>
          <p className="mt-1 text-[12px] text-ink-soft">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-3.5 text-[11px] font-medium">
            <Icon name="globe" size={12} /> Asia/Kolkata (IST) <Icon name="chevronDown" size={12} />
          </button>
          <button
            onClick={save}
            disabled={!dirty || saving}
            className={`h-10 rounded-xl px-4 text-[12px] font-medium ${
              saving ? 'bg-[#3a3a42] text-white' : 'bg-brand text-white disabled:bg-[#e7e7ea] disabled:text-[#a1a1a8]'
            }`}
          >
            {saving ? 'Saving…' : 'Save availability'}
          </button>
        </div>
      </header>

      <div className="mt-5 inline-flex rounded-xl border border-line bg-[#f7f7fa] p-0.5 text-[11px]">
        {(['Availability', 'Pricing'] as const).map((x) => (
          <button
            key={x}
            onClick={() => requestTab(x)}
            className={`flex h-8 items-center gap-1.5 rounded-lg px-3.5 font-medium ${
              tab === x ? 'bg-brand text-white' : 'text-ink-soft'
            }`}
          >
            <Icon name={x === 'Availability' ? 'calendar' : 'rupee'} size={12} /> {x}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {tab === 'Pricing' ? (
          <Pricing />
        ) : (
          <div className="grid grid-cols-[1fr_330px] gap-5">
            <WeeklyHours days={days} setDays={setDays} />

            <div className="space-y-4">
              <section className="rounded-2xl border border-line p-5">
                <h3 className="text-[13px] font-semibold">Unavailable days</h3>
                <p className="mt-1.5 text-[10px] leading-4 text-ink-soft">
                  No one can book you on these days. If your AI agent is on, it still takes brand calls.
                </p>
                {offs.map((o) => (
                  <div key={o.id} className="mt-3 flex items-center gap-3 rounded-xl bg-[#f3f3f5] px-3 py-2.5">
                    <div className="text-center leading-3">
                      <p className="text-[8px] text-ink-soft">{o.month}</p>
                      <p className="text-[12px] font-semibold">{o.range}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-semibold">{o.label}</p>
                      <p className="text-[10px] text-ink-soft">Unavailable all day</p>
                    </div>
                    <button
                      aria-label="Remove"
                      onClick={() => setOffs(offs.filter((x) => x.id !== o.id))}
                      className="text-ink-soft"
                    >
                      <Icon name="x" size={12} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setModal('off')}
                  className="mt-3 h-9 w-full rounded-lg border border-line text-[11px] font-medium"
                >
                  Add unavailable days
                </button>
              </section>

              <section className="rounded-2xl border border-line p-5">
                <h3 className="text-[13px] font-semibold">Booking rules</h3>
                <p className="mt-1.5 text-[10px] text-ink-soft">Recommended settings — most creators keep these.</p>
                <div className="mt-3 space-y-3 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span>Break between calls</span>
                    <Select
                      value={rules.gap}
                      options={['0 min', '5 min', '10 min', '15 min', '30 min']}
                      onChange={(v) => setRules({ ...rules, gap: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Notice before a booking</span>
                    <Select
                      value={rules.notice}
                      options={['1 hour', '2 hours', '6 hours', '12 hours', '24 hours', '48 hours']}
                      onChange={(v) => setRules({ ...rules, notice: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Book up to</span>
                    <Select
                      value={rules.ahead}
                      options={['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead']}
                      onChange={(v) => setRules({ ...rules, ahead: v })}
                    />
                  </div>
                </div>
                <button onClick={() => setRules(RECOMMENDED)} className="mt-3 text-[10px] font-semibold text-ink">
                  Reset to recommended
                </button>
              </section>

              <section className="rounded-2xl border border-line p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[13px] font-semibold">AI agent for brand calls</h3>
                    <p className="mt-1.5 text-[10px] leading-4 text-ink-soft">
                      Your AI agent talks to brands in your voice, finds out budget and timeline, and sends you a
                      summary. Optional.
                    </p>
                  </div>
                  <Toggle on={aiOn} onChange={toggleAi} label="AI agent for brand calls" />
                </div>
                <p className="mt-2.5 text-[10px] font-semibold text-ink">{aiOn ? 'On — taking brand calls' : 'Off'}</p>
              </section>

              <section className="rounded-2xl border border-line p-5">
                <h3 className="text-[13px] font-semibold">Barter collaborations</h3>
                <p className="mt-1.5 text-[10px] leading-4 text-ink-soft">
                  Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram
                  follower count.
                </p>
                <p className="mt-2.5 flex items-center gap-2 text-[10px] font-semibold text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" /> Available to you — under 10,000 Instagram
                  followers
                </p>
                <p className="mt-2 text-[10px] leading-4 text-ink-soft">
                  AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.
                </p>
              </section>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-5 right-6 z-30 flex items-center gap-3 rounded-full bg-white py-2 pl-4 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
        <Icon name="globe" size={13} className="text-ink-soft" />
        <div className="leading-3">
          <p className="text-[8px] text-ink-soft">Your booking page</p>
          <p className="text-[10px] font-semibold text-ink">creator.link/{username}</p>
        </div>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(`creator.link/${username}`).catch(() => {})
            pushToast('Booking link copied')
          }}
          className="h-8 rounded-full border border-line px-3 text-[10px] font-medium"
        >
          Copy
        </button>
        <button className="flex h-8 items-center gap-1 rounded-full bg-brand px-3 text-[10px] font-medium text-white">
          <Icon name="arrowUpRight" size={10} /> Open
        </button>
      </div>

      {modal === 'off' && (
        <UnavailableModal
          blocked={blocked}
          onClose={() => setModal(null)}
          onAdd={(from, to, note) => {
            setOffs([
              ...offs,
              {
                id: Date.now(),
                month: 'OCT',
                range: from === to ? String(from) : `${from}–${to}`,
                label: note || 'Unavailable',
                from,
                to,
              },
            ])
            setModal(null)
            pushToast('Unavailable days added')
          }}
        />
      )}
      {(modal === 'leave' || modal === 'tab') && (
        <UnsavedModal
          variant={modal}
          onStay={() => setModal(null)}
          onDiscard={() => {
            discard()
            setModal(null)
            if (modal === 'leave') onBack()
            else setTab('Pricing')
          }}
          onSave={() => {
            save()
            setModal(null)
            if (modal === 'leave') setTimeout(onBack, 950)
            else setTimeout(() => setTab('Pricing'), 950)
          }}
        />
      )}
    </div>
  )
}
