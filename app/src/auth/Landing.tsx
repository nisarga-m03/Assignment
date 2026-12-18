export default function Landing({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <nav className="flex h-[52px] items-center justify-between border-b border-black/5 bg-[#f6f6f6] px-6">
        <div className="h-4 w-[110px] rounded-sm bg-zinc-300" />
        <ul className="flex gap-6 text-[12px] text-ink-soft">
          <li>Nav 1</li>
          <li>Nav 2</li>
          <li>Nav 3</li>
          <li>Nav 4</li>
        </ul>
        <div className="flex items-center gap-3 text-[12px]">
          <button onClick={onSignIn} className="text-ink hover:underline">
            Sign In
          </button>
          <button
            onClick={onSignIn}
            className="rounded-md bg-brand px-3 py-1.5 font-medium text-white"
          >
            Join as a Creator
          </button>
        </div>
      </nav>

      <section className="mx-auto flex max-w-[1440px] flex-col items-center gap-5 px-6 pb-24 pt-24 text-center">
        <p className="text-[10px] uppercase tracking-[0.12em] text-zinc-400">
          Placeholder eyebrow text
        </p>
        <h1 className="max-w-[640px] text-[48px] font-bold leading-[1.1] text-ink">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[420px] text-[14px] leading-5 text-ink-soft">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onSignIn}
            className="rounded-md bg-ink px-5 py-2 text-[13px] font-medium text-white"
          >
            Get Started
          </button>
          <button className="rounded-md border border-line bg-white px-5 py-2 text-[13px] text-ink">
            Learn More
          </button>
        </div>
        <div className="mt-6 flex h-[360px] w-full max-w-[720px] items-center justify-center bg-zinc-200 text-[10px] uppercase tracking-wide text-zinc-500">
          Image placeholder
        </div>
      </section>
    </div>
  )
}
