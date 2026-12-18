const PATHS: Record<string, string> = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  message: 'M4 5h16v11H9l-5 4z',
  chart: 'M5 20V10M12 20V4M19 20v-7',
  handshake: 'M3 12l5-5 4 3 4-3 5 5-8 8z',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5',
  wallet: 'M4 7h15v12H4zM4 7l12-3v3M15 13h2',
  book: 'M4 5h7v15H4zM13 5h7v15h-7z',
  chevron: 'M9 6l6 6-6 6',
  chevronDown: 'M6 9l6 6 6-6',
  chevronUp: 'M6 15l6-6 6 6',
  chevronLeft: 'M15 6l-6 6 6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  arrowUpRight: 'M7 17L17 7M8 7h9v9',
  video: 'M3 7h12v10H3zM15 11l6-3v8l-6-3',
  phone: 'M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  check: 'M5 12l5 5 9-10',
  x: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
  sparkle: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  link: 'M10 14a4 4 0 005 0l3-3a4 4 0 00-5-5l-1 1M14 10a4 4 0 00-5 0l-3 3a4 4 0 005 5l1-1',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  warn: 'M12 3L2 21h20zM12 10v5M12 18v.5',
  bell: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 20h4',
  broadcast: 'M12 12h.01M8 8a5.7 5.7 0 000 8M16 8a5.7 5.7 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  rupee: 'M7 5h10M7 9h10M7 5c6 0 6 8-1 8H7l8 7',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-4 4-6 8-6s8 2 8 6',
}

export default function Icon({
  name,
  size = 16,
  className = '',
  strokeWidth = 1.6,
}: {
  name: keyof typeof PATHS | string
  size?: number
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={PATHS[name] ?? PATHS.dots} />
    </svg>
  )
}
