import { useState } from 'react'
import Landing from './auth/Landing'
import AuthFlow from './auth/AuthFlow'
import type { Profile } from './auth/AuthFlow'

export default function App() {
  const [showAuth, setShowAuth] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)

  if (profile) {
    return (
      <div className="flex min-h-screen items-center justify-center text-ink-soft">
        Welcome, {profile.firstName}. (Website step coming next)
      </div>
    )
  }

  return (
    <>
      <Landing onSignIn={() => setShowAuth(true)} />
      {showAuth && <AuthFlow onDone={setProfile} onClose={() => setShowAuth(false)} />}
    </>
  )
}
