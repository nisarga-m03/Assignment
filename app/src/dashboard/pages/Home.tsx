export default function Home({ name }: { name: string }) {
  const bar = (w: string) => <div className="h-2.5 rounded-full bg-[#e8e6df]" style={{ width: w }} />
  return (
    <div className="px-10 pb-12 pt-7">
      <h1 className="text-[22px] font-semibold text-ink">Good afternoon, {name}</h1>
      <p className="mt-2 text-[12px] text-ink-soft">Here&apos;s what&apos;s happening with your page today.</p>
      <div className="mt-6 grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[88px] rounded-2xl border border-line p-4">
            {bar('45%')}
            <div className="mt-3 h-4 w-12 rounded-full bg-[#eeedf1]" />
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {[0, 1].map((i) => (
          <div key={i} className="h-[300px] rounded-2xl border border-line p-5">
            {bar('55%')}
            <div className="mt-4 space-y-3">
              {['85%', '70%', '78%', '60%', '72%'].map((w, k) => (
                <div key={k} className="h-2.5 rounded-full bg-[#eeedf1]" style={{ width: w }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
