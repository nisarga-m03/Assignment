import { useState } from 'react'
import Landing from './auth/Landing'
import AuthFlow from './auth/AuthFlow'
import type { Profile } from './auth/AuthFlow'
import Website from './auth/Website'
import Dashboard from './dashboard/Dashboard'

type Stage = 'landing' | 'website' | 'dashboard'

export default function App() {
  const [stage, setStage] = useState<Stage>(() =>
    new URLSearchParams(window.location.search).get('stage') === 'dashboard' ? 'dashboard' : 'landing',
  )
  const [showAuth, setShowAuth] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)

  if (stage === 'website' && profile) {
    return <Website profile={profile} onDone={() => setStage('dashboard')} />
  }

  if (stage === 'dashboard') {
    return (
      <Dashboard
        firstName={profile?.firstName ?? 'Nisarga'}
        username={profile?.username ?? 'nisarga'}
        onSignOut={() => {
          setProfile(null)
          setStage('landing')
          window.history.replaceState(null, '', window.location.pathname)
        }}
      />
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
