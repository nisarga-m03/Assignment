# Creators.app — Login & Bookings flows

A front-end implementation of the **login / sign-up flow** and the **Bookings dashboard** from the Figma design
for the Full Stack Developer assignment. Built with **React 19 + TypeScript + Tailwind CSS v4 (Vite)**.

There is no backend: all data is mocked in memory, so the whole flow can be exercised in the browser.

Live demo: https://assignment-fde.vercel.app

See the [walkthrough](docs/walkthrough.md) for step-by-step instructions and the features added beyond the design.

## Getting started

Requires Node.js 20+.

```bash
cd app
npm install
npm run dev        # http://localhost:5173
```

Other scripts (run inside `app/`):

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the Vite dev server             |
| `npm run build`     | Type-check, then produce `dist/`      |
| `npm run typecheck` | Type-check only                       |
| `npm run preview`   | Serve the production build locally    |

## Trying it out

Everything is mocked. Use these values:

| What                       | Value                                                        |
| -------------------------- | ------------------------------------------------------------ |
| Existing account email     | `nisarga@example.com` (asks for a password)                    |
| Password for that account  | `Nisarga@1234`                                                 |
| Any other email            | Treated as a new account (create password, OTP, profile)     |
| OTP code                   | `123456`                                                     |
| Usernames already taken    | `nisarga`, `admin`, `creator` (shows the "Try:" suggestions)   |
| Photo upload               | PNG or JPG under 5 MB, then crop. Other files show an error  |

Shortcut: open `http://localhost:5173/?stage=dashboard` to skip straight to the dashboard.

## What's built

### Login flow
- Marketing landing page → email entry (also phone, Google, Apple options)
- Existing user: password step with the "Incorrect password" error and recovery
- New user: create-password step with live validation
- Password recovery: reset-link request and "Check your inbox" confirmation
- OTP verification: six boxes with paste support, auto-advance, and the error state
- Profile step: photo upload with **crop & zoom modal** and an **"Upload failed / Try Again"** state,
  first/last name, username availability check with suggestions
- "Here's your website" step with theme colour and font previews

### Bookings dashboard
- Sidebar shell with sign-out, a Home overview, and the first-time **Bookings intro** ("Set up bookings")
- **Calls** page: stats, Brands / Fans tabs, requests that need a response, upcoming calls, next-call card
- Request **details side panel**
- **Decline modal** (reason, message with counter, optional booking link, refund note) with an Undo toast
- **Cancel all upcoming calls** from the upcoming-list menu
- **Call-time notifications**: "starts in 10 min" and "call started", with matching Join states
  (use the *Demo* pill at the bottom of the screen to switch states)
- **Availability & pricing**: weekly hours with inline editing, Copy-to-days popover, unavailable days
  (range picker with a booked-calls warning), booking rules, Pricing tab
- **Remaining sidebar pages** (mock data, fully interactive): Messages (chat threads), Analytics (range toggle and charts),
  Brands & Work (accept / decline), DM Automation (keyword rules), Scheduling Posts, Wallet & Earnings (withdraw),
  and Learn & Earn (course progress)
- **AI agent toggle** (optional step): switch it on from the Bookings intro, the Calls page or Availability & pricing;
  the state is shared across those screens and the Brands page
- **Chat assistant**: a floating Chat button (landing page and dashboard) with predetermined questions about bookings,
  availability, refunds, the AI agent and payouts; typed questions are matched to the same answers
- **Unsaved-changes modals** when leaving Availability or switching to Pricing, plus the save / saving / saved states

## Project structure

```
.
├── app/
│   └── src/
│       ├── auth/           # Landing, AuthFlow (step machine), PhotoCropper, Website
│       ├── components/     # Shared UI: Button, TextField, PasswordField, Modal, ...
│       ├── dashboard/
│       │   ├── pages/      # Home, BookingsIntro, Calls, Availability, More (other sidebar pages)
│       │   ├── Shell.tsx   # Sidebar, toasts, notifications, demo controls
│       │   ├── store.tsx   # Mock data + actions (React context)
│       │   └── Dashboard.tsx
│       ├── App.tsx         # Landing → website → dashboard
│       └── index.css       # Tailwind import and design tokens
└── docs/figma-notes.md     # Notes taken from the Figma frames and UX notes
```

## Notes and decisions

- **Design fidelity** was the priority: copy, spacing, and states were taken from the Figma frames and their
  green UX notes (see `docs/figma-notes.md`).
- Motion is added on top of the designs without changing them: button hover and press feedback, focus rings, popup and
  side-panel transitions, page fades, card hover lifts and scroll reveals on the landing page. It respects
  `prefers-reduced-motion`.
- Where the Figma frames disagree, the most complete version was followed. For example, the Brands / Fans
  tabs and the stats row appear in some Bookings frames but not others, so they are included.
- The **Pricing** tab has no design in Figma, so it is a simple placeholder with price fields.
- Your sign-in is remembered in the browser (localStorage) until you click Sign out. Dashboard data (requests, availability, messages) is in-memory only and resets on refresh.

## License

[MIT](LICENSE)
