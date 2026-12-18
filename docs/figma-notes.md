# Figma notes (Assignment file)

Source: Figma "Assignment" (view-only). Frames are 1440 wide. Assignment email: build the **login and booking flows**, frontend-focused, graded on **how closely it matches the design**. AI tools allowed. No deploy needed (user decision). Deliver via GitHub repo `nisarga-m03/Assignment` (push needs write access for the signed-in `premmk1911` account).

## Auth (done)
Landing (lo-fi) -> modal over blurred landing: 3a email/phone, 3b existing pw (+recovery 1/2), 3c new pw, 3e OTP, 3f profile (photo/first/last/username, suggestions chips), 3g "Here's your website" (color + font picker, Complete Building the Website / Skip to Dashboard).
Crop-photo modal: built (crop + zoom, and an "Upload failed / Try Again" state).

## Bookings frames (ids C0..C51)
Shell: sidebar 260px (Creators.app logo; YOUR WEBSITE card creators.app/aanya; OVERVIEW Home/Bookings/Messages/Analytics; MAIN Brands & Work(3)/DM Automation/Scheduling Posts; MORE Wallet & Earnings/Learn & Earn; user Karina Dang karinadang.design@gmail.com). Main content width 1180, padding 28/40/48/40.
- C0 (alt) First-time intro: dark hero "Get paid for your time, and let brands come to you", Set up bookings, 2 steps (Set your hours & prices / Let AI take brand calls, optional).
- C1 Calls landing: header "Bookings" + "Manage availability & Pricing"; stat cards (Total live streams/video calls/audio calls/bookings = 1,000, +12 from last week); NEEDS YOUR RESPONSE (Priya Sharma ₹1,500 Video 30 min Thu Oct 8 4:00-4:30 PM; Rohan Mehta ₹800 Voice 15 min Fri Oct 9 11:00-11:15 AM); UPCOMING (Kabir Singh today 5 4:00-4:30 PM Video 30 min ₹1,500 starts in 2h 15m; Ananya Rao WED 7 6:00-6:15 PM Voice ₹800; Meera Iyer SAT 10 12:00-12:30 PM Video ₹1,500); right: Next call dark card ("Opens at 3:50 PM", join 10 min before), AI agent spoke with 2 brands. Brands|Fans tabs + Past calls link.
- C23 side panel (View details): Priya, call/when/payment (held safely, refunded if decline), message, Decline/Accept. UX note: details open as side panel.
- C36 Decline modal: Reason chips (I'm not available then / Not something I offer / Fully booked this week / Other), message (optional, 300 chars), "Send my booking link so Priya can pick another time" checked, refund line, Cancel / Decline request (red).
- C32 after decline: green toast "Request declined · Priya is refunded ₹1,500  Undo". UX note: nudge after decline + refund.
- C49 More menu on upcoming: "Cancel all upcoming calls" (universal button for all calls).
- C48 join window (10 min before): Next call card "Join call", row chip green "Starts in 6 min" + Join. UX: modal pops up before 10 min of the call session.
- C50 started: red "Live now" card "Join now", row "Live" chip + red Join now. UX: popup when creator is late.
- C51 any page notification (top-right): "STARTS IN 10 MIN / Your call with Kabir is coming up / Kabir Singh · Video · 30 min", Remind me in 5 min / Open lobby. Page behind: "Good afternoon, Aanya" skeleton home.
- C51b: "LIVE NOW  Kabir is waiting — your call has started", Dismiss / Join now (red).
- Availability (C5): "Availability & pricing" with tabs Availability | Pricing, timezone Asia/Kolkata (IST), Save availability (grey until dirty). Weekly hours Mon-Sat rows with time pills (+ add, Copy), Sunday unavailable. Right: Unavailable days (Travelling Oct 15-18), Booking rules (Break 15 min, Notice 24 hours, Book up to 30 days ahead, Reset to recommended), Barter collaborations. Floating pill: Your booking page creator.link/aisha Copy / Open.
- C25 inline add hours: start/end selects (list of times, "in use" greyed, check + x). C26 Copy popover: "Copy Monday's hours to" day checkboxes (Sunday "Turns it on"), Cancel / Copy to 4 days. C26b: days already match (disabled "Same hours").
- C27 Add unavailable days modal: calendar Oct 2026 range select, summary "Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable", note, warning about 2 booked calls, Cancel / Add unavailable days.
- C40 Saving… button; C40b toast "Availability saved · Your booked calls stay as they are".
- C41 modal "Save changes to availability?" Discard / Save and leave / Keep editing. C42 switching tab: Discard / Save availability / Stay on Availability.

## Comments in file
- vamshi: OTP/auth mock or real backend? (unanswered). Vivek: button color inconsistency (unresolved; "do as you wish").
