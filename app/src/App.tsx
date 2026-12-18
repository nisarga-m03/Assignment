import { useState } from 'react'
import Landing from './auth/Landing'
import AuthFlow from './auth/AuthFlow'
import type { Profile } from './auth/AuthFlow'
import Website from './auth/Website'

type Stage = 'landing' | 'website' | 'dashboard'

export default function App() {
  const [stage, setStage] = useState<Stage>('landing')
  const [showAuth, setShowAuth] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)

  if (stage === 'website' && profile) {
    return <Website profile={profile} onDone={() => setStage('dashboard')} />
  }

  if (stage === 'dashboard') {
    return (
      <div className="flex min-h-screen items-center justify-center text-ink-soft">
        Dashboard / Bookings (coming next)
      </div>
    )
  }

  return (
    <>
      <Landing onSignIn={() => setShowAuth(true)} />
      {showAuth && (
        <AuthFlow
          onDone={(p) => {
            setProfile(p)
            setShowAuth(false)
            setStage('website')
          }}
          onClose={() => setShowAuth(false)}
        />
      )}
    </>
  )
}
