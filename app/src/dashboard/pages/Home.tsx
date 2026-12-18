import Icon from '../Icon'
import { rupees, useStore } from '../store'

function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="hover-lift rounded-2xl border border-line p-4">
      <p className="text-[11px] text-ink-soft">{label}</p>
      <p className="mt-2 text-[22px] font-semibold text-ink">{value}</p>
      <p className="mt-1 text-[10px] text-ink-soft">{hint}</p>
    </div>
  )
}

function Avatar({ name }: { name: string }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eceaf2] text-[12px] font-medium text-ink">
      {name[0]}
    </span>
  )
}

export default function Home({
  name,
  username,
  onOpenBookings,
}: {
  name: string
  username: string
  onOpenBookings: () => void
}) {
  const { requests, upcoming, pushToast } = useStore()
  const earnings = upcoming.reduce((sum, u) => sum + u.price, 0)
  const link = `creators.app/${username}`

  return (
    <div className="mx-auto max-w-[1180px] px-10 pb-12 pt-7">
      <h1 className="text-[22px] font-semibold text-ink">Good afternoon, {name}</h1>
      <p className="mt-2 text-[12px] text-ink-soft">Here&apos;s what&apos;s happening with your page today.</p>

      <div className="mt-6 grid grid-cols-4 gap-4">
        <StatCard label="Pending requests" value={String(requests.length)} hint="Waiting for your response" />
        <StatCard label="Upcoming calls" value={String(upcoming.length)} hint="Confirmed and scheduled" />
        <StatCard label="Booked earnings" value={rupees(earnings)} hint="From upcoming calls" />
        <StatCard label="Page visits" value="1,284" hint="+12 from last week" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <section className="rounded-2xl border border-line p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-ink">Needs your response</h2>
            <button onClick={onOpenBookings} className="flex items-center gap-1 text-[11px] font-medium text-ink">
              Open Bookings <Icon name="chevron" size={11} />
            </button>
          </div>
          <div className="mt-3 divide-y divide-line">
            {requests.length === 0 && <p className="py-6 text-center text-[12px] text-ink-soft">You&apos;re all caught up.</p>}
            {requests.map((r) => (
              <div key={r.id} className="flex items-center gap-3 py-3">
                <Avatar name={r.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-ink">{r.name}</p>
                  <p className="truncate text-[10px] text-ink-soft">
                    {r.mode} · {r.mins} min · {r.when}
                  </p>
                </div>
                <span className="text-[12px] font-semibold text-ink">{rupees(r.price)}</span>
                <button onClick={onOpenBookings} className="h-8 rounded-lg border border-line px-3 text-[11px] font-medium">
                  Review
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-ink">Upcoming calls</h2>
            <button onClick={onOpenBookings} className="flex items-center gap-1 text-[11px] font-medium text-ink">
              View all <Icon name="chevron" size={11} />
            </button>
          </div>
          <div className="mt-3 divide-y divide-line">
            {upcoming.length === 0 && <p className="py-6 text-center text-[12px] text-ink-soft">No upcoming calls.</p>}
            {upcoming.map((u) => (
              <div key={u.id} className="flex items-center gap-3 py-3">
                <div
                  className={`flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-lg ${
                    u.dow === 'TODAY' ? 'bg-brand text-white' : 'bg-[#f3f3f5] text-ink'
                  }`}
                >
                  <span className="text-[7px] font-medium tracking-wider opacity-70">{u.dow}</span>
                  <span className="text-[14px] font-semibold leading-4">{u.day}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-ink">{u.name}</p>
                  <p className="truncate text-[10px] text-ink-soft">
                    {u.time} · {u.mode} · {u.mins} min
                  </p>
                </div>
                <span className="text-[12px] font-semibold text-ink">{rupees(u.price)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-4 flex items-center gap-4 rounded-2xl border border-line p-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f3f5]">
          <Icon name="link" size={16} />
        </span>
        <div className="flex-1">
          <h2 className="text-[14px] font-semibold text-ink">Your page is live</h2>
          <p className="mt-0.5 text-[11px] text-ink-soft">Share it so fans can follow you and book a call.</p>
        </div>
        <span className="rounded-lg bg-[#f3f3f5] px-3 py-2 text-[11px] text-ink">{link}</span>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(link).catch(() => {})
            pushToast('Link copied')
          }}
          className="h-9 rounded-lg bg-brand px-4 text-[12px] font-medium text-white"
        >
          Copy link
        </button>
      </section>
    </div>
  )
}
