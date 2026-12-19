# Walkthrough

Live app: https://assignment-fde.vercel.app
Code: https://github.com/nisarga-m03/Assignment

All data is mocked in the browser. There is no backend.

## Demo details

| What | Value |
|---|---|
| Existing account | `nisarga@example.com` / `Nisarga@1234` |
| New account | any other email |
| OTP | `123456` |
| Usernames already taken | `nisarga`, `admin`, `creator` |

If you are already signed in, open the user card at the bottom of the sidebar and choose **Sign out**.

## 1. Sign up as a new creator

1. On the landing page, click **Join as a Creator**.
2. Enter an invalid email such as `riya` to see the error, then enter `riya@example.com`.
3. Create a password. Try `weak123` first to see the rule, then `Strong@123`.
4. Enter a wrong OTP to see the error, then `123456`.
5. Add a photo, drag and zoom to crop it, and click **Save photo**.
6. Enter your name. Try the username `admin` to see suggestions, then pick a free one.
7. On "Here's your website", choose a colour and font, then **Skip to Dashboard**.

**Use Mobile Number** on the first popup shows the phone option.

## 2. Sign in as an existing creator

Sign out, click **Sign In**, and use the existing account. It goes straight to the dashboard.
**Forgot password?** on the password step opens the recovery flow.

## 3. Set up bookings

1. Open **Bookings** in the sidebar, then click **Set hours**.
2. Add or edit hours, copy them to other days, and add unavailable days.
3. Try leaving before saving to see the unsaved-changes prompt.
4. Click **Save availability**.

## 4. Manage calls

1. Open **Bookings** again to see the requests.
2. Accept one. Decline another, then use **Undo**.
3. Use the **Demo** bar at the bottom: **10 min before call** and **Call started** show the call notifications.
4. Open **Past calls**, and the details of an upcoming call.

## Added beyond the Figma design

The Figma file covers login and bookings. These were added on top.

| Feature | Where to see it |
|---|---|
| Full landing page (the design has a placeholder) | Signed out, scroll the first page |
| Home overview: stats, requests, upcoming calls | **Home** |
| Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet & Earnings, Learn & Earn | Sidebar |
| Chat assistant with ready-made questions | **Chat** button, bottom right |
| Optional AI agent toggle, shared between screens | Bookings intro, Availability, Calls |
| Signed-in user's name, email and photo | Sidebar user card |
| Sign out, and staying signed in after a reload | Sidebar user card |
| Close button on the sign-in popup (also Esc or outside click) | Sign-in popup |
| Call lobby, call details, past calls, cancel all | Bookings |
| Subtle animations and hover effects | Everywhere |
